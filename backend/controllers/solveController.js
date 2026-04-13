const { solveFromPrompt } = require("../engine/solver/naturalLanguageSolver");

function solveProblem(req, res) {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({
      error: "A natural language prompt is required.",
    });
  }

  try {
    const solution = solveFromPrompt(prompt);
    return res.json(solution);
  } catch (error) {
    return res.status(422).json({
      error: error.message,
    });
  }
}

module.exports = {
  solveProblem,
};
