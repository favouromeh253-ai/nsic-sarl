import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { slugify as slugifyLib } from "../src/lib/slug.ts";
import { hashPassword, MIN_PASSWORD_LENGTH } from "../src/lib/auth/password.ts";

// slugify
describe("lib/slug.ts", () => {
  test("basic latin", () => {
    assert.strictEqual(slugifyLib("Acide Citrique"), "acide-citrique");
  });
  test("diacritics stripped", () => {
    assert.strictEqual(slugifyLib("Éléments"), "elements");
  });
  test("punctuation to dashes, no leading/trailing", () => {
    assert.strictEqual(slugifyLib("  Foo...Bar! "), "foo-bar");
  });
});

// auth/password
describe("lib/auth/password.ts", () => {
  test("hashPassword produces scrypt format with all params", async () => {
    const hash = await hashPassword("ValidPassphrase12");
    assert.match(hash, /^scrypt\$\d+\$\d+\$\d+\$[A-Za-z0-9_-]+\$[A-Za-z0-9_-]+$/);
  });
  test("MIN_PASSWORD_LENGTH is 12", () => {
    assert.strictEqual(MIN_PASSWORD_LENGTH, 12);
  });
});
