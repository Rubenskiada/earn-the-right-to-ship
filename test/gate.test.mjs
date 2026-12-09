import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  SESSION_MAX_AGE_MS,
  evaluateResult,
  gateKey,
  normalizeIssueKey,
  signedInAccountId,
  storageToText,
} from '../src/gate.js';

const now = 1_000_000_000;
const fresh = { pageId: '3604482', title: 'Incident', startedAt: now - 60_000 };

test('a pass needs at least 2 of 3', () => {
  assert.equal(evaluateResult({ score: 2, total: 3, session: fresh, issueKey: 'REL-2', now }).passed, true);
  assert.equal(evaluateResult({ score: 3, total: 3, session: fresh, issueKey: 'REL-2', now }).passed, true);
  assert.equal(evaluateResult({ score: 1, total: 3, session: fresh, issueKey: 'REL-2', now }).passed, false);
});

test('no result is saved without a quiz session', () => {
  const r = evaluateResult({ score: 3, total: 3, session: null, issueKey: 'REL-2', now });
  assert.equal(r.ok, false);
});

test('a session older than 30 minutes is refused', () => {
  const old = { ...fresh, startedAt: now - SESSION_MAX_AGE_MS - 1 };
  assert.equal(evaluateResult({ score: 3, total: 3, session: old, issueKey: 'REL-2', now }).ok, false);
});

test('one quiz unlocks only one work item', () => {
  const used = { ...fresh, usedFor: 'REL-2' };
  assert.equal(evaluateResult({ score: 3, total: 3, session: used, issueKey: 'REL-2', now }).ok, true);
  assert.equal(evaluateResult({ score: 3, total: 3, session: used, issueKey: 'REL-3', now }).ok, false);
});

test('a shortened or invalid quiz is refused', () => {
  for (const [score, total] of [[1, 1], [2, 2], [4, 3], [-1, 3], [2.5, 3], ['x', 3]]) {
    assert.equal(evaluateResult({ score, total, session: fresh, issueKey: 'REL-2', now }).ok, false, `${score}/${total}`);
  }
});

test('identity comes only from the runtime, never from typed input', () => {
  assert.equal(signedInAccountId({ accountId: 'someone-else' }, {}), null);
  assert.equal(signedInAccountId({ accountId: 'someone-else' }, { principal: { accountId: 'me' } }), 'me');
  assert.equal(signedInAccountId({ context: { principal: { accountId: 'me' } } }, undefined), 'me');
});

test('keys and text helpers', () => {
  assert.equal(normalizeIssueKey('  rel-2 '), 'REL-2');
  assert.equal(gateKey('REL-2', 'abc'), 'gate:REL-2:abc');
  assert.equal(storageToText('<p>Fuse <b>5 A</b></p>\n<p>tripped</p>'), 'Fuse 5 A tripped');
});
