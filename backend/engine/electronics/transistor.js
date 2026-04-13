function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solveTransistor({ beta, baseCurrent }) {
  const collectorCurrent = beta * baseCurrent;
  const emitterCurrent = collectorCurrent + baseCurrent;

  return {
    tool: "BJT Analyzer",
    formula: "Ic = beta * Ib",
    answer: `${round(collectorCurrent)} A collector current`,
    steps: [
      `Current gain beta = ${beta}`,
      `Base current Ib = ${baseCurrent} A`,
      `Ic = ${beta} * ${baseCurrent} = ${round(collectorCurrent)} A`,
      `Ie = Ic + Ib = ${round(emitterCurrent)} A`,
    ],
    result: {
      beta,
      baseCurrent,
      collectorCurrent: round(collectorCurrent),
      emitterCurrent: round(emitterCurrent),
    },
  };
}

module.exports = {
  solveTransistor,
};
