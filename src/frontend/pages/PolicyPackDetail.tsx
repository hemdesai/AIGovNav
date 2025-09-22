/**
 * Policy Pack Detail Page
 */

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../config/api';
import { 
  ArrowLeft, 
  Download, 
  Edit, 
  CheckCircle, 
  AlertCircle,
  Shield,
  FileText,
  Users,
  Calendar,
  BarChart,
  BookOpen,
  AlertTriangle,
  X
} from 'lucide-react';

// Mock data for policy packs (same as in PolicyPacks.tsx)
const policyPacksData = {
  '1': {
    id: '1',
    title: 'EU AI Act High-Risk Requirements',
    description: 'Complete policy framework for high-risk AI systems under EU AI Act',
    version: '2.0',
    category: 'Compliance',
    applicableRiskLevels: ['high'],
    controls: 42,
    lastUpdated: '2024-01-15',
    status: 'active',
    compliance: 85,
    overview: 'This comprehensive policy pack addresses all requirements for high-risk AI systems as defined in the EU AI Act. It includes controls for risk management, data governance, technical documentation, transparency, human oversight, and accuracy requirements.',
    keyControls: [
      { id: 'HR-001', title: 'Risk Management System', article: 'Article 9', required: true },
      { id: 'HR-002', title: 'Data Governance', article: 'Article 10', required: true },
      { id: 'HR-003', title: 'Technical Documentation', article: 'Article 11', required: true },
      { id: 'HR-004', title: 'Record-keeping', article: 'Article 12', required: true },
      { id: 'HR-005', title: 'Transparency Provisions', article: 'Article 13', required: true },
      { id: 'HR-006', title: 'Human Oversight', article: 'Article 14', required: true },
      { id: 'HR-007', title: 'Accuracy and Robustness', article: 'Article 15', required: true }
    ]
  },
  '2': {
    id: '2',
    title: 'Data Governance and Management',
    description: 'Policies for data quality, management, and governance (Article 10)',
    version: '1.5',
    category: 'Data Management',
    applicableRiskLevels: ['high', 'limited'],
    controls: 28,
    lastUpdated: '2024-01-10',
    status: 'active',
    compliance: 92,
    overview: 'Comprehensive data governance framework ensuring training, validation and testing data sets meet quality criteria. Covers data management practices, bias detection, and data documentation requirements.',
    keyControls: [
      { id: 'DG-001', title: 'Data Quality Criteria', article: 'Article 10(2)', required: true },
      { id: 'DG-002', title: 'Training Data Governance', article: 'Article 10(3)', required: true },
      { id: 'DG-003', title: 'Bias Examination', article: 'Article 10(2)(f)', required: true },
      { id: 'DG-004', title: 'Data Documentation', article: 'Article 10(1)', required: true },
      { id: 'DG-005', title: 'Data Relevance Assessment', article: 'Article 10(4)', required: false }
    ]
  },
  '3': {
    id: '3',
    title: 'Human Oversight Framework',
    description: 'Implementation guidelines for human oversight requirements (Article 14)',
    version: '1.2',
    category: 'Governance',
    applicableRiskLevels: ['high'],
    controls: 15,
    lastUpdated: '2024-01-08',
    status: 'active',
    compliance: 78,
    overview: 'Establishes measures for effective human oversight of AI systems, including monitoring capabilities, intervention mechanisms, and decision override procedures.',
    keyControls: [
      { id: 'HO-001', title: 'Human-Machine Interface Design', article: 'Article 14(2)', required: true },
      { id: 'HO-002', title: 'Oversight Capabilities', article: 'Article 14(4)(a)', required: true },
      { id: 'HO-003', title: 'Intervention Mechanisms', article: 'Article 14(4)(d)', required: true },
      { id: 'HO-004', title: 'Stop/Interrupt Procedures', article: 'Article 14(4)(e)', required: true }
    ]
  },
  '4': {
    id: '4',
    title: 'Transparency and User Information',
    description: 'Policies for transparency obligations and user notifications (Article 13)',
    version: '1.0',
    category: 'Transparency',
    applicableRiskLevels: ['high', 'limited'],
    controls: 20,
    lastUpdated: '2024-01-05',
    status: 'active',
    compliance: 88,
    overview: 'Defines transparency requirements including clear user instructions, AI system capabilities and limitations disclosure, and interaction notifications.',
    keyControls: [
      { id: 'TR-001', title: 'Instructions for Use', article: 'Article 13(1)', required: true },
      { id: 'TR-002', title: 'AI Interaction Disclosure', article: 'Article 52(1)', required: true },
      { id: 'TR-003', title: 'Capabilities Communication', article: 'Article 13(3)(a)', required: true },
      { id: 'TR-004', title: 'Limitations Disclosure', article: 'Article 13(3)(b)', required: true }
    ]
  },
  '5': {
    id: '5',
    title: 'Risk Management System',
    description: 'Comprehensive risk management framework (Article 9)',
    version: '2.1',
    category: 'Risk Management',
    applicableRiskLevels: ['high'],
    controls: 35,
    lastUpdated: '2024-01-20',
    status: 'active',
    compliance: 90,
    overview: 'Iterative risk management process covering the entire AI system lifecycle, including risk identification, assessment, mitigation, and monitoring procedures.',
    keyControls: [
      { id: 'RM-001', title: 'Risk Identification Process', article: 'Article 9(2)(a)', required: true },
      { id: 'RM-002', title: 'Risk Assessment Methodology', article: 'Article 9(2)(b)', required: true },
      { id: 'RM-003', title: 'Risk Mitigation Measures', article: 'Article 9(2)(c)', required: true },
      { id: 'RM-004', title: 'Residual Risk Evaluation', article: 'Article 9(4)', required: true },
      { id: 'RM-005', title: 'Testing Procedures', article: 'Article 9(7)', required: true }
    ]
  },
  '6': {
    id: '6',
    title: 'GPAI Model Obligations',
    description: 'Specific requirements for General-Purpose AI models (Chapter V)',
    version: '1.0',
    category: 'GPAI',
    applicableRiskLevels: ['high', 'limited'],
    controls: 25,
    lastUpdated: '2023-12-20',
    status: 'draft',
    compliance: 65,
    overview: 'Requirements for general-purpose AI models including technical documentation, transparency obligations, and systemic risk assessments for models above compute thresholds.',
    keyControls: [
      { id: 'GP-001', title: 'Model Documentation', article: 'Article 53(1)(a)', required: true },
      { id: 'GP-002', title: 'Copyright Compliance', article: 'Article 53(1)(c)', required: true },
      { id: 'GP-003', title: 'Model Evaluation', article: 'Article 55(1)(a)', required: false },
      { id: 'GP-004', title: 'Systemic Risk Assessment', article: 'Article 55(1)(b)', required: false }
    ]
  }
};

