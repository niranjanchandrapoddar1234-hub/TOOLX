function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solveKvl({ sourceVoltage, drops }) {
  const totalDrop = drops.reduce((sum, value) => sum + value, 0);
  const residual = sourceVoltage - totalDrop;

  return {
    tool: "Kirchhoff's Voltage Law",
    formula: "Sum of voltage rises and drops around a loop equals 0",
    answer: `${round(residual)} V residual`,
    steps: [
      `Loop source voltage = ${sourceVoltage} V`,
      `Total drops = ${drops.join(" + ")} = ${round(totalDrop)} V`,
      "Apply KVL: source - drops = residual",
      `${sourceVoltage} - ${round(totalDrop)} = ${round(residual)} V`,
    ],
    result: { sourceVoltage, totalDrop: round(totalDrop), residual: round(residual) },
  };
}

module.exports = {
  solveKvl,
};
