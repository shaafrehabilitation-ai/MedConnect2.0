import bcrypt from 'bcryptjs';
import { sql, json, preflight, signToken, safeUser } from './_shared/util.js';

export async function handler(event) {
  const pf = preflight(event); if (pf) return pf;
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });
  try {
    const { name, email, password } = JSON.parse(event.body || '{}');
    if (!name || !email || !password) return json(400, { error: 'name, email and password are required' });

    const existing = await sql`SELECT id FROM users WHERE email = ${email.toLowerCase()}`;
    if (existing.length) return json(409, { error: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);
    const rows = await sql`
      INSERT INTO users (name, email, password_hash)
      VALUES (${name}, ${email.toLowerCase()}, ${hash})
      RETURNING *`;
    const user = rows[0];
    return json(201, { token: signToken(user), user: safeUser(user) });
  } catch (e) {
    return json(500, { error: 'Registration failed' });
  }
}
