function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solvePower({ voltage, current }) {
  const power = voltage * current;

  return {
    tool: "Power Calculator",
    formula: "P = V * I",
    answer: `${round(power)} W`,
    steps: [
      `Voltage V = ${voltage} V`,
      `Current I = ${current} A`,
      "Use P = V * I",
      `P = ${voltage} * ${current} = ${round(power)} W`,
    ],
    result: { voltage, current, power: round(power) },
  };
}

module.exports = {
  solvePower,
};
