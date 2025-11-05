import { Pool } from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

// Load environment variables - try multiple paths
const envPaths = [
  path.resolve(process.cwd(), '.env'),
  path.resolve(__dirname, '../../.env'),
  path.resolve(process.cwd(), 'backend/.env'),
];

for (const envPath of envPaths) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
    break;
  }
}

// Fallback to default dotenv behavior
if (!process.env.DATABASE_URL) {
  dotenv.config();
}

// Get DATABASE_URL with validation - supports both single DATABASE_URL and separate variables
const getDatabaseUrl = (): string => {
  // Option 1: Use DATABASE_URL if provided
  const dbUrl = process.env.DATABASE_URL;
  if (dbUrl && typeof dbUrl === 'string' && dbUrl.trim() !== '') {
    return dbUrl.trim();
  }
  
  // Option 2: Construct from separate variables
  const dbHost = String(process.env.DB_HOST || 'localhost').trim();
  const dbPort = String(process.env.DB_PORT || '5432').trim();
  const dbUser = String(process.env.DB_USER || 'postgres').trim();
  const dbPassword = String(process.env.DB_PASSWORD || '').trim();
  const dbName = String(process.env.DB_NAME || 'bookit').trim();
  
  // Validate components
  if (!dbHost || !dbPort || !dbUser || !dbName) {
    throw new Error('Invalid database configuration: DB_HOST, DB_PORT, DB_USER, and DB_NAME are required');
  }
  
  // Construct connection string
  let connectionString: string;
  if (dbPassword && dbPassword !== '') {
    // Escape password if it contains special characters
    const escapedPassword = encodeURIComponent(dbPassword);
    connectionString = `postgresql://${encodeURIComponent(dbUser)}:${escapedPassword}@${dbHost}:${dbPort}/${encodeURIComponent(dbName)}`;
  } else {
    connectionString = `postgresql://${encodeURIComponent(dbUser)}@${dbHost}:${dbPort}/${encodeURIComponent(dbName)}`;
  }
  
  // Warn if using defaults
  if (!process.env.DB_HOST && !process.env.DB_USER && !process.env.DB_NAME && !process.env.DATABASE_URL) {
    console.warn('⚠️  DATABASE_URL not set. Using defaults from separate variables.');
    console.warn('💡 Create a .env file in the backend directory with either:');
    console.warn('   Option 1: DATABASE_URL=postgresql://username:password@host:port/database');
    console.warn('   Option 2: Separate variables (DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME)');
    console.warn(`   Current connection: ${connectionString.replace(/(:\/\/[^:]+:)[^@]+(@)/, '$1****$2')}\n`);
  }
  
  return connectionString;
};

const connectionString = getDatabaseUrl();

// Validate connection string before creating pool
if (!connectionString || typeof connectionString !== 'string' || connectionString.trim() === '') {
  console.error('❌ Invalid database connection string!');
  console.error('💡 Please set DATABASE_URL or DB_* variables in your .env file');
  console.error('   Example: DATABASE_URL=postgresql://user:pass@localhost:5432/bookit');
  console.error('   Or: DB_HOST=localhost DB_PORT=5432 DB_USER=postgres DB_PASSWORD=pass DB_NAME=bookit');
  process.exit(1);
}

// Log connection string (masked) for debugging (only in non-production)
if (process.env.NODE_ENV !== 'production') {
  const maskedConnection = connectionString.replace(/(:\/\/[^:]+:)[^@]+(@)/, '$1****$2');
  console.log(`🔗 Database connection: ${maskedConnection}`);
}

// Create pool with explicit connection config to avoid parsing issues
export const pool = new Pool({
  connectionString: connectionString,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  // Add connection timeout
  connectionTimeoutMillis: 5000,
});

// Test connection
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err.message);
  if (err.message.includes('password authentication')) {
    console.error('💡 Check your DATABASE_URL in .env file');
    console.error('   Format: postgresql://username:password@host:port/database');
  }
  process.exit(-1);
});

