import { sql, json, preflight, getUserId } from './_shared/util.js';

// GET    /api/connections          -> { connected, pending, requests }
// POST   /api/connections          { recipientId }   -> send request
// PATCH  /api/connections?id=NN     { action }        -> accept/decline
export async function handler(event) {
  const pf = preflight(event); if (pf) return pf;
  const uid = getUserId(event);
  if (!uid) return json(401, { error: 'Not authenticated' });

  try {
    if (event.httpMethod === 'GET') {
      const all = await sql`
        SELECT c.*, ru.name AS requester_name, ru.exam AS requester_exam,
               cu.name AS recipient_name, cu.exam AS recipient_exam
        FROM connections c
        JOIN users ru ON ru.id = c.requester
        JOIN users cu ON cu.id = c.recipient
        WHERE c.requester = ${uid} OR c.recipient = ${uid}`;

      const connected = all.filter((c) => c.status === 'accepted');
      const pending   = all.filter((c) => c.status === 'pending' && c.requester === uid);
      const requests  = all.filter((c) => c.status === 'pending' && c.recipient === uid);
      return json(200, { connected, pending, requests });
    }

    if (event.httpMethod === 'POST') {
      const { recipientId } = JSON.parse(event.body || '{}');
      if (!recipientId) return json(400, { error: 'recipientId required' });
      if (Number(recipientId) === uid) return json(400, { error: 'Cannot connect with yourself' });
      try {
        const rows = await sql`
          INSERT INTO connections (requester, recipient, status)
          VALUES (${uid}, ${recipientId}, 'pending')
          RETURNING *`;
        return json(201, { connection: rows[0] });
      } catch (e) {
        return json(409, { error: 'Request already exists' });
      }
    }

    if (event.httpMethod === 'PATCH') {
      const id = event.queryStringParameters?.id;
      const { action } = JSON.parse(event.body || '{}');
      const status = action === 'accept' ? 'accepted' : 'declined';
      const rows = await sql`
        UPDATE connections SET status = ${status}
        WHERE id = ${id} AND recipient = ${uid}
        RETURNING *`;
      if (!rows.length) return json(403, { error: 'Not your request to answer' });
      return json(200, { connection: rows[0] });
    }

    return json(405, { error: 'Method not allowed' });
  } catch (e) {
    return json(500, { error: 'Connection action failed' });
  }
}
