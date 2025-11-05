import { pool } from '../db/connection';

async function migrateDurationHours() {
  try {
    console.log('🔄 Migrating duration_hours column to DECIMAL...');
    
    // Check if column exists and is INTEGER
    const checkColumn = await pool.query(`
      SELECT data_type 
      FROM information_schema.columns 
      WHERE table_name = 'experiences' 
      AND column_name = 'duration_hours'
    `);
    
    if (checkColumn.rows.length > 0 && checkColumn.rows[0].data_type === 'integer') {
      console.log('📝 Converting duration_hours from INTEGER to DECIMAL(4,1)...');
      
      // For PostgreSQL, we need to alter the column type
      await pool.query(`
        ALTER TABLE experiences 
        ALTER COLUMN duration_hours TYPE DECIMAL(4, 1)
        USING duration_hours::DECIMAL(4, 1)
      `);
      
      console.log('✅ Migration completed successfully!');
    } else {
      console.log('✅ Column already has correct type or table does not exist');
    }
    
    await pool.end();
    process.exit(0);
  } catch (error: any) {
    console.error('❌ Migration failed:', error.message);
    await pool.end();
    process.exit(1);
  }
}

migrateDurationHours();

