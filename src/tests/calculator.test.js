const assert = require("node:assert/strict");
const { describe, it } = require("node:test");
const { calculate } = require("../calculator");

describe("calculate", () => {
  describe("basic arithmetic examples", () => {
    it("adds 2 and 3", () => {
      assert.equal(calculate("add", 2, 3), 5);
      assert.equal(calculate("+", 2, 3), 5);
    });

    it("subtracts 4 from 10", () => {
      assert.equal(calculate("subtract", 10, 4), 6);
      assert.equal(calculate("-", 10, 4), 6);
      assert.equal(calculate("−", 10, 4), 6);
    });

    it("multiplies 45 by 2", () => {
      assert.equal(calculate("multiply", 45, 2), 90);
      assert.equal(calculate("*", 45, 2), 90);
      assert.equal(calculate("×", 45, 2), 90);
    });

    it("divides 20 by 5", () => {
      assert.equal(calculate("divide", 20, 5), 4);
      assert.equal(calculate("/", 20, 5), 4);
      assert.equal(calculate("÷", 20, 5), 4);
    });
  });

  describe("edge cases", () => {
    it("handles negative and decimal operands", () => {
      assert.equal(calculate("add", -2.5, 1), -1.5);
      assert.equal(calculate("multiply", -3, 2), -6);
      assert.equal(calculate("divide", 7.5, 2.5), 3);
    });

    it("allows division when the dividend is zero", () => {
      assert.equal(calculate("divide", 0, 5), 0);
    });

    it("rejects division by zero", () => {
      assert.throws(() => calculate("divide", 20, 0), /Cannot divide by zero/);
      assert.throws(() => calculate("/", 20, 0), /Cannot divide by zero/);
    });

    it("rejects unknown operations", () => {
      assert.throws(() => calculate("power", 2, 3), /Unknown operation/);
      assert.throws(() => calculate("toString", 2, 3), /Unknown operation/);
    });

    it("rejects non-finite operands", () => {
      assert.throws(() => calculate("add", Number.NaN, 1), /valid numbers/);
      assert.throws(() => calculate("add", Number.POSITIVE_INFINITY, 1), /valid numbers/);
    });
  });
});
