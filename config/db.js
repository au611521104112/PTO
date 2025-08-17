import sql from 'mssql';
import dotenv from 'dotenv';
dotenv.config();

const config = {
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_DATABASE || 'intercollege',
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || 'YourStrong!Passw0rd',
  options: {
    trustServerCertificate: true,
    encrypt: (process.env.DB_ENCRYPT || 'false') === 'true'
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

let pool;
export async function getPool () {
  if (pool) return pool;
  pool = await sql.connect(config);
  return pool;
}

export { sql };
