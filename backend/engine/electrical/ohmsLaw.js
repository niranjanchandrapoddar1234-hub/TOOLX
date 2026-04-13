function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solveOhmsLaw({ voltage, current, resistance }) {
  const values = [voltage, current, resistance].filter(
    (item) => item !== undefined && item !== null
  );

  if (values.length < 2) {
    throw new Error("Ohm's Law needs any two of voltage, current, and resistance.");
  }

  if (voltage == null) {
    const result = current * resistance;
    return {
      tool: "Ohm's Law",
      formula: "V = I * R",
      answer: `${round(result)} V`,
      steps: [
        `Known current I = ${current} A`,
        `Known resistance R = ${resistance} ohm`,
        "Use V = I * R",
        `V = ${current} * ${resistance} = ${round(result)} V`,
      ],
      result: { voltage: round(result), current, resistance },
    };
  }

  if (current == null) {
    const result = voltage / resistance;
    return {
      tool: "Ohm's Law",
      formula: "I = V / R",
      answer: `${round(result)} A`,
      steps: [
        `Known voltage V = ${voltage} V`,
        `Known resistance R = ${resistance} ohm`,
        "Use I = V / R",
        `I = ${voltage} / ${resistance} = ${round(result)} A`,
      ],
      result: { voltage, current: round(result), resistance },
    };
  }

  const result = voltage / current;
  return {
    tool: "Ohm's Law",
    formula: "R = V / I",
    answer: `${round(result)} ohm`,
    steps: [
      `Known voltage V = ${voltage} V`,
      `Known current I = ${current} A`,
      "Use R = V / I",
      `R = ${voltage} / ${current} = ${round(result)} ohm`,
    ],
    result: { voltage, current, resistance: round(result) },
  };
}

module.exports = {
  solveOhmsLaw,
};
