const {
  parsePolynomial,
  samplePolynomial,
} = require("./polynomial");

function graphExpression(expression) {
  const terms = parsePolynomial(expression);
  const points = samplePolynomial(terms, -8, 8, 0.5);

  return {
    tool: "Graph Plotter",
    formula: "y = f(x)",
    answer: `${points.length} plotted points`,
    steps: [
      `Parsed expression: ${expression}`,
      "Evaluated the function from x = -8 to x = 8",
      "Generated evenly spaced points for plotting",
    ],
    result: {
      expression,
      points,
    },
  };
}

module.exports = {
  graphExpression,
};
