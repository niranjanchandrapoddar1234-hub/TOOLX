const express = require("express");
const { login, signup, me, logout, uploadProfilePhoto } = require("../controllers/authController");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

router.post("/login", login);
router.post("/signup", signup);
router.get("/me", requireAuth, me);
router.post("/logout", requireAuth, logout);
router.post("/profile-photo", requireAuth, uploadProfilePhoto);

module.exports = router;
