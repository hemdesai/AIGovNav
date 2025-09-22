import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create default user
  const user = await prisma.user.upsert({
    where: { email: 'demo@aigovnav.com' },
    update: {},
    create: {
      email: 'demo@aigovnav.com',
      name: 'Demo User',
      tenantId: 'default-tenant'
    }
  });

  console.log(`✅ Created/updated user: ${user.email}`);

  // Test AI systems data
  const testSystems = [
    {
      name: "1-AI Surgical Robots",
      description: "Advanced robotic systems for minimally invasive surgery with AI-powered precision and control",
      purpose: "Assist surgeons in performing complex procedures with enhanced accuracy and reduced recovery times",
      actorRole: "provider",
      isGPAI: false,
      usesGPAI: true,
      providesEssentialService: true,
      categories: ["critical_infrastructure", "healthcare"],
      geographicScope: "eu",
      targetUsers: "Hospitals and surgical centers",
      dataTypes: ["Health Data", "Biometric Data", "Operational Data"],
      automationLevel: "assistive",
      transparencyMeasures: "Real-time display of robot actions, surgeon maintains full override control",
      humanOversight: "Surgeon maintains full control with ability to override at any time",
      performanceMetrics: "Precision accuracy, procedure success rate, complication rates",
      intendedUse: "Surgical assistance in controlled medical environments"
    },
    {
      name: "2-Customer Service Chatbot",
      description: "AI-powered chatbot for automated customer support with natural language processing capabilities",
      purpose: "Provide 24/7 customer support and reduce response times",
      actorRole: "provider",
      isGPAI: false,
      usesGPAI: true,
      providesEssentialService: false,
      categories: ["essential_services"],
      geographicScope: "eu",
      targetUsers: "Customer service teams",
      dataTypes: ["Personal Data", "Communication Data"],
      automationLevel: "high",
      transparencyMeasures: "Users are informed they are interacting with an AI system",
      humanOversight: "Human agents can take over conversations at any time",
      performanceMetrics: "Response accuracy, customer satisfaction scores",
      intendedUse: "Customer support automation"
    },
    {
      name: "3-Credit Risk Assessment",
      description: "Machine learning system for evaluating loan applications and creditworthiness",
      purpose: "Automate credit decisions and risk assessment for financial institutions",
      actorRole: "deployer",
      isGPAI: false,
      usesGPAI: false,
      providesEssentialService: true,
      categories: ["essential_services", "employment"],
      geographicScope: "national",
      targetUsers: "Banks and financial institutions",
      dataTypes: ["Financial Data", "Personal Data", "Behavioral Data"],
      automationLevel: "high",
      transparencyMeasures: "Applicants receive explanation of factors affecting credit decisions",
      humanOversight: "All high-risk decisions reviewed by human analysts",
      performanceMetrics: "Default rate prediction accuracy, fairness metrics across demographics",
      intendedUse: "Credit risk evaluation and loan approval decisions"
    },
    {
      name: "4-Facial Recognition Access",
      description: "Biometric identification system for building access control and security",
      purpose: "Secure facility access through facial recognition technology",
      actorRole: "provider",
      isGPAI: false,
      usesGPAI: false,
      providesEssentialService: false,
      categories: ["biometrics", "law_enforcement"],
      geographicScope: "local",
      targetUsers: "Corporate security teams",
      dataTypes: ["Biometric Data", "Personal Data"],
      automationLevel: "full",
      transparencyMeasures: "Clear signage about biometric data collection and usage",
      humanOversight: "Security personnel monitor system and can override decisions",
      performanceMetrics: "False positive/negative rates, processing time",
      intendedUse: "Physical access control for secure facilities"
    },
    {
      name: "5-HR Recruitment Screening",
      description: "AI system for screening job applications and ranking candidates",
      purpose: "Streamline recruitment process and identify qualified candidates",
      actorRole: "deployer",
      isGPAI: false,
      usesGPAI: true,
      providesEssentialService: false,
      categories: ["employment"],
      geographicScope: "eu",
      targetUsers: "HR departments",
      dataTypes: ["Personal Data", "Behavioral Data"],
      automationLevel: "assistive",
      transparencyMeasures: "Candidates informed about AI use in screening process",
      humanOversight: "HR professionals review all AI recommendations",
      performanceMetrics: "Hiring success rate, diversity metrics, time-to-hire",
      intendedUse: "Initial candidate screening and ranking"
    },
    {
      name: "6-Medical Diagnosis Assistant",
      description: "AI-powered diagnostic support system for radiological image analysis",
      purpose: "Assist radiologists in detecting abnormalities in medical imaging",
      actorRole: "provider",
      isGPAI: false,
      usesGPAI: true,
      providesEssentialService: true,
      categories: ["critical_infrastructure"],
      geographicScope: "global",
      targetUsers: "Healthcare providers",
      dataTypes: ["Health Data", "Biometric Data"],
      automationLevel: "assistive",
      transparencyMeasures: "Clear indication of AI-assisted diagnoses and confidence levels",
      humanOversight: "Licensed radiologists review all AI findings",
      performanceMetrics: "Detection accuracy, false positive/negative rates",
      intendedUse: "Medical imaging analysis support"
    },
    {
      name: "7-Autonomous Delivery Drones",
      description: "Self-navigating drones for last-mile package delivery",
      purpose: "Automate package delivery in urban and suburban areas",
      actorRole: "manufacturer",
      isGPAI: false,
      usesGPAI: true,
      providesEssentialService: false,
      categories: ["critical_infrastructure"],
      geographicScope: "regional",
      targetUsers: "Logistics companies",
      dataTypes: ["Location Data", "Publicly Available Data"],
      automationLevel: "conditional",
      transparencyMeasures: "Public information about drone operations and safety measures",
      humanOversight: "Remote pilots can take control, automated landing in emergencies",
      performanceMetrics: "Delivery success rate, safety incidents, battery efficiency",
      intendedUse: "Automated package delivery"
    },
    {
      name: "8-Educational Performance Tracker",
      description: "AI system for monitoring and predicting student academic performance",
      purpose: "Identify at-risk students and personalize learning interventions",
      actorRole: "provider",
      isGPAI: false,
      usesGPAI: false,
      providesEssentialService: false,
      categories: ["education"],
      geographicScope: "national",
      targetUsers: "Educational institutions",
      dataTypes: ["Personal Data", "Behavioral Data"],
      automationLevel: "assistive",
      transparencyMeasures: "Students and parents informed about data collection and analysis",
      humanOversight: "Teachers review all AI recommendations",
      performanceMetrics: "Prediction accuracy, intervention success rate",
      intendedUse: "Student performance monitoring and support"
    },
    {
      name: "9-Smart Grid Energy Optimizer",
      description: "AI system for optimizing energy distribution in power grids",
      purpose: "Optimize energy distribution and prevent blackouts",
      actorRole: "deployer",
      isGPAI: false,
      usesGPAI: false,
      providesEssentialService: true,
      categories: ["critical_infrastructure"],
      geographicScope: "national",
      targetUsers: "Energy utilities",
      dataTypes: ["No Personal Data"],
      automationLevel: "high",
      transparencyMeasures: "Regular reports on system performance and decisions",
      humanOversight: "Grid operators can override automated decisions",
      performanceMetrics: "Grid stability, energy efficiency, outage prevention",
      intendedUse: "Power grid management and optimization"
    },
    {
      name: "10-Border Control Scanner",
      description: "AI-enhanced security scanning system for border checkpoints",
      purpose: "Detect security threats and verify traveler identities",
      actorRole: "provider",
      isGPAI: false,
      usesGPAI: false,
      providesEssentialService: true,
      categories: ["migration", "law_enforcement", "biometrics"],
      geographicScope: "eu",
      targetUsers: "Border control agencies",
      dataTypes: ["Biometric Data", "Personal Data"],
      automationLevel: "partial",
      transparencyMeasures: "Travelers informed about biometric processing",
      humanOversight: "Border agents make final decisions on all cases",
      performanceMetrics: "Threat detection rate, processing time, false positive rate",
      intendedUse: "Border security and identity verification"
    }
  ];

  // Create AI systems
  for (const system of testSystems) {
    const aiSystem = await prisma.aISystem.create({
      data: {
        name: system.name,
        description: system.description,
        purpose: system.purpose,
        actorRole: system.actorRole.toUpperCase(),
        isGPAI: system.isGPAI ? 1 : 0,
        usesGPAI: system.usesGPAI ? 1 : 0,
        providesEssentialService: system.providesEssentialService ? 1 : 0,
        categories: JSON.stringify(system.categories),
        geographicScope: system.geographicScope,
        targetUsers: system.targetUsers,
        dataTypes: JSON.stringify(system.dataTypes),
        automationLevel: system.automationLevel,
        transparencyMeasures: system.transparencyMeasures,
        humanOversight: system.humanOversight,
        performanceMetrics: system.performanceMetrics,
        intendedUse: system.intendedUse,
        riskLevel: determineRiskLevel(system),
        status: 'APPROVED',
        creatorId: user.id,
        ownerId: user.id,
        tenantId: 'default-tenant'
      }
    });

    console.log(`✅ Created AI System: ${aiSystem.name}`);
  }

  // Create policy packs
  const policyPacks = [
    {
      name: 'EU AI Act - High-Risk Systems',
      description: 'Complete policy framework for high-risk AI systems under the EU AI Act',
      version: '1.0.0',
      status: 'PUBLISHED',
      category: 'REGULATORY',
      policies: 42,
      applicableToRiskLevels: ['HIGH', 'UNACCEPTABLE']
    },
    {
      name: 'Data Governance and Management',
      description: 'Policies for data quality, management, and governance (Article 10)',
      version: '1.5',
      status: 'PUBLISHED',
      category: 'Data Management',
      policies: 28,
      applicableToRiskLevels: ['HIGH', 'LIMITED']
    },
    {
      name: 'Human Oversight Framework',
      description: 'Implementation guidelines for human oversight requirements (Article 14)',
      version: '1.2',
      status: 'PUBLISHED',
      category: 'Governance',
      policies: 15,
      applicableToRiskLevels: ['HIGH']
    }
  ];

  for (const pack of policyPacks) {
    await prisma.policyPack.create({
      data: {
        name: pack.name,
        description: pack.description,
        version: pack.version,
        status: pack.status,
        category: pack.category,
        policies: pack.policies,
        applicableToRiskLevels: JSON.stringify(pack.applicableToRiskLevels)
      }
    });
    console.log(`✅ Created Policy Pack: ${pack.name}`);
  }

  console.log('🎉 Database seeded successfully!');
}

function determineRiskLevel(system: any): string {
  const highRiskCategories = [
    'biometrics',
    'critical_infrastructure',
    'education',
    'employment',
    'essential_services',
    'law_enforcement',
    'migration'
  ];

  const hasHighRiskCategory = system.categories?.some((cat: string) =>
    highRiskCategories.includes(cat.toLowerCase())
  );

  if (hasHighRiskCategory || system.providesEssentialService) {
    return 'HIGH';
  } else if (system.usesGPAI) {
    return 'LIMITED';
  } else {
    return 'MINIMAL';
  }
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });