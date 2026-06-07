import { sql, json, preflight, getUserId, safeUser } from './_shared/util.js';

export async function handler(event) {
  const pf = preflight(event); if (pf) return pf;
  const uid = getUserId(event);
  if (!uid) return json(401, { error: 'Not authenticated' });
  try {
    const meRows = await sql`SELECT * FROM users WHERE id = ${uid}`;
    const me = meRows[0];

    // candidates: same exam, not me, not already linked
    const rows = await sql`
      SELECT u.* FROM users u
      WHERE u.id <> ${uid}
        AND u.profile_complete = TRUE
        AND (${me.exam} = '' OR u.exam = ${me.exam})
        AND u.id NOT IN (
          SELECT recipient FROM connections WHERE requester = ${uid}
          UNION
          SELECT requester FROM connections WHERE recipient = ${uid}
        )
      LIMIT 50`;

    const matches = rows.map((u) => {
      let score = 60;
      if (u.country && u.country === me.country) score += 25;
      if (u.timezone && u.timezone === me.timezone) score += 15;
      return { user: safeUser(u), matchPercent: Math.min(score, 99) };
    }).sort((a, b) => b.matchPercent - a.matchPercent);

    return json(200, { matches });
  } catch (e) {
    return json(500, { error: 'Could not fetch matches' });
  }
}
