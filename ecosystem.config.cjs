module.exports = {
  apps: [
    {
      name: 'aigovnav-backend',
      script: 'node_modules/.bin/tsx',
      args: 'src/backend/index.ts',
      cwd: './AIGovNav',
      env: {
        NODE_ENV: 'development',
        PORT: 3000
      },
      watch: false,
      instances: 1,
      autorestart: true,
      max_memory_restart: '1G'
    },
    {
      name: 'aigovnav-frontend',
      script: 'npm',
      args: 'run dev:frontend',
      cwd: './AIGovNav',
      env: {
        NODE_ENV: 'development'
      },
      watch: false,
      instances: 1,
      autorestart: true
    }
  ]
};