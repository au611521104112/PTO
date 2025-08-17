import 'dotenv/config';
import { getPool } from '../config/db.js';
import bcrypt from 'bcrypt';

async function main() {
  const pool = await getPool();
  // Ensure schema + base seed ran (events/colleges). We focus on Users here.
  const adminPass = await bcrypt.hash('Passw0rd!', 10);
  const teacherPass = await bcrypt.hash('Passw0rd!', 10);
  const studentPass = await bcrypt.hash('Passw0rd!', 10);

  // Create demo users if not exist
  await pool.request().query(`
    IF NOT EXISTS (SELECT 1 FROM Users WHERE email='admin@demo.edu')
    INSERT INTO Users(name,email,passwordHash,role) VALUES ('Admin', 'admin@demo.edu', '${adminPass}', 'admin');

    IF NOT EXISTS (SELECT 1 FROM Users WHERE email='teacher@demo.edu')
    INSERT INTO Users(name,email,passwordHash,role) VALUES ('Teacher', 'teacher@demo.edu', '${teacherPass}', 'teacher');

    IF NOT EXISTS (SELECT 1 FROM Users WHERE email='student@demo.edu')
    INSERT INTO Users(name,email,passwordHash,role) VALUES ('Student', 'student@demo.edu', '${studentPass}', 'student');
  `);

  console.log('Seed complete. Admin: admin@demo.edu / Passw0rd!');
  process.exit(0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
