const http = require('http');
const fs = require('fs');

console.log('\n🔍 FarmConnect - System Check\n');
console.log('═══════════════════════════════════════\n');

// Test 1: Check Node.js
console.log('✓ Node.js:', process.version);
console.log('✓ Platform:', process.platform);
console.log('');

// Test 2: Check files exist
console.log('📁 Checking files...');
const files = [
  'index.html',
  'styles.css',
  'script.js',
  'package.json',
  'server/index.js',
  '.env'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`  ✓ ${file}`);
  } else {
    console.log(`  ✗ ${file} - MISSING!`);
  }
});
console.log('');

// Test 3: Check if ports are available
console.log('🔌 Checking ports...');

function checkPort(port, name) {
  return new Promise((resolve) => {
    const server = http.createServer();
    server.listen(port, () => {
      server.close();
      console.log(`  ✓ Port ${port} (${name}) - Available`);
      resolve(true);
    });
    server.on('error', () => {
      console.log(`  ✗ Port ${port} (${name}) - In use or blocked`);
      resolve(false);
    });
  });
}

async function runTests() {
  await checkPort(5000, 'Backend');
  await checkPort(8000, 'Frontend');
  
  console.log('');
  console.log('═══════════════════════════════════════');
  console.log('\n📋 Next Steps:\n');
  
  if (!fs.existsSync('.env')) {
    console.log('⚠️  .env file missing!');
    console.log('   Run: copy .env.example .env\n');
  }
  
  if (!fs.existsSync('node_modules')) {
    console.log('⚠️  Dependencies not installed!');
    console.log('   Run: npm install\n');
  }
  
  console.log('To start the application:');
  console.log('  1. npm start (in one terminal)');
  console.log('  2. npx http-server -p 8000 (in another terminal)');
  console.log('  3. Open: http://localhost:8000\n');
}

runTests();
