#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
const operations = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => {
    if (right === 0) {
      throw new Error("Cannot divide by zero.");
    }

    return left / right;
  },
};

const operationAliases = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
  "−": "-",
  "×": "*",
  "÷": "/",
};

function calculate(operation, left, right) {
  const normalizedOperation = operationAliases[operation] ?? operation;
  if (!Object.hasOwn(operations, normalizedOperation)) {
    throw new Error(`Unknown operation "${operation}". Use add, subtract, multiply, or divide.`);
  }

  const calculateOperation = operations[normalizedOperation];
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Both operands must be valid numbers.");
  }

  return calculateOperation(left, right);
}

function main(args) {
  if (args.length !== 3) {
    throw new Error("Usage: node src/calculator.js <add|subtract|multiply|divide> <number> <number>");
  }

  const [operation, leftInput, rightInput] = args;
  const result = calculate(operation, Number(leftInput), Number(rightInput));
  console.log(result);
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { calculate };
