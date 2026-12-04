import { NextResponse } from 'next/server';
import { getDbPool } from '@/lib/db';

export async function GET() {
  const pool = getDbPool();
  let dbConnected = false;

  if (pool) {
    try {
      const res = await pool.query('SELECT NOW()');
      dbConnected = res.rowCount !== null && res.rowCount > 0;
    } catch (e) {
      dbConnected = false;
    }
  }

  return NextResponse.json({
    status: 'ONLINE',
    service: 'Always Audit Ready API',
    version: '2.4.0',
    postgres: {
      configured: Boolean(process.env.DATABASE_URL),
      connected: dbConnected,
      mode: process.env.DATABASE_URL ? 'POSTGRESQL_LIVE' : 'IN_MEMORY_STATE_STORE',
    },
    timestamp: new Date().toISOString(),
  });
}
