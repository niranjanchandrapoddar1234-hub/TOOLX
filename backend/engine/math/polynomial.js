function parsePolynomial(expression) {
  const compact = expression.replace(/\s+/g, "").replace(/\*/g, "");
  const normalized = compact.replace(/-/g, "+-");
  const rawTerms = normalized.split("+").filter(Boolean);
  const coefficients = new Map();

  rawTerms.forEach((term) => {
    if (term.includes("x")) {
      const [rawCoeff, rawPower] = term.split("x");
      const coeff =
        rawCoeff === "" || rawCoeff === "+" ? 1 : rawCoeff === "-" ? -1 : Number(rawCoeff);
      const exponent = rawPower.startsWith("^") ? Number(rawPower.slice(1)) : 1;
      coefficients.set(exponent, (coefficients.get(exponent) || 0) + coeff);
      return;
    }

    coefficients.set(0, (coefficients.get(0) || 0) + Number(term));
  });

  return [...coefficients.entries()]
    .map(([exponent, coefficient]) => ({ exponent: Number(exponent), coefficient }))
    .sort((a, b) => b.exponent - a.exponent);
}

function evaluatePolynomial(terms, x) {
  return terms.reduce(
    (sum, term) => sum + term.coefficient * Math.pow(x, term.exponent),
    0
  );
}

function formatPolynomial(terms) {
  const filtered = terms.filter((term) => Math.abs(term.coefficient) > 1e-10);

  if (!filtered.length) {
    return "0";
  }

  return filtered
    .map((term, index) => {
      const sign = term.coefficient < 0 ? "-" : index === 0 ? "" : "+";
      const absCoeff = Math.abs(term.coefficient);
      const coeffText =
        term.exponent === 0
          ? `${absCoeff}`
          : absCoeff === 1
          ? ""
          : `${Number.parseFloat(absCoeff.toFixed(4))}`;

      if (term.exponent === 0) {
        return `${sign} ${Number.parseFloat(absCoeff.toFixed(4))}`.trim();
      }

      if (term.exponent === 1) {
        return `${sign} ${coeffText}x`.trim();
      }

      return `${sign} ${coeffText}x^${term.exponent}`.trim();
    })
    .join(" ")
    .replace(/\+\s-/g, "- ");
}

function samplePolynomial(terms, min = -5, max = 5, step = 1) {
  const points = [];

  for (let x = min; x <= max; x += step) {
    points.push({
      x: Number.parseFloat(x.toFixed(4)),
      y: Number.parseFloat(evaluatePolynomial(terms, x).toFixed(4)),
    });
  }

  return points;
}

module.exports = {
  parsePolynomial,
  evaluatePolynomial,
  formatPolynomial,
  samplePolynomial,
};
