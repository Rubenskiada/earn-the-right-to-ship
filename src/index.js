import Resolver from '@forge/resolver';
import { kvs } from '@forge/kvs';

const resolver = new Resolver();

// Key for one user's record on one change request
const recordKey = (issueKey, accountId) => `gate:${issueKey}:${accountId}`;

resolver.define('getStatus', async ({ payload }) => {
  const record = (await kvs.get(recordKey(payload.issueKey, payload.accountId))) || {
    passed: false,
    confidence: null,
    score: null,
    total: null,
  };
  return record;
});

resolver.define('setConfidence', async ({ payload }) => {
  const key = recordKey(payload.issueKey, payload.accountId);
  const record = (await kvs.get(key)) || { passed: false, confidence: null, score: null, total: null };
  record.confidence = payload.confidence;
  await kvs.set(key, record);
  return record;
});

export const handler = resolver.getDefinitions();
