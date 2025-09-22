/**
 * Policy Packs API Routes with SQLite Database
 */

import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient({
  datasourceUrl: 'file:../aigovnav.db'
});

/**
 * GET /api/v1/policies/packs
 * Get all available policy packs
 */
router.get('/packs', async (req: Request, res: Response) => {
  try {
    const policyPacks = await prisma.policyPack.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });

    // Transform data to match frontend expectations
    const transformedPacks = policyPacks.map(pack => ({
      id: pack.id,
      name: pack.name,
      description: pack.description,
      version: pack.version,
      status: pack.status,
      category: pack.category,
      policies: pack.policies,
      lastUpdated: pack.updatedAt,
      applicableToRiskLevels: pack.applicableToRiskLevels ? JSON.parse(pack.applicableToRiskLevels) : []
    }));

    res.json({
      success: true,
      data: transformedPacks
    });
  } catch (error) {
    console.error('Failed to fetch policy packs:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch policy packs',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * GET /api/v1/policies/packs/:id
 * Get a specific policy pack with detailed policies
 */
router.get('/packs/:id', async (req: Request, res: Response) => {
  try {
    const pack = await prisma.policyPack.findUnique({
      where: { id: req.params.id }
    });

    if (!pack) {
      return res.status(404).json({
        success: false,
        message: 'Policy pack not found'
      });
    }

    // Add detailed mock policies for the pack
    const detailedPack = {
      ...pack,
      applicableToRiskLevels: pack.applicableToRiskLevels ? JSON.parse(pack.applicableToRiskLevels) : [],
      policies: generatePoliciesForPack(pack)
    };

    res.json({
      success: true,
      data: detailedPack
    });
  } catch (error) {
    console.error('Failed to fetch policy pack:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch policy pack',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * POST /api/v1/policies/apply
 * Apply a policy pack to AI systems
 */
router.post('/apply', async (req: Request, res: Response) => {
  const { policyPackId, systemIds } = req.body;

  if (!policyPackId || !systemIds || !Array.isArray(systemIds)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid request. Provide policyPackId and systemIds array'
    });
  }

  try {
    const pack = await prisma.policyPack.findUnique({
      where: { id: policyPackId }
    });

    if (!pack) {
      return res.status(404).json({
        success: false,
        message: 'Policy pack not found'
      });
    }

    // In a real implementation, this would create PolicyApplication records
    // For now, we'll just return a success message
    const applicationId = `app-${Date.now()}`;

    res.json({
      success: true,
      message: `Policy pack "${pack.name}" successfully applied to ${systemIds.length} AI system(s)`,
      data: {
        applicationId,
        policyPack: pack,
        systemsAffected: systemIds.length,
        policiesApplied: pack.policies,
        status: 'ACTIVE'
      }
    });
  } catch (error) {
    console.error('Failed to apply policy pack:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to apply policy pack',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * GET /api/v1/policies/systems/:policyPackId
 * Get available systems for applying a policy pack
 */
router.get('/systems/:policyPackId', async (req: Request, res: Response) => {
  try {
    // Fetch all AI systems that could use this policy pack
    const allSystems = await prisma.aISystem.findMany({
      select: {
        id: true,
        name: true,
        riskLevel: true,
        status: true
      },
      where: {
        status: {
          in: ['APPROVED', 'IN_PRODUCTION']
        }
      }
    });

    // Transform to match frontend expectations
    const availableSystems = allSystems.map(system => ({
      id: system.id,
      name: system.name,
      riskLevel: system.riskLevel,
      status: system.status,
      selected: false
    }));

    res.json({
      success: true,
      data: availableSystems
    });
  } catch (error) {
    console.error('Failed to fetch available systems:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch available systems',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Helper function to generate detailed policies for a pack
function generatePoliciesForPack(pack: any) {
  const policyTemplates = {
    'EU AI Act - High-Risk Systems': [
      {
        id: 'pol-1',
        name: 'Risk Management System',
        description: 'Establish and maintain a risk management system throughout the AI lifecycle',
        requirement: 'Article 9',
        controlType: 'PREVENTIVE',
        priority: 'CRITICAL'
      },
      {
        id: 'pol-2',
        name: 'Data Governance',
        description: 'Training, validation and testing data sets requirements',
        requirement: 'Article 10',
        controlType: 'PREVENTIVE',
        priority: 'HIGH'
      },
      {
        id: 'pol-3',
        name: 'Technical Documentation',
        description: 'Maintain comprehensive technical documentation',
        requirement: 'Article 11',
        controlType: 'DETECTIVE',
        priority: 'HIGH'
      },
      {
        id: 'pol-4',
        name: 'Record Keeping',
        description: 'Automatic recording of events and logs',
        requirement: 'Article 12',
        controlType: 'DETECTIVE',
        priority: 'MEDIUM'
      },
      {
        id: 'pol-5',
        name: 'Transparency Measures',
        description: 'Ensure transparency and provision of information to users',
        requirement: 'Article 13',
        controlType: 'PREVENTIVE',
        priority: 'HIGH'
      }
    ],
    'Transparency and Explainability Framework': [
      {
        id: 'pol-t1',
        name: 'User Notification',
        description: 'Inform users they are interacting with an AI system',
        requirement: 'Article 52(1)',
        controlType: 'PREVENTIVE',
        priority: 'HIGH'
      },
      {
        id: 'pol-t2',
        name: 'Decision Explanation',
        description: 'Provide meaningful explanations of AI decisions',
        requirement: 'Article 13',
        controlType: 'DETECTIVE',
        priority: 'HIGH'
      }
    ],
    'Risk Management System': [
      {
        id: 'pol-r1',
        name: 'Risk Identification',
        description: 'Identify and analyze known and foreseeable risks',
        requirement: 'Article 9(2)(a)',
        controlType: 'PREVENTIVE',
        priority: 'CRITICAL'
      },
      {
        id: 'pol-r2',
        name: 'Risk Mitigation',
        description: 'Adopt suitable risk management measures',
        requirement: 'Article 9(2)(d)',
        controlType: 'CORRECTIVE',
        priority: 'HIGH'
      }
    ]
  };

  // Return policies based on pack name, or generic policies
  if (policyTemplates[pack.name]) {
    return policyTemplates[pack.name];
  }

  // Generic policies for other packs
  const genericPolicies = [];
  for (let i = 1; i <= Math.min(5, pack.policies); i++) {
    genericPolicies.push({
      id: `pol-${pack.id}-${i}`,
      name: `Policy ${i}`,
      description: `Policy requirement ${i} for ${pack.name}`,
      requirement: `Requirement ${i}`,
      controlType: i % 2 === 0 ? 'DETECTIVE' : 'PREVENTIVE',
      priority: i === 1 ? 'CRITICAL' : i <= 3 ? 'HIGH' : 'MEDIUM'
    });
  }
  return genericPolicies;
}

export default router;