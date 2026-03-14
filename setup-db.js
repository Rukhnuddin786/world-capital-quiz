import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

async function setupDatabase() {
  try {
    await db.connect();
    console.log('✅ Connected to database');
    
    // Create table
    await db.query(`
      CREATE TABLE IF NOT EXISTS capitals (
        id SERIAL PRIMARY KEY,
        country VARCHAR(100) NOT NULL,
        capital VARCHAR(100) NOT NULL
      )
    `);
    console.log('✅ Table created');
    
    // Insert data
    const insertQuery = `
      INSERT INTO capitals (country, capital) VALUES
        ('France', 'Paris'),
        ('United Kingdom', 'London'),
        ('United States of America', 'Washington DC'),
        ('Germany', 'Berlin'),
        ('Italy', 'Rome'),
        ('Spain', 'Madrid'),
        ('Japan', 'Tokyo'),
        ('China', 'Beijing'),
        ('India', 'New Delhi'),
        ('Brazil', 'Brasilia')
      ON CONFLICT DO NOTHING
    `;
    await db.query(insertQuery);
    console.log('✅ Data inserted');
    
    // Check data
    const result = await db.query('SELECT COUNT(*) FROM capitals');
    console.log(`✅ Database setup complete. ${result.rows[0].count} records in capitals table`);
    
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    await db.end();
  }
}

setupDatabase();