export const PolicyPackDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showApplyDialog, setShowApplyDialog] = useState(false);
  const [availableSystems, setAvailableSystems] = useState([]);
  const [selectedSystems, setSelectedSystems] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [pack, setPack] = useState<any>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [appliedSystemsInfo, setAppliedSystemsInfo] = useState<any>(null);

  useEffect(() => {
    fetchPolicyPack();
  }, [id]);

  const fetchPolicyPack = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.POLICY_PACK_DETAIL(id!), {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const result = await response.json();

      if (result.success) {
        // Transform the data to match the component's expected format
        const transformedPack = {
          ...result.data,
          title: result.data.name,
          controls: Array.isArray(result.data.policies) ? result.data.policies.length : (result.data.policies || 42),
          applicableRiskLevels: result.data.applicableToRiskLevels?.map((level: string) =>
            level.replace('_RISK', '').toLowerCase()
          ) || ['high'],
          status: result.data.status?.toLowerCase() || 'active',
          compliance: 85,
          overview: result.data.description || 'This comprehensive policy pack addresses all requirements for AI systems as defined in the EU AI Act.',
          keyControls: Array.isArray(result.data.policies) && result.data.policies.length > 0
            ? result.data.policies.map((policy: any) => ({
                id: policy.id,
                title: policy.name,
                article: policy.requirement,
                required: policy.priority === 'CRITICAL' || policy.priority === 'HIGH'
              }))
            : [
                { id: 'CTRL-001', title: 'Risk Management System', article: 'Article 9', required: true },
                { id: 'CTRL-002', title: 'Data Governance', article: 'Article 10', required: true },
                { id: 'CTRL-003', title: 'Technical Documentation', article: 'Article 11', required: true },
                { id: 'CTRL-004', title: 'Record-keeping', article: 'Article 12', required: true },
                { id: 'CTRL-005', title: 'Transparency Provisions', article: 'Article 13', required: true }
              ]
        };
        setPack(transformedPack);
      } else {
        console.error('Failed to fetch policy pack:', result.message);
        setPack(null);
      }
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch policy pack:', error);
      setPack(null);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading policy pack...</p>
        </div>
      </div>
    );
  }

  if (!pack) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center">
          <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
          <p className="text-red-800">Policy pack not found</p>
        </div>
        <Link
          to="/policy-packs"
          className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Policy Packs
        </Link>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const config = {
      active: { color: 'bg-green-100 text-green-700 border-green-200', icon: CheckCircle },
      draft: { color: 'bg-yellow-100 text-yellow-700 border-yellow-200', icon: AlertCircle },
      archived: { color: 'bg-gray-100 text-gray-700 border-gray-200', icon: Shield }
    };

    const { color, icon: Icon } = config[status as keyof typeof config] || config.draft;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${color}`}>
        <Icon className="h-4 w-4 mr-1.5" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getComplianceColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const handleApplyClick = async () => {
    // Remove the hardcoded check - all policy packs can be applied
    
    setLoading(true);
    setShowApplyDialog(true);
    
    try {
      const response = await fetch(API_ENDPOINTS.POLICY_SYSTEMS(id), {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      const result = await response.json();
      if (result.success) {
        setAvailableSystems(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch systems:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApplySubmit = async () => {
    if (selectedSystems.length === 0) {
      alert('Please select at least one system');
      return;
    }

    setApplying(true);
    
    try {
      const response = await fetch(API_ENDPOINTS.POLICY_APPLY, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          policyPackId: id,
          systemIds: selectedSystems
        })
      });
      
      const result = await response.json();
      
      if (result.success) {
        // Enhanced success feedback
        setShowApplyDialog(false);

        // Prepare detailed success information
        const systemNames = availableSystems
          .filter(s => selectedSystems.includes(s.id))
          .map(s => s.name);

        setAppliedSystemsInfo({
          policyPackName: pack.name || pack.title,
          systemCount: selectedSystems.length,
          systemNames: systemNames,
          policiesApplied: result.data.policiesApplied || pack.policies || pack.controls,
          keyActions: generateKeyActions(pack)
        });

        setSelectedSystems([]);
        setShowSuccessModal(true);
      } else {
        alert(result.error || 'Failed to apply policy pack');
      }
    } catch (error) {
      console.error('Failed to apply policy pack:', error);
      alert('Failed to apply policy pack');
    } finally {
      setApplying(false);
    }
  };

  const generateKeyActions = (pack: any) => {
    // Generate key compliance actions based on policy pack type
    const actionsMap: { [key: string]: string[] } = {
      'EU AI Act - High-Risk Systems': [
        'Establish continuous risk monitoring and assessment procedures',
        'Implement comprehensive technical documentation system',
        'Deploy human oversight mechanisms with intervention capabilities',
        'Set up automatic event logging and record-keeping infrastructure',
        'Create transparency notices and user information protocols'
      ],
      'Transparency and Explainability Framework': [
        'Deploy AI interaction disclosure mechanisms',
        'Implement decision explanation generation system',
        'Create user-facing documentation and help resources',
        'Establish audit trails for all AI decisions',
        'Set up feedback collection and response processes'
      ],
      'Risk Management System': [
        'Conduct comprehensive risk identification workshops',
        'Develop risk mitigation strategies and controls',
        'Create incident response and escalation procedures',
        'Implement continuous monitoring dashboards',
        'Establish regular risk review and update cycles'
      ],
      'Data Governance Framework': [
        'Implement data quality monitoring systems',
        'Deploy bias detection and mitigation tools',
        'Create data lineage and provenance tracking',
        'Establish data retention and deletion policies',
        'Set up privacy-preserving data handling procedures'
      ],
      'Human Oversight Framework': [
        'Design intuitive human-machine interfaces',
        'Create operator training and certification programs',
        'Implement emergency stop and override mechanisms',
        'Establish decision review and appeal processes',
        'Deploy performance monitoring for human operators'
      ]
    };

    // Return actions based on pack name, or generic actions
    return actionsMap[pack.name] || [
      'Review and assess current AI system configuration',
      'Implement required technical controls and safeguards',
      'Update documentation and compliance records',
      'Train relevant personnel on new procedures',
      'Schedule regular compliance reviews and audits'
    ];
  };

  const toggleSystemSelection = (systemId: string) => {
    setSelectedSystems(prev => 
      prev.includes(systemId) 
        ? prev.filter(id => id !== systemId)
        : [...prev, systemId]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/policy-packs"
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{pack.title}</h1>
            <p className="text-sm text-gray-600 mt-1">{pack.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            <Download className="h-5 w-5 mr-2" />
            Export
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Edit className="h-5 w-5 mr-2" />
            Customize
          </button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <FileText className="h-5 w-5 text-gray-400" />
            <p className="text-sm text-gray-600">Version</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">v{pack.version}</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <Shield className="h-5 w-5 text-gray-400" />
            <p className="text-sm text-gray-600">Controls</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">{pack.controls}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <BarChart className="h-5 w-5 text-gray-400" />
            <p className="text-sm text-gray-600">Compliance</p>
          </div>
          <p className={`text-2xl font-bold ${getComplianceColor(pack.compliance).split(' ')[0]}`}>
            {pack.compliance}%
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="h-5 w-5 text-gray-400" />
            <p className="text-sm text-gray-600">Status</p>
          </div>
          <div className="mt-1">{getStatusBadge(pack.status)}</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overview and Controls */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Overview</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600">{pack.overview}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Key Controls</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {pack.keyControls.map((control) => (
                  <div key={control.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50">
                    <div className="flex-shrink-0 mt-0.5">
                      {control.required ? (
                        <AlertTriangle className="h-5 w-5 text-amber-500" />
                      ) : (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{control.title}</p>
                          <p className="text-sm text-gray-600 mt-1">Control ID: {control.id}</p>
                        </div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          {control.article}
                        </span>
                      </div>
                      {control.required && (
                        <p className="text-sm text-amber-600 mt-2">
                          <span className="font-medium">Required:</span> This control is mandatory for compliance
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Details</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-600">Category</p>
                <p className="text-sm font-medium text-gray-900 mt-1">{pack.category}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Applicable Risk Levels</p>
                <div className="flex gap-2 mt-2">
                  {pack.applicableRiskLevels.map(level => (
                    <span
                      key={level}
                      className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full capitalize"
                    >
                      {level} Risk
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600">Last Updated</p>
                <p className="text-sm font-medium text-gray-900 mt-1">
                  {new Date(pack.lastUpdated).toLocaleDateString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-600">Implementation Status</p>
                <div className="mt-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span className="font-medium">{pack.compliance}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        pack.compliance >= 90 ? 'bg-green-600' :
                        pack.compliance >= 70 ? 'bg-yellow-600' : 'bg-red-600'
                      }`}
                      style={{ width: `${pack.compliance}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <BookOpen className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-blue-900">Apply to Systems</h3>
                <p className="text-sm text-blue-700 mt-1">
                  This policy pack can be applied to your AI systems with matching risk levels to ensure compliance.
                </p>
                <button 
                  onClick={() => handleApplyClick()}
                  className="mt-3 inline-flex items-center px-3 py-1.5 border border-blue-600 text-sm font-medium rounded-lg text-blue-600 hover:bg-blue-100"
                >
                  Apply Policy Pack
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Policy Pack Dialog */}
      {showApplyDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowApplyDialog(false)} />
          <div className="bg-white rounded-lg shadow-xl z-10 w-full max-w-2xl mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Apply Policy Pack to Systems</h2>
              <button 
                onClick={() => setShowApplyDialog(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-900 mb-2">Policy Pack Details</h3>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="font-medium text-blue-900">{pack?.title}</p>
                  <p className="text-sm text-blue-700 mt-1">{pack?.description}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Select AI Systems to Apply Policy</h3>
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin h-8 w-8 border-b-2 border-blue-600 rounded-full mx-auto mb-2"></div>
                    <p className="text-sm text-gray-500">Loading available systems...</p>
                  </div>
                ) : availableSystems.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Shield className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p>No high-risk AI systems found.</p>
                    <p className="text-sm mt-1">Create high-risk AI systems first to apply this policy pack.</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {availableSystems.map((system: any) => (
                      <div key={system.id} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <input
                          type="checkbox"
                          id={`system-${system.id}`}
                          checked={selectedSystems.includes(system.id)}
                          onChange={() => toggleSystemSelection(system.id)}
                          className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                        />
                        <label htmlFor={`system-${system.id}`} className="ml-3 flex-1 cursor-pointer">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900">{system.name}</p>
                              <p className="text-xs text-gray-500">
                                Status: {system.status} | Created: {new Date(system.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                              High Risk
                            </span>
                          </div>
                        </label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowApplyDialog(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleApplySubmit}
                disabled={selectedSystems.length === 0 || applying}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {applying ? (
                  <>
                    <div className="animate-spin h-4 w-4 border-b-2 border-white rounded-full mr-2 inline-block"></div>
                    Applying...
                  </>
                ) : (
                  `Apply to ${selectedSystems.length} System${selectedSystems.length !== 1 ? 's' : ''}`
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Success Modal */}
      {showSuccessModal && appliedSystemsInfo && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity"
              onClick={() => setShowSuccessModal(false)}
            />

            {/* Modal */}
            <div className="relative w-full max-w-4xl transform rounded-lg bg-white shadow-2xl transition-all">
              {/* Success Header */}
              <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4 rounded-t-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white bg-opacity-20">
                      <CheckCircle className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">Policy Pack Successfully Applied!</h2>
                      <p className="text-green-100">"{appliedSystemsInfo.policyPackName}" has been activated</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowSuccessModal(false)}
                    className="text-white hover:text-green-100 transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="px-6 py-4">
                {/* Summary Section */}
                <div className="mb-6 rounded-lg bg-blue-50 p-4">
                  <h3 className="mb-2 text-lg font-semibold text-blue-900">What This Means:</h3>
                  <p className="text-blue-700">
                    The policy pack has been successfully applied to {appliedSystemsInfo.systemCount} AI system{appliedSystemsInfo.systemCount !== 1 ? 's' : ''}.
                    These systems are now governed by {appliedSystemsInfo.policiesApplied} compliance controls that will:
                  </p>
                </div>

                {/* Applied Systems */}
                <div className="mb-6">
                  <h4 className="mb-3 font-semibold text-gray-900">AI Systems Now Under Governance:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {appliedSystemsInfo.systemNames.map((name: string, index: number) => (
                      <div key={index} className="flex items-center space-x-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="text-sm font-medium text-gray-900">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Actions */}
                <div className="mb-6">
                  <h4 className="mb-3 font-semibold text-gray-900">Key Actions Being Implemented:</h4>
                  <div className="space-y-2">
                    {appliedSystemsInfo.keyActions.map((action: string, index: number) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="mt-1 h-2 w-2 rounded-full bg-blue-500" />
                        <span className="text-sm text-gray-700">{action}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compliance Timeline */}
                <div className="mb-6 rounded-lg bg-yellow-50 p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-900">Next Steps:</h4>
                      <ul className="mt-2 space-y-1 text-sm text-yellow-800">
                        <li>• Technical controls will be activated within 24 hours</li>
                        <li>• Documentation requirements must be completed within 7 days</li>
                        <li>• First compliance review scheduled in 30 days</li>
                        <li>• Continuous monitoring begins immediately</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Automatic Features */}
                <div className="rounded-lg bg-gray-50 p-4">
                  <h4 className="mb-2 font-semibold text-gray-900">Automated Governance Features Now Active:</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-blue-600" />
                      <span className="text-gray-700">Real-time risk monitoring</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-blue-600" />
                      <span className="text-gray-700">Automated compliance reporting</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-4 w-4 text-blue-600" />
                      <span className="text-gray-700">Violation alerts and notifications</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <BarChart className="h-4 w-4 text-blue-600" />
                      <span className="text-gray-700">Performance metrics tracking</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4 bg-gray-50 rounded-b-lg">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>Policy effective immediately • {new Date().toLocaleString()}</span>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setShowSuccessModal(false);
                      navigate('/registry');
                    }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    View AI Registry
                  </button>
                  <button
                    onClick={() => setShowSuccessModal(false)}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};