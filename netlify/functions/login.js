import bcrypt from 'bcryptjs';
import { sql, json, preflight, signToken, safeUser } from './_shared/util.js';

export async function handler(event) {
  const pf = preflight(event); if (pf) return pf;
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });
  try {
    const { email, password } = JSON.parse(event.body || '{}');
    const rows = await sql`SELECT * FROM users WHERE email = ${(email || '').toLowerCase()}`;
    const user = rows[0];
    if (!user) return json(401, { error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return json(401, { error: 'Invalid credentials' });

    return json(200, { token: signToken(user), user: safeUser(user) });
  } catch (e) {
    return json(500, { error: 'Login failed' });
  }
}
