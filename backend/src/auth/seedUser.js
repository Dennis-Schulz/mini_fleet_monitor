import bcrypt from 'bcrypt';
import pool from '../db.js'; 
import dotenv from 'dotenv';
dotenv.config();
async function seed() {
  const email = 'admin@test.com';
  const password = 'admin123';
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await pool.query(
      `INSERT INTO users (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING`,
      [email, hashedPassword]
    );

    console.log(`User with email: ${email} created`);
  } catch (err) {
    console.error('Error seeding user:', err);
  } finally {
    await pool.end(); 
  }
}

seed();
