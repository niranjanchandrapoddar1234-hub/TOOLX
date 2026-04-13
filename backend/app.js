const express = require("express");
const cors = require("cors");

const solveRoutes = require("./routes/solveRoutes");
const formulaRoutes = require("./routes/formulaRoutes");
const challengeRoutes = require("./routes/challengeRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({
    ok: true,
    product: "ToolX Backend",
    message: "Backend is running. Use /api/health for health check or open frontend on localhost:3000.",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    product: "ToolX",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/solve", solveRoutes);
app.use("/api/formulas", formulaRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;
