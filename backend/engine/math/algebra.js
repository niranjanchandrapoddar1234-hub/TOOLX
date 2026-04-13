const { parsePolynomial } = require("./polynomial");

function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solveLinearEquation(equation) {
  const [left, right] = equation.split("=");

  if (!left || !right) {
    throw new Error("Enter a linear equation such as 2x + 3 = 11.");
  }

  const leftTerms = parsePolynomial(left);
  const rightTerms = parsePolynomial(right);

  const leftX = leftTerms
    .filter((term) => term.exponent === 1)
    .reduce((sum, term) => sum + term.coefficient, 0);
  const rightX = rightTerms
    .filter((term) => term.exponent === 1)
    .reduce((sum, term) => sum + term.coefficient, 0);
  const leftConst = leftTerms
    .filter((term) => term.exponent === 0)
    .reduce((sum, term) => sum + term.coefficient, 0);
  const rightConst = rightTerms
    .filter((term) => term.exponent === 0)
    .reduce((sum, term) => sum + term.coefficient, 0);

  const coefficient = leftX - rightX;
  const constant = rightConst - leftConst;

  if (coefficient === 0) {
    throw new Error("This solver currently handles equations with a single linear x term.");
  }

  const solution = constant / coefficient;

  return {
    tool: "Algebra Solver",
    formula: "ax + b = c -> x = (c - b) / a",
    answer: `x = ${round(solution)}`,
    steps: [
      `Move x terms together: (${round(leftX)} - ${round(rightX)})x = ${round(coefficient)}x`,
      `Move constants together: ${round(rightConst)} - ${round(leftConst)} = ${round(constant)}`,
      `x = ${round(constant)} / ${round(coefficient)} = ${round(solution)}`,
    ],
    result: {
      equation,
      solution: round(solution),
    },
  };
}

module.exports = {
  solveLinearEquation,
};
