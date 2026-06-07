import { sql, json, preflight, getUserId, safeUser } from './_shared/util.js';

export async function handler(event) {
  const pf = preflight(event); if (pf) return pf;
  const uid = getUserId(event);
  if (!uid) return json(401, { error: 'Not authenticated' });
  if (event.httpMethod !== 'PUT') return json(405, { error: 'Method not allowed' });
  try {
    const { exam, country, attempt, timezone, questionBank, studyTime } = JSON.parse(event.body || '{}');
    const rows = await sql`
      UPDATE users SET
        exam = COALESCE(${exam}, exam),
        country = COALESCE(${country}, country),
        attempt = COALESCE(${attempt}, attempt),
        timezone = COALESCE(${timezone}, timezone),
        question_bank = COALESCE(${questionBank}, question_bank),
        study_time = COALESCE(${studyTime}, study_time),
        profile_complete = TRUE
      WHERE id = ${uid}
      RETURNING *`;
    return json(200, { user: safeUser(rows[0]) });
  } catch (e) {
    return json(500, { error: 'Could not update profile' });
  }
}
