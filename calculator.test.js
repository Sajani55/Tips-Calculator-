const test = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("../js/calculator");

test("Bill 1: $50.00, 15%, 2 people", () => {
  assert.deepEqual(calculate(50, 15, 2, false), { tip: 7.5, total: 57.5, perPerson: 28.75 });
});

test("Bill 2: $82.40, 20%, 4 people", () => {
  assert.deepEqual(calculate(82.4, 20, 4, false), { tip: 16.48, total: 98.88, perPerson: 24.72 });
});

test("Bill 3: $45.00, 18%, 3 people, round up", () => {
  assert.deepEqual(calculate(45, 18, 3, true), { tip: 8.1, total: 54, perPerson: 18 });
});

test("0% tip leaves the bill unchanged", () => {
  assert.deepEqual(calculate(20, 0, 1, false), { tip: 0, total: 20, perPerson: 20 });
});

test("$0 bill gives all zeros", () => {
  assert.deepEqual(calculate(0, 15, 2, false), { tip: 0, total: 0, perPerson: 0 });
});

test("rejects negative bill", () => {
  assert.throws(() => calculate(-5, 15, 1, false));
});

test("rejects negative tip", () => {
  assert.throws(() => calculate(50, -1, 1, false));
});

test("rejects 0 people", () => {
  assert.throws(() => calculate(50, 15, 0, false));
});

test("rejects fractional people", () => {
  assert.throws(() => calculate(50, 15, 2.5, false));
});
