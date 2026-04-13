const { solveOhmsLaw } = require("../electrical/ohmsLaw");
const { solvePower } = require("../electrical/power");
const { solveVoltageDivider } = require("../electrical/voltageDivider");
const { differentiate } = require("../math/differentiation");
const { integrate } = require("../math/integration");
const { solveLinearEquation } = require("../math/algebra");
const { graphExpression } = require("../math/graph");

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function extractValue(prompt, keywords, units = []) {
  const safeKeywords = keywords.map(escapeRegExp);
  const safeUnits = units.map(escapeRegExp);
  const patterns = [
    new RegExp(`\\b(?:${safeKeywords.join("|")})\\b\\s*(?:is|=|of)?\\s*(-?\\d+(?:\\.\\d+)?)\\b`, "i"),
  ];

  if (safeUnits.length) {
    patterns.push(new RegExp(`(-?\\d+(?:\\.\\d+)?)\\s*(?:${safeUnits.join("|")})\\b`, "i"));
  }

  for (const pattern of patterns) {
    const match = prompt.match(pattern);
    if (match) {
      return Number(match[1]);
    }
  }

  return null;
}

function extractExpression(prompt, keyword) {
  const match = prompt.match(new RegExp(`${keyword}\\s+(.+)`, "i"));
  return match ? match[1].trim() : null;
}

function solveFromPrompt(prompt) {
  const normalized = prompt.toLowerCase().trim();

  if (
    normalized.includes("current") &&
    normalized.includes("voltage") &&
    (normalized.includes("resistance") || normalized.includes("ohm"))
  ) {
    const voltage = extractValue(prompt, ["voltage", "volt"], ["v", "volt", "volts"]);
    const resistance = extractValue(
      prompt,
      ["resistance", "resistor"],
      ["ohm", "ohms"]
    );

    return solveOhmsLaw({ voltage, resistance });
  }

  if (normalized.includes("power")) {
    const voltage = extractValue(prompt, ["voltage", "volt"], ["v", "volt", "volts"]);
    const current = extractValue(prompt, ["current", "amp", "amps"], ["a", "amp", "amps"]);

    return solvePower({ voltage, current });
  }

  if (normalized.includes("divider")) {
    const sourceVoltage =
      extractValue(prompt, ["source", "input", "voltage", "vs"], ["v", "volt", "volts"]) || 0;
    const r1 = extractValue(prompt, ["r1"], ["ohm", "ohms"]) || 0;
    const r2 = extractValue(prompt, ["r2"], ["ohm", "ohms"]) || 0;

    return solveVoltageDivider({ sourceVoltage, r1, r2 });
  }

  if (normalized.startsWith("differentiate")) {
    const expression = extractExpression(prompt, "differentiate");
    return differentiate(expression);
  }

  if (normalized.startsWith("integrate")) {
    const expression = extractExpression(prompt, "integrate");
    return integrate(expression);
  }

  if (normalized.startsWith("solve")) {
    const equation = extractExpression(prompt, "solve");
    return solveLinearEquation(equation);
  }

  if (normalized.startsWith("plot") || normalized.startsWith("graph")) {
    const expression = extractExpression(prompt, normalized.startsWith("plot") ? "plot" : "graph");
    return graphExpression(expression);
  }

  throw new Error(
    "ToolX could not map that prompt yet. Try Ohm's law, power, voltage divider, differentiation, integration, algebra, or graphing."
  );
}

module.exports = {
  solveFromPrompt,
};
