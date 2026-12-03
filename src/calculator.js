#!/usr/bin/env node

function modulo(a, b) {
  if (b === 0) {
    throw new Error("Cannot modulo by zero.");
  }

  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error("Cannot calculate the square root of a negative number.");
  }

  return Math.sqrt(n);
}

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
  "%": modulo,
  "**": power,
};

const unaryOperations = {
  sqrt: squareRoot,
};

const operationAliases = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
  modulo: "%",
  power: "**",
  squareRoot: "sqrt",
  "−": "-",
  "×": "*",
  "÷": "/",
};

function calculate(operation, left, right) {
  const normalizedOperation = operationAliases[operation] ?? operation;
  if (Object.hasOwn(unaryOperations, normalizedOperation)) {
    if (!Number.isFinite(left)) {
      throw new Error("The operand must be a valid number.");
    }

    return unaryOperations[normalizedOperation](left);
  }

  if (!Object.hasOwn(operations, normalizedOperation)) {
    throw new Error('Unknown operation. Use add, subtract, multiply, divide, modulo, power, or squareRoot.');
  }

  const calculateOperation = operations[normalizedOperation];
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Both operands must be valid numbers.");
  }

  return calculateOperation(left, right);
}

function main(args) {
  const [operation] = args;
  const normalizedOperation = operationAliases[operation] ?? operation;
  const isUnary = Object.hasOwn(unaryOperations, normalizedOperation);
  if (args.length !== (isUnary ? 2 : 3)) {
    throw new Error(
      "Usage: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <number> <number> | squareRoot <number>",
    );
  }

  const [, leftInput, rightInput] = args;
  const result = calculate(operation, Number(leftInput), isUnary ? undefined : Number(rightInput));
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

module.exports = { calculate, modulo, power, squareRoot };
