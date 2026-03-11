const { add, subtract, multiply, divide } = require("./calculator");

let passed = 0;
let failed = 0;

function assert(description, actual, expected) {
  if (actual === expected) {
    console.log(`  PASS: ${description}`);
    passed++;
  } else {
    console.log(`  FAIL: ${description} — expected ${expected}, got ${actual}`);
    failed++;
  }
}

function assertThrows(description, fn) {
  try {
    fn();
    console.log(`  FAIL: ${description} — expected an error to be thrown`);
    failed++;
  } catch {
    console.log(`  PASS: ${description}`);
    passed++;
  }
}

console.log("add:");
assert("2 + 3 = 5", add(2, 3), 5);
assert("0 + 0 = 0", add(0, 0), 0);
assert("-1 + 1 = 0", add(-1, 1), 0);

console.log("subtract:");
assert("10 - 4 = 6", subtract(10, 4), 6);
assert("0 - 5 = -5", subtract(0, 5), -5);
assert("-3 - -2 = -1", subtract(-3, -2), -1);

console.log("multiply:");
assert("3 * 4 = 12", multiply(3, 4), 12);
assert("0 * 100 = 0", multiply(0, 100), 0);
assert("-2 * 5 = -10", multiply(-2, 5), -10);

console.log("divide:");
assert("10 / 2 = 5", divide(10, 2), 5);
assert("9 / 3 = 3", divide(9, 3), 3);
assert("-6 / 2 = -3", divide(-6, 2), -3);
assertThrows("divide by zero throws", () => divide(5, 0));

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
