function round(value) {
  return Number.parseFloat(value.toFixed(4));
}

function solveMosfet({ gateVoltage, thresholdVoltage, drainVoltage }) {
  const overdrive = gateVoltage - thresholdVoltage;
  const conducting = overdrive > 0;
  const region = conducting ? (drainVoltage < overdrive ? "Ohmic" : "Active") : "Cutoff";

  return {
    tool: "MOSFET Basics",
    formula: "Vov = Vgs - Vth",
    answer: conducting ? `${round(overdrive)} V overdrive` : "Device is off",
    steps: [
      `Gate voltage Vgs = ${gateVoltage} V`,
      `Threshold voltage Vth = ${thresholdVoltage} V`,
      `Overdrive Vov = ${gateVoltage} - ${thresholdVoltage} = ${round(overdrive)} V`,
      `Drain voltage = ${drainVoltage} V, estimated region = ${region}`,
    ],
    result: {
      gateVoltage,
      thresholdVoltage,
      drainVoltage,
      overdrive: round(overdrive),
      conducting,
      region,
    },
  };
}

module.exports = {
  solveMosfet,
};
