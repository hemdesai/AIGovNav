// Backend entry point for AI Governance Navigator
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

// Import routes
import intakeDbRoutes from './routes/intake-db.js';
import policiesDbRoutes from './routes/policies-db.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
// Allow all origins in development mode for easier testing
app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    // In development, allow all origins
    if (process.env.NODE_ENV === 'development') {
      return callback(null, true);
    }

    // In production, use a whitelist
    const allowedOrigins = [
      process.env.FRONTEND_URL || 'http://localhost:5173',
      'http://localhost:5173',
      'http://10.32.15.218:5173'
    ];

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    version: '0.1.0'
  });
});

// Root API endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'AI Governance Navigator API',
    version: '0.1.0',
    endpoints: {
      health: '/api/health',
      intake: '/api/v1/intake',
      registry: '/api/v1/registry',
      policies: '/api/v1/policy-pack'
    }
  });
});

// API Routes - Use database routes
app.use('/api/v1/intake', intakeDbRoutes);
app.use('/api/intake', intakeDbRoutes); // Also support simpler path
console.log('✅ Using SQLite database routes for intake');
app.use('/api/v1/policies', policiesDbRoutes);
app.use('/api/v1/policy-pack', policiesDbRoutes); // Also support alternate path
console.log('✅ Using SQLite database routes for policies');

// Mock routes for other endpoints
app.use('/api/v1/documents', (req, res) => res.json({ message: 'Documents endpoint (demo mode)', documents: [] }));
app.use('/api/v1/compliance', (req, res) => res.json({ message: 'Compliance endpoint (demo mode)', status: 'compliant' }));

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
});