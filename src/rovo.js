import api, { route } from '@forge/api';
import { kvs } from '@forge/kvs';
import { evaluateResult, gateKey, normalizeIssueKey, sessionKey, signedInAccountId, storageToText } from './gate';

// Action: read the text of a Confluence incident report so the agent can write a quiz from it.
// It also opens a short quiz session for the signed-in user, which record-result requires.
export async function getConfluencePage(payload, context) {
  const pageId = String(payload?.pageId ?? '').trim();
  if (!/^\d+$/.test(pageId)) {
    return { error: 'The page ID must be a number, for example 3604482.' };
  }
  const response = await api
    .asApp()
    .requestConfluence(route`/wiki/api/v2/pages/${pageId}?body-format=storage`, {
      headers: { Accept: 'application/json' },
    });
  if (!response.ok) {
    return { error: `Could not read page ${pageId} (status ${response.status}).` };
  }
  const data = await response.json();

  const accountId = signedInAccountId(payload, context);
  if (accountId) {
    await kvs.set(sessionKey(accountId), { pageId, title: data.title, startedAt: Date.now() });
  }

  return { title: data.title, text: storageToText(data.body?.storage?.value).slice(0, 6000) };
}

// Action: save the quiz result for the signed-in user. Passing means at least 2 of 3 correct.
export async function recordResult(payload, context) {
  const issueKey = normalizeIssueKey(payload?.issueKey);
  // Identity comes only from the Forge runtime, so nobody can record a pass for someone else.
  const accountId = signedInAccountId(payload, context);
  if (!issueKey || !accountId) {
    return { error: 'Missing work item key or signed-in user, so the result was not saved.' };
  }

  // A result can only be saved after this user had an incident page read for a quiz, recently.
  const session = await kvs.get(sessionKey(accountId));
  const verdict = evaluateResult({ score: payload?.score, total: payload?.total, session, issueKey });
  if (!verdict.ok) {
    return { error: verdict.error };
  }

  const key = gateKey(issueKey, accountId);
  const record = (await kvs.get(key)) || { passed: false, confidence: null, score: null, total: null };
  record.score = verdict.score;
  record.total = verdict.total;
  record.passed = verdict.passed;
  record.pageId = session.pageId;
  record.pageTitle = session.title;
  record.recordedAt = new Date().toISOString();
  await kvs.set(key, record);
  // One quiz unlocks one work item: tie the session to it, so it can't be reused for others.
  await kvs.set(sessionKey(accountId), { ...session, usedFor: issueKey });

  return { issueKey, passed: record.passed, score: record.score, total: record.total, incident: session.title };
}
