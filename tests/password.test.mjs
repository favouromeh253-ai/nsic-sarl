import test from "node:test";
import assert from "node:assert/strict";

import {
  hashPassword,
  passwordPolicyError,
  verifyAgainstPlaceholder,
  verifyPassword,
} from "../src/lib/auth/password.ts";

test("password: a hash verifies the original password", async () => {
  const hash = await hashPassword("correct horse battery staple");
  assert.equal(await verifyPassword("correct horse battery staple", hash), true);
});

test("password: a wrong password is rejected", async () => {
  const hash = await hashPassword("correct horse battery staple");
  assert.equal(await verifyPassword("correct horse battery stapler", hash), false);
});

test("password: the stored hash never contains the password", async () => {
  const hash = await hashPassword("plain-text-secret");
  assert.ok(!hash.includes("plain-text-secret"));
  assert.ok(hash.startsWith("scrypt$"));
});

test("password: two hashes of the same password differ (random salt)", async () => {
  const a = await hashPassword("same-password");
  const b = await hashPassword("same-password");
  assert.notEqual(a, b);
});

test("password: malformed hashes are rejected, not thrown", async () => {
  assert.equal(await verifyPassword("x", ""), false);
  assert.equal(await verifyPassword("x", "not-a-hash"), false);
  assert.equal(await verifyPassword("x", "scrypt$1$2$3$4$5"), false);
  assert.equal(await verifyPassword("x", "bcrypt$16384$8$1$abc$def"), false);
});

test("password: the placeholder check always fails", async () => {
  assert.equal(await verifyAgainstPlaceholder("anything-at-all"), false);
});

test("password: policy rejects short passwords", () => {
  assert.notEqual(passwordPolicyError("short"), null);
  assert.equal(passwordPolicyError("a-long-enough-password"), null);
});
