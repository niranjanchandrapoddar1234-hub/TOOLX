const formulaLibrary = [
  {
    id: "electrical",
    title: "Electrical",
    description: "Core circuit relationships for current, voltage, resistance, power, and node analysis.",
    formulas: [
      {
        name: "Ohm's Law",
        expression: "V = I * R",
        explanation: "Relates voltage, current, and resistance in a linear electrical path.",
        example: "12V across 4 ohm gives 3A.",
        miniTool: "Choose any two values to solve the third.",
      },
      {
        name: "Power",
        expression: "P = V * I",
        explanation: "Electrical power is the rate of energy transfer in a circuit.",
        example: "24V and 2A produce 48W.",
        miniTool: "Slide voltage and current to see power update in real time.",
      },
      {
        name: "Voltage Divider",
        expression: "Vout = Vs * (R2 / (R1 + R2))",
        explanation: "Creates a reduced output voltage using two series resistors.",
        example: "10V source with 1k and 1k yields 5V output.",
        miniTool: "Tune resistor ratios and watch the output shift.",
      },
    ],
  },
  {
    id: "electronics",
    title: "Electronics",
    description: "Semiconductor device relationships used in analog and mixed-signal design.",
    formulas: [
      {
        name: "Diode Current Limiting",
        expression: "I = (Vs - Vd) / R",
        explanation: "Approximates current through a diode and series resistor network.",
        example: "5V source, 0.7V diode, 220 ohm resistor gives 19.5mA.",
        miniTool: "Tune supply, drop, and resistor to size safe current.",
      },
      {
        name: "BJT Collector Current",
        expression: "Ic = beta * Ib",
        explanation: "Estimates collector current from transistor gain and base current.",
        example: "beta 100 and base current 20uA gives 2mA.",
        miniTool: "Adjust beta and base drive to inspect amplification.",
      },
      {
        name: "Amplifier Gain",
        expression: "Av = Vout / Vin",
        explanation: "Measures how strongly an amplifier scales an input signal.",
        example: "2V out from 0.1V in gives gain of 20.",
        miniTool: "Compare input and output signals live.",
      },
    ],
  },
  {
    id: "mechanical",
    title: "Mechanical",
    description: "Fundamental motion, force, and energy relationships for machine design.",
    formulas: [
      {
        name: "Force",
        expression: "F = m * a",
        explanation: "Newton's second law links acceleration to applied force.",
        example: "5kg accelerated at 2m/s^2 needs 10N.",
        miniTool: "Vary mass and acceleration to inspect load.",
      },
      {
        name: "Torque",
        expression: "T = F * r",
        explanation: "Torque measures rotational effectiveness of a force about an axis.",
        example: "20N at 0.3m creates 6Nm.",
        miniTool: "Change arm length and force to feel leverage.",
      },
    ],
  },
  {
    id: "mathematics",
    title: "Mathematics",
    description: "Symbolic and numeric tools for algebra, calculus, and visualization.",
    formulas: [
      {
        name: "Derivative",
        expression: "d/dx (ax^n) = a*n*x^(n-1)",
        explanation: "Measures how quickly a function changes with respect to x.",
        example: "d/dx (3x^2) = 6x.",
        miniTool: "Enter a polynomial and inspect the slope function.",
      },
      {
        name: "Integral",
        expression: "Integral ax^n dx = a/(n+1) * x^(n+1) + C",
        explanation: "Accumulates area under a function and reconstructs original quantities.",
        example: "Integral 6x dx = 3x^2 + C.",
        miniTool: "Build antiderivatives and plot accumulated area.",
      },
      {
        name: "Linear Equation",
        expression: "ax + b = c -> x = (c - b) / a",
        explanation: "Solves for a single unknown in a first-order equation.",
        example: "2x + 3 = 11 gives x = 4.",
        miniTool: "Type an equation and step through the isolation process.",
      },
    ],
  },
];

module.exports = {
  formulaLibrary,
};
