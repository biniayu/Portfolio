import assert from "node:assert/strict";
import test from "node:test";

// Inline mirror check of Ge'ez conversion cases
const ONES = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
const TENS = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፸", "፹", "፺"];

function twoDigitsToGeez(n) {
  return `${TENS[Math.floor(n / 10)] ?? ""}${ONES[n % 10] ?? ""}`;
}

function toGeezNumber(value) {
  if (!Number.isInteger(value) || value <= 0) return String(value);
  const groups = [];
  let remaining = value;
  while (remaining > 0) {
    groups.push(remaining % 100);
    remaining = Math.floor(remaining / 100);
  }
  let result = "";
  for (let i = groups.length - 1; i >= 0; i--) {
    const group = groups[i];
    if (group === 0) {
      if (i > 0 && i % 2 === 0 && result.length > 0) result += "፼";
      continue;
    }
    const omitLeadingOne = group === 1 && i > 0;
    const prefix = omitLeadingOne ? "" : twoDigitsToGeez(group);
    if (i === 0) result += prefix;
    else if (i % 2 === 1) result += `${prefix}፻`;
    else result += `${prefix}፼`;
  }
  return result;
}

test("toGeezNumber converts chapter and year numerals accurately", () => {
  assert.equal(toGeezNumber(1), "፩");
  assert.equal(toGeezNumber(2), "፪");
  assert.equal(toGeezNumber(3), "፫");
  assert.equal(toGeezNumber(4), "፬");
  assert.equal(toGeezNumber(10), "፲");
  assert.equal(toGeezNumber(12), "፲፪");
  assert.equal(toGeezNumber(100), "፻");
  assert.equal(toGeezNumber(2018), "፳፻፲፰");
  assert.equal(toGeezNumber(2019), "፳፻፲፱");
});
