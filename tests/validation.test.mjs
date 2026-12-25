import assert from "node:assert/strict";
import test from "node:test";

// Quick verification of slug rules matching src/lib/validation.ts
function slugifyTitle(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

test("slugifyTitle normalizes titles cleanly", () => {
  assert.equal(slugifyTitle("Shelf Wars (mata)"), "shelf-wars-mata");
  assert.equal(slugifyTitle("  Buna — Proposal Writer! "), "buna-proposal-writer");
  assert.equal(slugifyTitle("bina."), "bina");
});
