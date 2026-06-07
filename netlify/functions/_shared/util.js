import { neon } from '@neondatabase/serverless';
import jwt from 'jsonwebtoken';

// One Neon client per function invocation (serverless-friendly).
export const sql = neon(process.env.DATABASE_URL);

export function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, OPTIONS',
    },
    body: JSON.stringify(body),
  };
}

// Handle CORS preflight quickly.
export function preflight(event) {
  if (event.httpMethod === 'OPTIONS') return json(200, {});
  return null;
}

export function signToken(user) {
  return jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '30d' });
}

// Returns the user id from the Bearer token, or null.
export function getUserId(event) {
  const header = event.headers.authorization || event.headers.Authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET).id;
  } catch {
    return null;
  }
}

// Strip the password hash before sending a user to the client.
export function safeUser(row) {
  if (!row) return null;
  const { password_hash, ...rest } = row;
  return rest;
}
