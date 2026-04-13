function getDashboardSummary(req, res) {
  const user = req.user;
  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      level: user.level,
      xp: user.xp,
      streak: user.streak,
      avatarUrl: user.avatarUrl || "",
    },
    stats: [
      { label: "Problems Solved", value: 0 },
      { label: "Circuits Built", value: 0 },
      { label: "Formula Mastery", value: "0%" },
      { label: "Weekly Rank", value: "N/A" },
    ],
    recentProblems: [],
    progress: [
      { track: "Electrical Systems", completion: 0 },
      { track: "Electronics Lab", completion: 0 },
      { track: "Math Engine", completion: 0 },
      { track: "Mechanical Basics", completion: 0 },
    ],
  });
}

module.exports = {
  getDashboardSummary,
};
