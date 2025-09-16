# AI Governance Navigator - Replit Deployment

## 🚀 Quick Start on Replit

This branch is optimized for deployment on Replit with simplified dependencies and configuration.

### Features in this MVP Demo

1. **AI System Registry** - Track and manage AI systems
2. **EU AI Act Risk Classification** - Automated risk assessment
3. **Policy Management** - Pre-built EU AI Act policy packs
4. **Interactive Dashboard** - Visual compliance tracking
5. **Simplified Authentication** - Demo auth system (no external dependencies)

### Setup Instructions

1. **Import to Replit**
   - Fork this repository to your GitHub account
   - Import the `replit-deployment` branch to Replit
   - Replit will automatically detect the Node.js environment

2. **Environment Setup**
   - The app will use SQLite database (no external DB needed)
   - Default environment variables are pre-configured
   - Optional: Add custom secrets in Replit's Secrets tab

3. **Run the Application**
   - Click the "Run" button in Replit
   - The app will:
     - Install dependencies
     - Set up the SQLite database
     - Start both backend (port 5000) and frontend (port 5173)
   - Access the app via the Replit preview URL

### Demo Credentials

For testing purposes, you can use any email/password combination:
- Admin access: Use any email containing "admin"
- Regular user: Use any other email

Examples:
- Email: `admin@test.com` → Admin role
- Email: `user@test.com` → User role

### Simplified Architecture

This Replit version uses:
- **Database**: SQLite (local file-based)
- **Authentication**: Simplified JWT (no Supabase)
- **Backend**: Express.js on port 5000
- **Frontend**: React + Vite on port 5173
- **No Docker/Redis required**

### Key Differences from Production

| Feature | Production | Replit Demo |
|---------|------------|-------------|
| Database | PostgreSQL | SQLite |
| Auth | Supabase SSO | Simple JWT |
| Cache | Redis | In-memory |
| File Storage | Cloud | Local |
| Rate Limiting | Strict | Relaxed |

### API Endpoints

The backend provides these demo endpoints:

- `GET /api/health` - Health check
- `POST /api/auth/login` - Demo login (accepts any credentials)
- `GET /api/ai-systems` - List AI systems
- `GET /api/policies` - List policies
- `GET /api/risk-assessments/:id` - Get risk assessment

### Customization

To customize for your demo:

1. **Modify mock data**: Edit `src/backend/index.replit.ts`
2. **Change UI theme**: Edit `src/frontend/styles/globals.css`
3. **Add features**: The codebase is modular and easy to extend

### Sharing Your Demo

Once deployed on Replit:
1. Click "Share" in Replit
2. Get your public URL: `https://[project-name].[username].repl.co`
3. Share with colleagues for feedback
4. Optional: Enable always-on with Replit's Hacker plan

### Troubleshooting

If you encounter issues:

1. **Port conflicts**: Ensure ports 5000 and 5173 are not blocked
2. **Database errors**: Delete `dev.db` and restart to recreate
3. **Build failures**: Clear `node_modules` and reinstall
4. **Auth issues**: Clear browser localStorage and retry

### Next Steps

After testing on Replit:
1. Gather feedback from stakeholders
2. Identify priority features for production
3. Plan migration to production infrastructure
4. Implement enterprise features (SSO, audit logs, etc.)

### Support

- GitHub Issues: [Report bugs](https://github.com/yourusername/AIGovNav/issues)
- Documentation: See main README.md for full docs
- Demo Video: [Watch walkthrough](https://your-demo-link.com)

---

**Note**: This is a demonstration version optimized for Replit. For production deployment, use the main branch with full infrastructure support.