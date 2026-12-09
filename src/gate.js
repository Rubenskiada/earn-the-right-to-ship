// Pure rules for the gate, kept free of Forge imports so they can be unit tested.

export const QUESTIONS = 3;
export const PASS_RATIO = 2 / 3;
export const SESSION_MAX_AGE_MS = 30 * 60 * 1000; // a quiz must be recorded within 30 minutes

export const gateKey = (issueKey, accountId) => `gate:${issueKey}:${accountId}`;
export const sessionKey = (accountId) => `quiz-session:${accountId}`;

export const normalizeIssueKey = (value) => String(value ?? '').trim().toUpperCase();

// The signed-in user, from the Forge runtime only. Never from anything typed in chat.
export function signedInAccountId(payload, context) {
  return context?.principal?.accountId || payload?.context?.principal?.accountId || null;
}

// Decide whether a reported quiz result may be saved, and whether it is a pass.
// session is what generate-quiz saved for this user: { pageId, title, startedAt, usedFor? }.
// Returns { ok: true, passed } or { ok: false, error }.
export function evaluateResult({ score, total, session, issueKey, now = Date.now() }) {
  if (!session || typeof session.startedAt !== 'number') {
    return { ok: false, error: 'No quiz was started for you. Ask me to quiz you on an incident page first.' };
  }
  if (session.usedFor && session.usedFor !== issueKey) {
    return { ok: false, error: `That quiz was already used for ${session.usedFor}. Take a new quiz for this work item.` };
  }
  if (now - session.startedAt > SESSION_MAX_AGE_MS) {
    return { ok: false, error: 'Your quiz session expired after 30 minutes. Ask me to quiz you again.' };
  }
  const s = Number(score);
  const t = Number(total);
  if (!Number.isInteger(s) || !Number.isInteger(t) || t < QUESTIONS || s < 0 || s > t) {
    return { ok: false, error: `The result must be a whole score out of at least ${QUESTIONS} questions.` };
  }
  return { ok: true, passed: s / t >= PASS_RATIO, score: s, total: t };
}

// Plain text from Confluence storage format, for the agent to write questions from.
export function storageToText(html) {
  return String(html ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
