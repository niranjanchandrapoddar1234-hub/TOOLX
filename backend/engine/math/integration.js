const {
  parsePolynomial,
  formatPolynomial,
  samplePolynomial,
} = require("./polynomial");

function integrate(expression) {
  const terms = parsePolynomial(expression);
  const integralTerms = terms.map((term) => ({
    coefficient: term.coefficient / (term.exponent + 1),
    exponent: term.exponent + 1,
  }));
  const integral = `${formatPolynomial(integralTerms)} + C`;

  return {
    tool: "Integration",
    formula: "Integral a*x^n dx = a/(n+1) * x^(n+1) + C",
    answer: integral,
    steps: terms.map(
      (term) =>
        `Integral ${formatPolynomial([term])} dx = ${formatPolynomial([
          {
            coefficient: term.coefficient / (term.exponent + 1),
            exponent: term.exponent + 1,
          },
        ])}`
    ),
    result: {
      expression,
      integral,
      points: samplePolynomial(integralTerms),
    },
  };
}

module.exports = {
  integrate,
};
