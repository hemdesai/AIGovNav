/**
 * AI Intake API Routes with SQLite Database
 * Simplified version for SQLite compatibility
 */

import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient({
  datasourceUrl: 'file:../aigovnav.db'
});

// Validation schema
const IntakeCreateSchema = z.object({
  name: z.string().min(1).max(255),
  description: z.string().min(10),
  purpose: z.string().min(10),
  actorRole: z.enum(['deployer', 'provider', 'distributor', 'importer', 'manufacturer']).optional(),
  isGPAI: z.boolean().optional(),
  usesGPAI: z.boolean().optional(),
  providesEssentialService: z.boolean().optional(),
  categories: z.array(z.string()).optional(),
  geographicScope: z.enum(['global', 'eu', 'national', 'regional', 'local']).optional(),
  targetUsers: z.string().optional(),
  dataTypes: z.array(z.string()).optional(),
  automationLevel: z.enum(['none', 'assistive', 'partial', 'conditional', 'high', 'full']).optional(),
  transparencyMeasures: z.string().optional(),
  humanOversight: z.string().optional(),
  performanceMetrics: z.string().optional(),
  biasControls: z.string().optional(),
  intendedUse: z.string().optional(),
  foreseenMisuse: z.string().optional(),
  technicalDocumentation: z.string().optional()
});

// Get or create default user
async function getDefaultUser() {
  let user = await prisma.user.findFirst({
    where: { email: 'demo@aigovnav.com' }
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email: 'demo@aigovnav.com',
        name: 'Demo User',
        tenantId: 'default-tenant'
      }
    });
  }

  return user;
}

// Determine risk level based on categories and flags
function determineRiskLevel(data: any): string {
  const highRiskCategories = [
    'biometrics',
    'critical_infrastructure',
    'education',
    'employment',
    'essential_services',
    'law_enforcement',
    'migration'
  ];

  const hasHighRiskCategory = data.categories?.some((cat: string) =>
    highRiskCategories.includes(cat.toLowerCase())
  );

  if (hasHighRiskCategory || data.providesEssentialService) {
    return 'HIGH';
  } else if (data.usesGPAI) {
    return 'LIMITED';
  } else {
    return 'MINIMAL';
  }
}

/**
 * GET /api/intake/dashboard
 * Get dashboard statistics
 */
