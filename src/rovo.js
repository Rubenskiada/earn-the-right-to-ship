import api, { route } from '@forge/api';
import { kvs } from '@forge/kvs';

// Action: read the text of a Confluence incident report so the agent can write a quiz from it
export async function getConfluencePage(payload) {
  const response = await api
    .asApp()
    .requestConfluence(route`/wiki/api/v2/pages/${payload.pageId}?body-format=storage`, {
      headers: { Accept: 'application/json' },
    });
  if (!response.ok) {
    return { error: `Could not read page ${payload.pageId} (status ${response.status}).` };
  }
  const data = await response.json();
  const text = (data.body?.storage?.value || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { title: data.title, text: text.slice(0, 6000) };
}

// Action: save the quiz result. Passing means at least 2 of 3 correct.
export async function recordResult(payload, context) {
  const issueKey = String(payload.issueKey || '').trim().toUpperCase();
  // Use the signed-in user, so the score belongs to the person who took the quiz.
  // The typed value is only a fallback in case the runtime does not provide it.
  const accountId = context?.principal?.accountId || payload.context?.principal?.accountId || payload.accountId;
  if (!issueKey || !accountId) {
    return { error: 'Missing work item key or user, so the result was not saved.' };
  }
  const key = `gate:${issueKey}:${accountId}`;
  const record = (await kvs.get(key)) || { passed: false, confidence: null, score: null, total: null };
  record.score = payload.score;
  record.total = payload.total;
  record.passed = payload.total > 0 && payload.score / payload.total >= 2 / 3;
  await kvs.set(key, record);
  return { issueKey, passed: record.passed, score: record.score, total: record.total };
}
