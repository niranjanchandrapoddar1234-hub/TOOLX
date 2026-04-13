const express = require("express");
const { getDashboardSummary } = require("../controllers/dashboardController");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

router.get("/summary", requireAuth, getDashboardSummary);

module.exports = router;
