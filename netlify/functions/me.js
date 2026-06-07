import { sql, json, preflight, getUserId, safeUser } from './_shared/util.js';

export async function handler(event) {
  const pf = preflight(event); if (pf) return pf;
  const uid = getUserId(event);
  if (!uid) return json(401, { error: 'Not authenticated' });
  const rows = await sql`SELECT * FROM users WHERE id = ${uid}`;
  if (!rows.length) return json(401, { error: 'User not found' });
  return json(200, { user: safeUser(rows[0]) });
}
