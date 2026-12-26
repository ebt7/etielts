import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeSha256,
  verifyAdminPassword,
  ADMIN_PASSWORD_HASH,
} from './adminAuth';

test('computeSha256 computes correct hash for admin password', async () => {
  const hash = await computeSha256('estiak1538');
  assert.equal(hash, ADMIN_PASSWORD_HASH);
  assert.equal(
    hash,
    '05803c6c546988e6f226a1acc81c3d5ea0b3e2cc2d6f5bda92bd010de4af77b4'
  );
});

test('verifyAdminPassword accepts exact password and rejects invalid passwords', async () => {
  const valid = await verifyAdminPassword('estiak1538');
  assert.equal(valid, true);

  const oldPassword = await verifyAdminPassword('estiak212135');
  assert.equal(oldPassword, false);

  const wrong1 = await verifyAdminPassword('wrongpassword');
  assert.equal(wrong1, false);

  const wrong2 = await verifyAdminPassword('estiak');
  assert.equal(wrong2, false);

  const wrong3 = await verifyAdminPassword('');
  assert.equal(wrong3, false);
});
