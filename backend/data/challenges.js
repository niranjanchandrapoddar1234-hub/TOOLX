const challenges = [
  {
    id: "daily-ohm",
    title: "Current Pulse",
    prompt: "A 24V source is connected across an 8 ohm resistor. Find current and power.",
    answer: "3 A and 72 W",
    xp: 120,
    domain: "Electrical",
  },
  {
    id: "daily-divider",
    title: "Sensor Tap",
    prompt: "Find the divider output for a 12V source with R1 = 1000 ohm and R2 = 2000 ohm.",
    answer: "8 V",
    xp: 150,
    domain: "Electrical",
  },
  {
    id: "daily-calculus",
    title: "Slope Scan",
    prompt: "Differentiate 4x^3 - 3x^2 + 2x - 9.",
    answer: "12x^2 - 6x + 2",
    xp: 180,
    domain: "Math",
  },
];

const leaderboard = [
  { rank: 1, name: "Nova", xp: 6420 },
  { rank: 2, name: "Ishaan", xp: 6110 },
  { rank: 3, name: "Mira", xp: 5890 },
  { rank: 4, name: "Astra", xp: 5620 },
];

module.exports = {
  challenges,
  leaderboard,
};
