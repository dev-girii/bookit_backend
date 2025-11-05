import { pool } from './connection';
import fs from 'fs';
import path from 'path';

export async function initializeDatabase() {
  try {
    // First, try to create tables directly (more reliable)
    await createTablesDirectly();
    console.log('Database schema initialized successfully');
  } catch (error: any) {
    // If direct creation fails, try reading from schema.sql
    try {
      const schemaPath = path.join(__dirname, 'schema.sql');
      if (fs.existsSync(schemaPath)) {
        console.log('Attempting to use schema.sql file...');
        const schema = fs.readFileSync(schemaPath, 'utf-8');
        
        // Split by semicolon and execute each statement
        const statements = schema.split(';').filter(stmt => stmt.trim().length > 0);
        
        for (const statement of statements) {
          if (statement.trim()) {
            await pool.query(statement);
          }
        }
        
        console.log('Database schema initialized from schema.sql');
      } else {
        throw new Error('Schema file not found and direct creation failed');
      }
    } catch (schemaError: any) {
      console.error('Error initializing database:', error.message || error);
      console.error('Schema file error:', schemaError.message || schemaError);
      throw error; // Throw original error
    }
  }
}

async function createTablesDirectly() {
  // Test connection first
  try {
    await pool.query('SELECT 1');
  } catch (err: any) {
    console.error('❌ Cannot connect to database:', err.message);
    throw new Error(`Database connection failed: ${err.message}`);
  }

  const createExperiencesTable = `
    CREATE TABLE IF NOT EXISTS experiences (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      location VARCHAR(255) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      image_url TEXT,
      duration_hours DECIMAL(4, 1),
      max_group_size INTEGER,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createSlotsTable = `
    CREATE TABLE IF NOT EXISTS slots (
      id SERIAL PRIMARY KEY,
      experience_id INTEGER NOT NULL REFERENCES experiences(id) ON DELETE CASCADE,
      date DATE NOT NULL,
      start_time TIME NOT NULL,
      end_time TIME NOT NULL,
      available_spots INTEGER NOT NULL DEFAULT 1,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(experience_id, date, start_time)
    );
  `;

  const createBookingsTable = `
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      experience_id INTEGER NOT NULL REFERENCES experiences(id) ON DELETE CASCADE,
      slot_id INTEGER NOT NULL REFERENCES slots(id) ON DELETE CASCADE,
      customer_name VARCHAR(255) NOT NULL,
      customer_email VARCHAR(255) NOT NULL,
      customer_phone VARCHAR(50),
      number_of_guests INTEGER NOT NULL DEFAULT 1,
      promo_code VARCHAR(50),
      discount_amount DECIMAL(10, 2) DEFAULT 0,
      total_amount DECIMAL(10, 2) NOT NULL,
      status VARCHAR(50) DEFAULT 'confirmed',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createPromoCodesTable = `
    CREATE TABLE IF NOT EXISTS promo_codes (
      id SERIAL PRIMARY KEY,
      code VARCHAR(50) UNIQUE NOT NULL,
      discount_type VARCHAR(20) NOT NULL,
      discount_value DECIMAL(10, 2) NOT NULL,
      min_purchase DECIMAL(10, 2),
      max_discount DECIMAL(10, 2),
      is_active BOOLEAN DEFAULT TRUE,
      valid_from DATE,
      valid_until DATE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createIndexes = `
    CREATE INDEX IF NOT EXISTS idx_slots_experience_id ON slots(experience_id);
    CREATE INDEX IF NOT EXISTS idx_slots_date ON slots(date);
    CREATE INDEX IF NOT EXISTS idx_bookings_slot_id ON bookings(slot_id);
    CREATE INDEX IF NOT EXISTS idx_bookings_experience_id ON bookings(experience_id);
    CREATE INDEX IF NOT EXISTS idx_promo_codes_code ON promo_codes(code);
  `;

  try {
    await pool.query(createExperiencesTable);
    await pool.query(createSlotsTable);
    await pool.query(createBookingsTable);
    await pool.query(createPromoCodesTable);
    await pool.query(createIndexes);
    console.log('Database tables created successfully');
  } catch (err: any) {
    console.error('Error creating tables:', err.message);
    throw err;
  }
}

