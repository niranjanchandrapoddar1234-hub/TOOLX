const express = require("express");
const { getFormulas } = require("../controllers/formulaController");

const router = express.Router();

router.get("/", getFormulas);

module.exports = router;
