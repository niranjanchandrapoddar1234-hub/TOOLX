function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solveAmplifierGain({ inputVoltage, outputVoltage }) {
  const gain = outputVoltage / inputVoltage;

  return {
    tool: "Amplifier Gain",
    formula: "Av = Vout / Vin",
    answer: `${round(gain)} V/V`,
    steps: [
      `Input signal = ${inputVoltage} V`,
      `Output signal = ${outputVoltage} V`,
      "Use Av = Vout / Vin",
      `Av = ${outputVoltage} / ${inputVoltage} = ${round(gain)}`,
    ],
    result: { inputVoltage, outputVoltage, gain: round(gain) },
  };
}

module.exports = {
  solveAmplifierGain,
};
