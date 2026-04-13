const {
  parsePolynomial,
  formatPolynomial,
  samplePolynomial,
} = require("./polynomial");

function differentiate(expression) {
  const terms = parsePolynomial(expression);
  const derivativeTerms = terms
    .filter((term) => term.exponent > 0)
    .map((term) => ({
      coefficient: term.coefficient * term.exponent,
      exponent: term.exponent - 1,
    }));
  const derivative = formatPolynomial(derivativeTerms);

  return {
    tool: "Differentiation",
    formula: "d/dx (a*x^n) = a*n*x^(n-1)",
    answer: derivative,
    steps: terms.map(
      (term) =>
        `d/dx (${formatPolynomial([term])}) = ${formatPolynomial([
          {
            coefficient: term.exponent > 0 ? term.coefficient * term.exponent : 0,
            exponent: Math.max(term.exponent - 1, 0),
          },
        ])}`
    ),
    result: {
      expression,
      derivative,
      points: samplePolynomial(derivativeTerms),
    },
  };
}

module.exports = {
  differentiate,
};
