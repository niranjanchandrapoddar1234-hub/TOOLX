function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solveVoltageDivider({ sourceVoltage, r1, r2 }) {
  const outputVoltage = sourceVoltage * (r2 / (r1 + r2));
  const current = sourceVoltage / (r1 + r2);

  return {
    tool: "Voltage Divider",
    formula: "Vout = Vs * (R2 / (R1 + R2))",
    answer: `${round(outputVoltage)} V`,
    steps: [
      `Source voltage Vs = ${sourceVoltage} V`,
      `Series resistance = ${r1} + ${r2} = ${round(r1 + r2)} ohm`,
      "Use divider ratio across R2",
      `Vout = ${sourceVoltage} * (${r2} / ${round(r1 + r2)}) = ${round(outputVoltage)} V`,
      `Circuit current = ${sourceVoltage} / ${round(r1 + r2)} = ${round(current)} A`,
    ],
    result: {
      sourceVoltage,
      r1,
      r2,
      outputVoltage: round(outputVoltage),
      current: round(current),
    },
  };
}

module.exports = {
  solveVoltageDivider,
};
