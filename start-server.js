// Simple startup script for PM2
import { spawn } from 'child_process';
import path from 'path';

// Start backend
const backend = spawn('npx', ['tsx', 'src/backend/index.ts'], {
  cwd: path.resolve('.'),
  env: { ...process.env },
  shell: true,
  stdio: 'inherit'
});

// Start frontend
const frontend = spawn('npm', ['run', 'dev:frontend'], {
  cwd: path.resolve('.'),
  env: { ...process.env },
  shell: true,
  stdio: 'inherit'
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('Shutting down servers...');
  backend.kill();
  frontend.kill();
  process.exit();
});

console.log('AI Governance Navigator started!');
console.log('Frontend: http://10.32.15.218:5173');
console.log('Backend API: http://10.32.15.218:3000');