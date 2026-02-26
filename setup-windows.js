const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

function log(message, type = 'info') {
  const colors = {
    info: '\x1b[36m',
    success: '\x1b[32m',
    error: '\x1b[31m',
    warning: '\x1b[33m'
  };
  const reset = '\x1b[0m';
  console.log(`${colors[type]}${message}${reset}`);
}

function exec(command, options = {}) {
  try {
    return execSync(command, { 
      stdio: options.silent ? 'pipe' : 'inherit',
      ...options 
    });
  } catch (error) {
    if (!options.ignoreError) {
      throw error;
    }
    return null;
  }
}

async function findPostgresPath() {
  const possiblePaths = [
    'C:\\Program Files\\PostgreSQL\\16\\bin',
    'C:\\Program Files\\PostgreSQL\\15\\bin',
    'C:\\Program Files\\PostgreSQL\\14\\bin',
    'C:\\Program Files\\PostgreSQL\\13\\bin',
    'C:\\Program Files (x86)\\PostgreSQL\\16\\bin',
    'C:\\Program Files (x86)\\PostgreSQL\\15\\bin',
  ];

  for (const pgPath of possiblePaths) {
    if (fs.existsSync(path.join(pgPath, 'psql.exe'))) {
      return pgPath;
    }
  }
  return null;
}

async function setup() {
  console.clear();
  log('╔════════════════════════════════════════════════════════╗', 'success');
  log('║     🌾 FarmConnect Automated Setup for Windows 🌾     ║', 'success');
  log('╚════════════════════════════════════════════════════════╝', 'success');
  console.log('');

  try {
    // Step 1: Check Node.js
    log('Step 1: Checking Node.js...', 'info');
    try {
      const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
      const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
      log(`✓ Node.js ${nodeVersion} found`, 'success');
      log(`✓ npm ${npmVersion} found`, 'success');
    } catch (error) {
      log('✗ Node.js not found!', 'error');
      log('Please install Node.js from: https://nodejs.org/', 'warning');
      process.exit(1);
    }
    console.log('');

    // Step 2: Check PostgreSQL
    log('Step 2: Checking PostgreSQL...', 'info');
    const pgPath = await findPostgresPath();
    
    let psqlCommand = 'psql';
    let pgPassword = '';
    let skipDatabase = false;

    if (!pgPath) {
      log('✗ PostgreSQL not found in standard locations', 'warning');
      const skip = await question('Do you want to skip database setup for now? (y/n): ');
      if (skip.toLowerCase() === 'y') {
        skipDatabase = true;
        log('⚠ Skipping database setup. App will run without database.', 'warning');
      } else {
        log('Please install PostgreSQL from: https://www.postgresql.org/download/windows/', 'error');
        process.exit(1);
      }
    } else {
      log(`✓ PostgreSQL found at: ${pgPath}`, 'success');
      psqlCommand = `"${path.join(pgPath, 'psql.exe')}"`;
      
      // Get PostgreSQL password
      pgPassword = await question('Enter PostgreSQL password (default: postgres123): ');
      if (!pgPassword) pgPassword = 'postgres123';
    }
    console.log('');

    // Step 3: Install Dependencies
    log('Step 3: Installing npm dependencies...', 'info');
    log('This may take 2-5 minutes...', 'warning');
    exec('npm install');
    log('✓ Dependencies installed successfully', 'success');
    console.log('');

    // Step 4: Create .env file
    log('Step 4: Creating .env file...', 'info');
    if (fs.existsSync('.env')) {
      log('⚠ .env file already exists, skipping...', 'warning');
    } else {
      const envExample = fs.readFileSync('.env.example', 'utf8');
      const envContent = envExample.replace('DB_PASSWORD=your_password', `DB_PASSWORD=${pgPassword}`);
      fs.writeFileSync('.env', envContent);
      log('✓ .env file created', 'success');
    }
    console.log('');

    // Step 5: Setup Database
    if (!skipDatabase) {
      log('Step 5: Setting up database...', 'info');
      
      // Create database
      log('Creating database "farmconnect"...', 'info');
      const createDbCommand = `${psqlCommand} -U postgres -c "CREATE DATABASE farmconnect;" 2>nul`;
      process.env.PGPASSWORD = pgPassword;
      exec(createDbCommand, { ignoreError: true, shell: true });
      log('✓ Database created (or already exists)', 'success');

      // Create tables
      log('Creating database tables...', 'info');
      const schemaPath = path.join(__dirname, 'server', 'database', 'schema.sql');
      const createTablesCommand = `${psqlCommand} -U postgres -d farmconnect -f "${schemaPath}"`;
      exec(createTablesCommand, { shell: true });
      log('✓ Tables created successfully', 'success');

      // Add sample data
      log('Adding sample data...', 'info');
      const seedPath = path.join(__dirname, 'server', 'database', 'seed.sql');
      const seedCommand = `${psqlCommand} -U postgres -d farmconnect -f "${seedPath}"`;
      exec(seedCommand, { shell: true });
      log('✓ Sample data added successfully', 'success');
    } else {
      log('Step 5: Skipping database setup', 'warning');
    }
    console.log('');

    // Success message
    log('╔════════════════════════════════════════════════════════╗', 'success');
    log('║              ✓ Setup Complete! 🎉                      ║', 'success');
    log('╚════════════════════════════════════════════════════════╝', 'success');
    console.log('');
    
    log('To start the application:', 'info');
    log('', 'info');
    log('  Terminal 1 (Backend):', 'warning');
    log('    npm start', 'success');
    log('', 'info');
    log('  Terminal 2 (Frontend):', 'warning');
    log('    npm run frontend', 'success');
    log('', 'info');
    log('  Then open browser:', 'warning');
    log('    http://localhost:8000', 'success');
    log('', 'info');
    
    if (!skipDatabase) {
      log('Test Login Credentials:', 'info');
      log('  Farmer - Phone: 9876543210, Password: test123', 'success');
      log('  Buyer  - Phone: 9876543211, Password: test123', 'success');
    }
    console.log('');

  } catch (error) {
    log('', 'error');
    log('✗ Setup failed!', 'error');
    log(`Error: ${error.message}`, 'error');
    console.log('');
    log('Please check the error above and try again.', 'warning');
    process.exit(1);
  } finally {
    rl.close();
  }
}

setup();
