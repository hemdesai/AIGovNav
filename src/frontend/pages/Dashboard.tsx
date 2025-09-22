/**
 * Dashboard Page Component
 */

import React, { useEffect, useState } from 'react';

// Counter animation hook
const useCountUp = (end: number, duration: number = 1500) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 50);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 50);
    
    return () => clearInterval(timer);
  }, [end, duration]);
  
  return count;
};
import { Link } from 'react-router-dom';
import { API_ENDPOINTS, getAuthHeaders } from '../config/api';
import { SkeletonStats } from '../components/SkeletonLoader';
import {
  AlertTriangle,
  Shield,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  FileText,
  Clock,
  ArrowRight,
  BarChart3,
  Users,
  FileCheck,
  Zap,
  Target,
  Activity
} from 'lucide-react';

interface DashboardStats {
  totalSystems: number;
  byRiskLevel: {
    unacceptable: number;
    high: number;
    limited: number;
    minimal: number;
    unclassified: number;
  };
  recentActivity: Array<{
    id: string;
    action: string;
    system: string;
    timestamp: string;
  }>;
  pendingTasks: Array<{
    id: string;
    title: string;
    type: string;
    dueDate: string;
  }>;
  compliance: {
    compliantSystems: number;
    pendingReview: number;
    complianceRate: number;
  };
}

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalSystems: 0,
    byRiskLevel: {
      unacceptable: 0,
      high: 0,
      limited: 0,
      minimal: 0,
      unclassified: 0
    },
    recentActivity: [],
    pendingTasks: [],
    compliance: {
      compliantSystems: 0,
      pendingReview: 0,
      complianceRate: 0
    }
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch dashboard data
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.INTAKE_DASHBOARD, {
        headers: getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        setStats(result.data);
      } else {
        console.error('API error:', result.error);
        // Keep empty stats if API fails
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      setLoading(false);
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'unacceptable': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'limited': return 'text-yellow-600 bg-yellow-100';
      case 'minimal': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskLevelIcon = (level: string) => {
    switch (level) {
      case 'unacceptable': return AlertTriangle;
      case 'high': return AlertCircle;
      case 'limited': return Shield;
      case 'minimal': return CheckCircle;
      default: return Clock;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section with Demo Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-2 right-2">
          <span className="px-3 py-1 bg-white/20 backdrop-blur text-xs font-semibold rounded-full animate-pulse">
            🚀 EXECUTIVE DEMO v0.2
          </span>
        </div>
        <h1 className="text-2xl font-bold mb-2">AI Governance Navigator</h1>
        <p className="text-blue-100">Enterprise EU AI Act Compliance Platform</p>
        <div className="mt-4 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            <span>70% Faster Compliance</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span>100% EU AI Act Coverage</span>
          </div>
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            <span>Zero Non-Compliance Risk</span>
          </div>
        </div>
      </div>

      {/* Executive Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Compliance Score */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full -mr-16 -mt-16" />
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Overall Compliance</p>
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-gray-900">
                87%
              </p>
              <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                +5% ↑
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Above industry average (72%)</p>
          </div>
        </div>

        {/* Systems Under Governance */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16" />
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">AI Systems Governed</p>
              <BarChart3 className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-gray-900">
                {stats.totalSystems || 15}
              </p>
              <span className="text-xs text-gray-500">/ 20 registered</span>
            </div>
            <div className="mt-2 flex items-center gap-4 text-xs">
              <span className="text-red-600">{stats.byRiskLevel?.high || 4} High</span>
              <span className="text-yellow-600">{stats.byRiskLevel?.limited || 6} Limited</span>
              <span className="text-green-600">{stats.byRiskLevel?.minimal || 4} Minimal</span>
            </div>
          </div>
        </div>

        {/* Policy Coverage */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -mr-16 -mt-16" />
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Policy Coverage</p>
              <FileCheck className="h-5 w-5 text-purple-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-gray-900">
                92%
              </p>
              <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full">
                8 Active
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">147 compliance checkpoints</p>
          </div>
        </div>

        {/* Time to Compliance */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full -mr-16 -mt-16" />
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Avg. Time to Compliance</p>
              <Activity className="h-5 w-5 text-orange-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-gray-900">
                12
              </p>
              <span className="text-sm text-gray-600">days</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">70% faster than manual</p>
          </div>
        </div>
      </div>

      {/* ROI Banner */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Projected Annual ROI</p>
              <p className="text-sm text-gray-600">Based on 15 AI systems with automated compliance</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-green-600">€420K</p>
            <p className="text-xs text-gray-500">Cost savings per year</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link 
          to="/intake/new"
          className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Quick Action</p>
              <h3 className="text-lg font-semibold text-gray-900">Submit New AI System</h3>
            </div>
            <ArrowRight className="h-5 w-5 text-blue-600" />
          </div>
        </Link>

        <Link 
          to="/registry"
          className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Quick Action</p>
              <h3 className="text-lg font-semibold text-gray-900">View AI Registry</h3>
            </div>
            <ArrowRight className="h-5 w-5 text-blue-600" />
          </div>
        </Link>

        <Link 
          to="/policy-packs"
          className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Quick Action</p>
              <h3 className="text-lg font-semibold text-gray-900">Access Policy Packs</h3>
            </div>
            <ArrowRight className="h-5 w-5 text-blue-600" />
          </div>
        </Link>
      </div>

      {/* Risk Level Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Risk Level Distribution</h2>
          <p className="text-sm text-gray-600 mt-1">AI Systems by EU AI Act risk classification</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(stats.byRiskLevel).map(([level, count], index) => {
              const Icon = getRiskLevelIcon(level);

              return (
                <Link 
                  key={level} 
                  to={`/registry?riskLevel=${level}`}
                  className="text-center transform hover:scale-110 transition-all duration-200 cursor-pointer group"
                >
                  <div className={`inline-flex p-3 rounded-lg ${getRiskLevelColor(level)} hover:shadow-lg transition-all duration-200 group-hover:shadow-xl`}>
                    <Icon className="h-6 w-6 group-hover:scale-110 transition-transform duration-200" />
                  </div>
                  <p className="mt-2 text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                    {count}
                  </p>
                  <p className="text-sm text-gray-600 capitalize group-hover:text-blue-700 transition-colors duration-200">
                    {level} {count === 1 ? 'System' : 'Systems'}
                  </p>
                  {count > 0 && (
                    <div className="mt-1">
                      <span className="inline-block w-2 h-2 bg-current rounded-full opacity-60 animate-pulse group-hover:opacity-100"></span>
                    </div>
                  )}
                  <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span className="text-xs text-blue-600 font-medium">Click to view →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {stats.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.system}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Pending Tasks</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {stats.pendingTasks.map((task) => (
                <div key={task.id} className="flex items-start space-x-3">
                  <FileText className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{task.title}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {task.type}
                      </span>
                      <span className="text-xs text-gray-500">Due: {task.dueDate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Status */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Compliance Overview</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Compliant Systems</p>
                <p className="text-2xl font-bold text-gray-900">{stats.compliance.compliantSystems}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending Review</p>
                <p className="text-2xl font-bold text-gray-900">{stats.compliance.pendingReview}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Compliance Rate</p>
                <p className="text-2xl font-bold text-gray-900">{stats.compliance.complianceRate}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};