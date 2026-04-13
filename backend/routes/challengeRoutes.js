const express = require("express");
const {
  getDailyChallenge,
  getLeaderboard,
} = require("../controllers/challengeController");

const router = express.Router();

router.get("/daily", getDailyChallenge);
router.get("/leaderboard", getLeaderboard);

module.exports = router;
