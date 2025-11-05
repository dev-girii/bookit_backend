#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');

console.log('🔍 Verifying .env configuration...\n');

if (!fs.existsSync(envPath)) {
  console.error('❌ .env file not found!');
  console.error(`📍 Expected location: ${envPath}`);
  console.error('\n💡 Create it by running: npm run setup-env');
  console.error('   Or copy env.example: cp env.example .env');
  process.exit(1);
}

console.log(`✅ .env file found at: ${envPath}\n`);

// Read and parse .env file
const envContent = fs.readFileSync(envPath, 'utf-8');
const envVars = {};

envContent.split('\n').forEach(line => {
  line = line.trim();
  if (line && !line.startsWith('#')) {
    const [key, ...valueParts] = line.split('=');
    if (key && valueParts.length > 0) {
      envVars[key.trim()] = valueParts.join('=').trim();
    }
  }
});

console.log('📋 Found environment variables:');
Object.keys(envVars).forEach(key => {
  const value = envVars[key];
  // Mask passwords
  if (key.includes('PASSWORD') || (key === 'DATABASE_URL' && value.includes('@'))) {
    const masked = value.replace(/(:\/\/[^:]+:)[^@]+(@)/, '$1****$2');
    console.log(`   ${key}=${masked}`);
  } else {
    console.log(`   ${key}=${value}`);
  }
});

console.log('\n🔍 Checking database configuration...\n');

// Check for DATABASE_URL or separate variables
const hasDatabaseUrl = envVars.DATABASE_URL && envVars.DATABASE_URL.trim() !== '';
const hasSeparateVars = envVars.DB_HOST || envVars.DB_USER || envVars.DB_NAME;

if (!hasDatabaseUrl && !hasSeparateVars) {
  console.error('❌ No database configuration found!');
  console.error('\n💡 Add either:');
  console.error('   DATABASE_URL=postgresql://user:pass@host:port/database');
  console.error('   OR');
  console.error('   DB_HOST=localhost');
  console.error('   DB_PORT=5432');
  console.error('   DB_USER=postgres');
  console.error('   DB_PASSWORD=your_password');
  console.error('   DB_NAME=bookit');
  process.exit(1);
}

if (hasDatabaseUrl) {
  console.log('✅ DATABASE_URL found');
  const url = envVars.DATABASE_URL;
  if (!url.startsWith('postgresql://')) {
    console.warn('⚠️  DATABASE_URL should start with "postgresql://"');
  }
} else {
  console.log('✅ Using separate database variables');
  const required = ['DB_HOST', 'DB_PORT', 'DB_USER', 'DB_NAME'];
  const missing = required.filter(key => !envVars[key]);
  
  if (missing.length > 0) {
    console.warn(`⚠️  Missing required variables: ${missing.join(', ')}`);
    console.warn('   Using defaults for missing variables');
  } else {
    console.log('✅ All required database variables present');
  }
}

console.log('\n✅ .env file looks good!');
console.log('\n💡 Next steps:');
console.log('   1. Verify PostgreSQL is running: pg_isready');
console.log('   2. Create database: createdb bookit');
console.log('   3. Test connection: npm run check-db');
console.log('   4. Seed database: npm run seed');

