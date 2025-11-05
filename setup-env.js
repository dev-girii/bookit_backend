#!/usr/bin/env node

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

async function setupEnv() {
  console.log('📝 BookIt Backend - Environment Setup\n');
  
  const envPath = path.join(__dirname, '.env');
  
  if (fs.existsSync(envPath)) {
    const overwrite = await question('⚠️  .env file already exists. Overwrite? (y/N): ');
    if (overwrite.toLowerCase() !== 'y') {
      console.log('❌ Setup cancelled.');
      rl.close();
      return;
    }
  }
  
  console.log('\nPlease provide your PostgreSQL connection details:');
  console.log('(Press Enter to use defaults)\n');
  
  const username = await question('PostgreSQL Username [postgres]: ') || 'postgres';
  const password = await question('PostgreSQL Password: ');
  const host = await question('PostgreSQL Host [localhost]: ') || 'localhost';
  const port = await question('PostgreSQL Port [5432]: ') || '5432';
  const database = await question('Database Name [bookit]: ') || 'bookit';
  
  const portNum = await question('Backend Server Port [3001]: ') || '3001';
  const nodeEnv = await question('Node Environment [development]: ') || 'development';
  
  // Use separate variables format (recommended)
  const envContent = `# Server Configuration
PORT=${portNum}
NODE_ENV=${nodeEnv}

# Database Configuration - Option 1: Single connection string (commented out)
# DATABASE_URL=postgresql://${username}:${password}@${host}:${port}/${database}

# Database Configuration - Option 2: Separate variables (recommended)
DB_HOST=${host}
DB_PORT=${port}
DB_USER=${username}
DB_PASSWORD=${password}
DB_NAME=${database}
`;
  
  fs.writeFileSync(envPath, envContent);
  
  console.log('\n✅ .env file created successfully!');
  console.log(`📍 Location: ${envPath}`);
  console.log('\n📋 Contents:');
  console.log(envContent);
  console.log('💡 You can now run: npm run seed');
  
  rl.close();
}

setupEnv().catch(err => {
  console.error('❌ Error:', err);
  rl.close();
  process.exit(1);
});

