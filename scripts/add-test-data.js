// Script to add test AI systems to the registry
const testSystems = [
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

// Function to add a system via API
async function addSystem(system) {
  const response = await fetch('http://10.32.15.218:3001/api/v1/intake', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer mock-jwt-token'
    },
    body: JSON.stringify(system)
  });

  const result = await response.json();
  return result;
}

// Add all test systems
async function addAllTestSystems() {
  console.log('Adding test AI systems to the registry...\n');

  for (const system of testSystems) {
    try {
      const result = await addSystem(system);
      if (result.success) {
        console.log(`✅ Added: ${system.name}`);
      } else {
        console.log(`❌ Failed to add ${system.name}: ${result.message}`);
      }
    } catch (error) {
      console.log(`❌ Error adding ${system.name}:`, error.message);
    }
  }

  console.log('\n✨ Test data addition complete!');
}

// Run the script
addAllTestSystems();