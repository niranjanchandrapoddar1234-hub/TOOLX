const { challenges, leaderboard } = require("../data/challenges");

function getDailyChallenge(_req, res) {
  const index = new Date().getDate() % challenges.length;

  res.json({
    challenge: challenges[index],
  });
}

function getLeaderboard(_req, res) {
  res.json({
    leaderboard,
  });
}

module.exports = {
  getDailyChallenge,
  getLeaderboard,
};
