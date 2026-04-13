function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solveDiode({ supplyVoltage, diodeDrop, resistor }) {
  const resistorVoltage = Math.max(supplyVoltage - diodeDrop, 0);
  const current = resistorVoltage / resistor;

  return {
    tool: "Diode Calculator",
    formula: "I = (Vs - Vd) / R",
    answer: `${round(current)} A`,
    steps: [
      `Supply voltage = ${supplyVoltage} V`,
      `Diode forward drop = ${diodeDrop} V`,
      `Voltage across resistor = ${round(resistorVoltage)} V`,
      `I = ${round(resistorVoltage)} / ${resistor} = ${round(current)} A`,
    ],
    result: {
      supplyVoltage,
      diodeDrop,
      resistor,
      current: round(current),
    },
  };
}

module.exports = {
  solveDiode,
};
