/**
 * Simplified Backend Server for Replit Deployment
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import authMiddleware from './middleware/auth.replit.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable for development
  crossOriginEmbedderPolicy: false
}));

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: 'replit',
    version: '0.2.0'
  });
});

// Auth routes
app.post('/api/auth/login', authMiddleware.login);

// Demo API routes with simplified auth
app.use('/api/*', authMiddleware.authenticateUser);

// AI Systems routes
app.get('/api/ai-systems', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        name: 'Customer Service Chatbot',
        riskLevel: 'LIMITED_RISK',
        status: 'IN_PRODUCTION',
        department: 'Customer Support',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'HR Recruitment AI',
        riskLevel: 'HIGH_RISK',
        status: 'UNDER_REVIEW',
        department: 'Human Resources',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Financial Risk Assessment',
        riskLevel: 'HIGH_RISK',
        status: 'APPROVED',
        department: 'Finance',
        createdAt: new Date().toISOString()
      }
    ],
    total: 3
  });
});

// Policies routes
app.get('/api/policies', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        name: 'Prohibited AI Systems Policy',
        category: 'PROHIBITED_AI',
        status: 'PUBLISHED',
        version: '1.0',
        euActArticle: 'Article 5'
      },
      {
        id: '2',
        name: 'High-Risk AI Systems Policy',
        category: 'HIGH_RISK_AI',
        status: 'PUBLISHED',
        version: '1.0',
        euActArticle: 'Article 6-15'
      },
      {
        id: '3',
        name: 'Transparency Requirements',
        category: 'TRANSPARENCY',
        status: 'DRAFT',
        version: '0.9',
        euActArticle: 'Article 52'
      }
    ],
    total: 3
  });
});

// Risk assessments route
app.get('/api/risk-assessments/:systemId', (req, res) => {
  res.json({
    success: true,
    data: {
      id: '1',
      systemId: req.params.systemId,
      classification: 'HIGH_RISK',
      confidence: 0.85,
      rationale: 'System falls under Annex III category for employment and worker management',
      euActArticles: ['Article 6', 'Article 9', 'Article 13'],
      annexCategories: ['Employment', 'Education'],
      assessedAt: new Date().toISOString()
    }
  });
});

// Static files - serve frontend build
if (process.env.NODE_ENV === 'production') {
  const frontendPath = path.join(__dirname, '../../dist');
  app.use(express.static(frontendPath));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
🚀 AI Governance Navigator (Replit Edition)
📍 Server running on http://0.0.0.0:${PORT}
🌍 Environment: ${process.env.NODE_ENV || 'development'}
📊 Database: SQLite (local)
🔐 Auth: Simplified JWT
  `);
});