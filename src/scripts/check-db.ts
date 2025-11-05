import { pool } from '../db/connection';

async function checkDatabase() {
  try {
    console.log('🔍 Checking database connection...\n');
    
    // Test connection
    const result = await pool.query('SELECT version()');
    console.log('✅ Database connection successful!');
    console.log(`📊 PostgreSQL Version: ${result.rows[0].version.split(' ')[0]} ${result.rows[0].version.split(' ')[1]}\n`);
    
    // Check if database exists (we're already connected, so it exists)
    const dbName = process.env.DB_NAME || process.env.DATABASE_URL?.split('/').pop() || 'bookit';
    console.log(`✅ Database "${dbName}" exists and is accessible\n`);
    
    // Check tables
    const tablesResult = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    if (tablesResult.rows.length > 0) {
      console.log('📋 Existing tables:');
      tablesResult.rows.forEach(row => {
        console.log(`   - ${row.table_name}`);
      });
    } else {
      console.log('⚠️  No tables found. Run "npm run seed" to create tables.');
    }
    
    // Check data counts
    try {
      const experiencesCount = await pool.query('SELECT COUNT(*) FROM experiences');
      const slotsCount = await pool.query('SELECT COUNT(*) FROM slots');
      const bookingsCount = await pool.query('SELECT COUNT(*) FROM bookings');
      const promoCodesCount = await pool.query('SELECT COUNT(*) FROM promo_codes');
      
      console.log('\n📊 Data counts:');
      console.log(`   Experiences: ${experiencesCount.rows[0].count}`);
      console.log(`   Slots: ${slotsCount.rows[0].count}`);
      console.log(`   Bookings: ${bookingsCount.rows[0].count}`);
      console.log(`   Promo Codes: ${promoCodesCount.rows[0].count}`);
    } catch (err: any) {
      if (err.message.includes('does not exist')) {
        console.log('\n⚠️  Tables not created yet. Run "npm run seed" to initialize database.');
      }
    }
    
    await pool.end();
    process.exit(0);
  } catch (error: any) {
    console.error('❌ Database check failed:', error.message);
    
    if (error.message.includes('does not exist')) {
      console.error('\n💡 Database does not exist. Create it with:');
      console.error('   createdb bookit');
      console.error('   OR');
      console.error('   psql -U postgres -c "CREATE DATABASE bookit;"');
    } else if (error.message.includes('password authentication')) {
      console.error('\n💡 Authentication failed. Check your DB_USER and DB_PASSWORD in .env file');
    } else if (error.message.includes('ECONNREFUSED')) {
      console.error('\n💡 Connection refused. Make sure PostgreSQL is running:');
      console.error('   Windows: net start postgresql-x64-XX');
      console.error('   macOS: brew services start postgresql');
      console.error('   Linux: sudo systemctl start postgresql');
    }
    
    await pool.end();
    process.exit(1);
  }
}

checkDatabase();

