import Resolver from '@forge/resolver';
import { kvs } from '@forge/kvs';
import { gateKey, normalizeIssueKey } from './gate';

const resolver = new Resolver();

const emptyRecord = () => ({ passed: false, confidence: null, score: null, total: null });

// The gadget only ever reads and writes the signed-in user's own record.
// The account ID comes from the resolver context, never from the browser.
const ownKey = (payload, context) => {
  const issueKey = normalizeIssueKey(payload?.issueKey);
  const accountId = context?.accountId;
  return issueKey && accountId ? gateKey(issueKey, accountId) : null;
};

resolver.define('getStatus', async ({ payload, context }) => {
  const key = ownKey(payload, context);
  if (!key) return emptyRecord();
  return (await kvs.get(key)) || emptyRecord();
});

resolver.define('setConfidence', async ({ payload, context }) => {
  const key = ownKey(payload, context);
  const value = Number(payload?.confidence);
  if (!key || !Number.isFinite(value) || value < 0 || value > 100) {
    throw new Error('Enter a work item key and a confidence from 0 to 100.');
  }
  const record = (await kvs.get(key)) || emptyRecord();
  record.confidence = value;
  await kvs.set(key, record);
  return record;
});

export const handler = resolver.getDefinitions();
