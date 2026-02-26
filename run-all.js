const { spawn } = require('child_process');
const path = require('path');

console.log('\x1b[36m%s\x1b[0m', '╔════════════════════════════════════════════════════════╗');
console.log('\x1b[36m%s\x1b[0m', '║     🌾 FarmConnect - Starting Full Application 🌾     ║');
console.log('\x1b[36m%s\x1b[0m', '╚════════════════════════════════════════════════════════╝');
console.log('');

// Start backend
console.log('\x1b[33m%s\x1b[0m', '🚀 Starting Backend Server on port 5000...');
const backend = spawn('node', ['server/index.js'], {
  stdio: 'inherit',
  shell: true
});

// Wait 3 seconds for backend to start
setTimeout(() => {
  console.log('');
  console.log('\x1b[33m%s\x1b[0m', '🌐 Starting Frontend Server on port 8000...');
  
  // Start frontend
  const frontend = spawn('npx', ['http-server', '-p', '8000'], {
    stdio: 'inherit',
    shell: true
  });

  // Wait 2 seconds then open browser
  setTimeout(() => {
    console.log('');
    console.log('\x1b[32m%s\x1b[0m', '✓ Backend running on: http://localhost:5000');
    console.log('\x1b[32m%s\x1b[0m', '✓ Frontend running on: http://localhost:8000');
    console.log('');
    console.log('\x1b[36m%s\x1b[0m', '🌐 Opening browser...');
    
    // Open browser
    const open = require('child_process').exec;
    const url = 'http://localhost:8000';
    
    switch (process.platform) {
      case 'win32':
        open(`start ${url}`);
        break;
      case 'darwin':
        open(`open ${url}`);
        break;
      default:
        open(`xdg-open ${url}`);
    }

    console.log('');
    console.log('\x1b[32m%s\x1b[0m', '╔════════════════════════════════════════════════════════╗');
    console.log('\x1b[32m%s\x1b[0m', '║              ✓ Application Running! 🎉                 ║');
    console.log('\x1b[32m%s\x1b[0m', '╚════════════════════════════════════════════════════════╝');
    console.log('');
    console.log('\x1b[33m%s\x1b[0m', 'Test Login:');
    console.log('  Farmer - Phone: 9876543210, Password: test123');
    console.log('  Buyer  - Phone: 9876543211, Password: test123');
    console.log('');
    console.log('\x1b[31m%s\x1b[0m', 'Press Ctrl+C to stop all servers');
    console.log('');
  }, 2000);

  // Handle frontend exit
  frontend.on('exit', (code) => {
    console.log('\x1b[31m%s\x1b[0m', '✗ Frontend stopped');
    backend.kill();
    process.exit(code);
  });

}, 3000);

// Handle backend exit
backend.on('exit', (code) => {
  console.log('\x1b[31m%s\x1b[0m', '✗ Backend stopped');
  process.exit(code);
});

// Handle Ctrl+C
process.on('SIGINT', () => {
  console.log('');
  console.log('\x1b[33m%s\x1b[0m', '🛑 Stopping all servers...');
  backend.kill();
  process.exit(0);
});
