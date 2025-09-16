/**
 * Simplified API Configuration for Replit
 */

// In Replit, the frontend and backend run on the same domain
const getApiUrl = () => {
  // Check if we're in Replit environment
  if (typeof window !== 'undefined' && window.location.hostname.includes('repl')) {
    // Use relative URL for Replit
    return '';
  }
  // Fallback for local development
  return import.meta.env.VITE_API_URL || 'http://localhost:5000';
};

export const API_BASE_URL = getApiUrl();

export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH_LOGIN: `${API_BASE_URL}/api/auth/login`,
  AUTH_SIGNUP: `${API_BASE_URL}/api/auth/signup`,
  AUTH_LOGOUT: `${API_BASE_URL}/api/auth/logout`,
  
  // AI Systems endpoints
  AI_SYSTEMS: `${API_BASE_URL}/api/ai-systems`,
  AI_SYSTEM_DETAIL: (id: string) => `${API_BASE_URL}/api/ai-systems/${id}`,
  AI_SYSTEM_CREATE: `${API_BASE_URL}/api/ai-systems`,
  AI_SYSTEM_UPDATE: (id: string) => `${API_BASE_URL}/api/ai-systems/${id}`,
  AI_SYSTEM_CLASSIFY: (id: string) => `${API_BASE_URL}/api/ai-systems/${id}/classify`,
  
  // Risk Assessment endpoints
  RISK_ASSESSMENTS: (systemId: string) => `${API_BASE_URL}/api/risk-assessments/${systemId}`,
  
  // Policy endpoints
  POLICIES: `${API_BASE_URL}/api/policies`,
  POLICY_DETAIL: (id: string) => `${API_BASE_URL}/api/policies/${id}`,
  POLICY_PACKS: `${API_BASE_URL}/api/policy-packs`,
  
  // Dashboard
  DASHBOARD: `${API_BASE_URL}/api/dashboard`,
  
  // Health check
  HEALTH: `${API_BASE_URL}/api/health`
};

export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Authorization': token ? `Bearer ${token}` : '',
    'Content-Type': 'application/json'
  };
};

// Helper function for API calls
export const apiCall = async (url: string, options: RequestInit = {}) => {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers
    }
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.json();
};

export default {
  API_BASE_URL,
  API_ENDPOINTS,
  getAuthHeaders,
  apiCall
};