function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solveKcl({ entering, leaving }) {
  const incoming = entering.reduce((sum, value) => sum + value, 0);
  const outgoing = leaving.reduce((sum, value) => sum + value, 0);
  const balance = incoming - outgoing;

  return {
    tool: "Kirchhoff's Current Law",
    formula: "Sum of currents entering a node equals sum leaving the node",
    answer: `${round(balance)} A imbalance`,
    steps: [
      `Incoming current = ${entering.join(" + ")} = ${round(incoming)} A`,
      `Outgoing current = ${leaving.join(" + ")} = ${round(outgoing)} A`,
      "Apply KCL: incoming - outgoing should be 0",
      `${round(incoming)} - ${round(outgoing)} = ${round(balance)} A`,
    ],
    result: { incoming: round(incoming), outgoing: round(outgoing), balance: round(balance) },
  };
}

module.exports = {
  solveKcl,
};
