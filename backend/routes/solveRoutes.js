const express = require("express");
const { solveProblem } = require("../controllers/solveController");

const router = express.Router();

// ✅ ADD THIS
router.get("/", (req, res) => {
  res.send("Solve API is working 🚀");
});

// Existing POST
router.post("/", solveProblem);

module.exports = router;