router.get('/dashboard', async (req: Request, res: Response) => {
  try {
    // Get all systems to calculate statistics
    const allSystems = await prisma.aISystem.findMany({
      select: {
        riskLevel: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        name: true
      }
    });

    // Calculate risk level statistics
    const byRiskLevel = {
      unacceptable: 0,
      high: 0,
      limited: 0,
      minimal: 0,
      unclassified: 0
    };

    allSystems.forEach(system => {
      switch (system.riskLevel) {
        case 'PROHIBITED':
          byRiskLevel.unacceptable++;
          break;
        case 'HIGH':
          byRiskLevel.high++;
          break;
        case 'LIMITED':
          byRiskLevel.limited++;
          break;
        case 'MINIMAL':
          byRiskLevel.minimal++;
          break;
        default:
          byRiskLevel.unclassified++;
          break;
      }
    });

    // Get recent activity (last 5 systems)
    const recentSystems = allSystems
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5);

    const recentActivity = recentSystems.map(system => ({
      id: system.name,
      action: system.riskLevel ? 'System Classified' : 'Intake Submitted',
      system: system.name,
      timestamp: formatTimeAgo(new Date(system.updatedAt))
    }));

    // Get pending tasks (systems needing review)
    const pendingSystems = allSystems.filter(s => s.status === 'UNDER_REVIEW' || s.status === 'DRAFT');
    const pendingTasks = pendingSystems.slice(0, 5).map(system => ({
      id: system.name,
      title: `Review ${system.name}`,
      type: 'Assessment',
      dueDate: 'Today'
    }));

    // Calculate compliance stats
    const compliantSystems = allSystems.filter(s =>
      s.status === 'APPROVED' || s.status === 'IN_PRODUCTION'
    ).length;

    const pendingReview = pendingSystems.length;
    const totalSystems = allSystems.length;
    const complianceRate = totalSystems > 0
      ? Math.round((compliantSystems / totalSystems) * 100)
      : 0;

    res.json({
      success: true,
      data: {
        totalSystems,
        byRiskLevel,
        recentActivity,
        pendingTasks,
        compliance: {
          compliantSystems,
          pendingReview,
          complianceRate
        }
      }
    });
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Helper function for time formatting
function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

  if (diffInMinutes < 60) {
    return `${diffInMinutes} minutes ago`;
  } else if (diffInMinutes < 1440) {
    const hours = Math.floor(diffInMinutes / 60);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else {
    const days = Math.floor(diffInMinutes / 1440);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }
}

/**
 * GET /api/intake
 * Get all intakes from database
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    // Parse query parameters for pagination
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    // Get total count
    const total = await prisma.aISystem.count();

    // Get systems with owner information
    const systems = await prisma.aISystem.findMany({
      skip,
      take: limit,
      include: {
        owner: {
          select: {
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    // Transform data to match frontend expectations
    const transformedIntakes = systems.map(system => ({
      id: system.id,
      name: system.name,
      description: system.description,
      purpose: system.purpose,
      actorRole: system.actorRole.toLowerCase(),
      riskLevel: system.riskLevel || 'PENDING',
      status: system.status,
      createdAt: system.createdAt,
      owner: {
        name: system.owner.name || 'Unknown',
        email: system.owner.email
      }
    }));

    res.json({
      success: true,
      data: transformedIntakes,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Failed to fetch intakes:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch intakes',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * POST /api/intake
 * Create a new AI system intake submission
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validatedData = IntakeCreateSchema.parse(req.body);

    // Get default user
    const user = await getDefaultUser();

    // Determine risk level
    const riskLevel = determineRiskLevel(validatedData);

    // Create intake with database
    const newIntake = await prisma.aISystem.create({
      data: {
        name: validatedData.name,
        description: validatedData.description,
        purpose: validatedData.purpose,
        actorRole: validatedData.actorRole?.toUpperCase() || 'PROVIDER',
        isGPAI: validatedData.isGPAI ? 1 : 0,
        usesGPAI: validatedData.usesGPAI ? 1 : 0,
        providesEssentialService: validatedData.providesEssentialService ? 1 : 0,
        categories: JSON.stringify(validatedData.categories || []),
        geographicScope: validatedData.geographicScope,
        targetUsers: validatedData.targetUsers,
        dataTypes: JSON.stringify(validatedData.dataTypes || []),
        automationLevel: validatedData.automationLevel,
        transparencyMeasures: validatedData.transparencyMeasures,
        humanOversight: validatedData.humanOversight,
        performanceMetrics: validatedData.performanceMetrics,
        biasControls: validatedData.biasControls,
        intendedUse: validatedData.intendedUse,
        foreseenMisuse: validatedData.foreseenMisuse,
        technicalDocumentation: validatedData.technicalDocumentation,
        riskLevel: riskLevel,
        status: 'DRAFT',
        creatorId: user.id,
        ownerId: user.id,
        tenantId: 'default-tenant'
      }
    });

    // Create risk assessment
    await prisma.riskAssessment.create({
      data: {
        systemId: newIntake.id,
        classification: riskLevel,
        rationale: `Automated classification based on categories and AI characteristics`,
        confidence: 0.85,
        euActArticles: JSON.stringify(['Article 6', 'Article 52']),
        annexCategories: JSON.stringify(validatedData.categories || [])
      }
    });

    // Return success response
    res.status(201).json({
      success: true,
      message: 'Intake created successfully',
      data: {
        id: newIntake.id,
        intake: newIntake,
        classification: {
          riskLevel: riskLevel,
          confidence: 0.85,
          message: 'Classification completed'
        }
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors
      });
    }

    console.error('Intake creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create intake',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * GET /api/intake/:id
 * Get a specific intake
 */
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const intake = await prisma.aISystem.findUnique({
      where: { id: req.params.id },
      include: {
        owner: true,
        creator: true,
        riskAssessments: {
          orderBy: {
            assessedAt: 'desc'
          },
          take: 1
        }
      }
    });

    if (!intake) {
      return res.status(404).json({
        success: false,
        message: 'Intake not found'
      });
    }

    // Parse JSON strings back to arrays
    const responseData = {
      ...intake,
      categories: intake.categories ? JSON.parse(intake.categories) : [],
      dataTypes: intake.dataTypes ? JSON.parse(intake.dataTypes) : [],
      isGPAI: intake.isGPAI === 1,
      usesGPAI: intake.usesGPAI === 1,
      providesEssentialService: intake.providesEssentialService === 1
    };

    res.json({
      success: true,
      data: responseData
    });
  } catch (error) {
    console.error('Failed to fetch intake:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch intake',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * PUT /api/intake/:id
 * Update an intake
 */
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const intakeId = req.params.id;

    // Check if intake exists
    const existingIntake = await prisma.aISystem.findUnique({
      where: { id: intakeId }
    });

    if (!existingIntake) {
      return res.status(404).json({
        success: false,
        message: 'Intake not found'
      });
    }

    // Validate request body
    const validatedData = IntakeCreateSchema.partial().parse(req.body);

    // Determine new risk level if relevant fields changed
    const riskLevel = determineRiskLevel({
      ...existingIntake,
      ...validatedData,
      categories: validatedData.categories || (existingIntake.categories ? JSON.parse(existingIntake.categories) : [])
    });

    // Update intake
    const updatedIntake = await prisma.aISystem.update({
      where: { id: intakeId },
      data: {
        name: validatedData.name,
        description: validatedData.description,
        purpose: validatedData.purpose,
        actorRole: validatedData.actorRole?.toUpperCase(),
        isGPAI: validatedData.isGPAI !== undefined ? (validatedData.isGPAI ? 1 : 0) : undefined,
        usesGPAI: validatedData.usesGPAI !== undefined ? (validatedData.usesGPAI ? 1 : 0) : undefined,
        providesEssentialService: validatedData.providesEssentialService !== undefined ? (validatedData.providesEssentialService ? 1 : 0) : undefined,
        categories: validatedData.categories ? JSON.stringify(validatedData.categories) : undefined,
        geographicScope: validatedData.geographicScope,
        targetUsers: validatedData.targetUsers,
        dataTypes: validatedData.dataTypes ? JSON.stringify(validatedData.dataTypes) : undefined,
        automationLevel: validatedData.automationLevel,
        transparencyMeasures: validatedData.transparencyMeasures,
        humanOversight: validatedData.humanOversight,
        performanceMetrics: validatedData.performanceMetrics,
        biasControls: validatedData.biasControls,
        intendedUse: validatedData.intendedUse,
        foreseenMisuse: validatedData.foreseenMisuse,
        technicalDocumentation: validatedData.technicalDocumentation,
        riskLevel: riskLevel
      }
    });

    res.json({
      success: true,
      message: 'Intake updated successfully',
      data: updatedIntake
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors
      });
    }

    console.error('Failed to update intake:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update intake',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * DELETE /api/intake/:id
 * Delete an intake
 */
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const intakeId = req.params.id;

    // Check if intake exists
    const existingIntake = await prisma.aISystem.findUnique({
      where: { id: intakeId }
    });

    if (!existingIntake) {
      return res.status(404).json({
        success: false,
        message: 'Intake not found'
      });
    }

    // Delete related risk assessments first
    await prisma.riskAssessment.deleteMany({
      where: { systemId: intakeId }
    });

    // Delete the intake
    await prisma.aISystem.delete({
      where: { id: intakeId }
    });

    res.json({
      success: true,
      message: 'Intake deleted successfully'
    });
  } catch (error) {
    console.error('Failed to delete intake:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete intake',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * POST /api/intake/:id/classify
 * Trigger risk classification
 */
router.post('/:id/classify', async (req: Request, res: Response) => {
  try {
    const intakeId = req.params.id;

    const intake = await prisma.aISystem.findUnique({
      where: { id: intakeId }
    });

    if (!intake) {
      return res.status(404).json({
        success: false,
        message: 'Intake not found'
      });
    }

    // Parse categories if stored as JSON string
    const categories = intake.categories ? JSON.parse(intake.categories) : [];

    // Determine risk level
    const riskLevel = determineRiskLevel({
      ...intake,
      categories,
      isGPAI: intake.isGPAI === 1,
      usesGPAI: intake.usesGPAI === 1,
      providesEssentialService: intake.providesEssentialService === 1
    });

    // Update risk level
    await prisma.aISystem.update({
      where: { id: intakeId },
      data: {
        riskLevel: riskLevel,
        status: 'UNDER_REVIEW'
      }
    });

    // Create risk assessment
    await prisma.riskAssessment.create({
      data: {
        systemId: intakeId,
        classification: riskLevel,
        rationale: `Classification based on categories: ${categories.join(', ')}`,
        confidence: 0.85,
        euActArticles: JSON.stringify(['Article 6', 'Article 52', 'Annex III']),
        annexCategories: JSON.stringify(categories)
      }
    });

    res.json({
      success: true,
      message: 'Classification completed',
      data: {
        riskLevel: riskLevel,
        confidence: 0.85,
        articles: ['Article 6', 'Article 52', 'Annex III'],
        reasoning: `Classification based on categories and AI characteristics`
      }
    });
  } catch (error) {
    console.error('Failed to classify:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to classify system',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;