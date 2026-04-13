const {
  createSession,
  createUser,
  removeSession,
  sanitizeUser,
  updateAvatar,
  verifyUser,
} = require("../data/authStore");

function login(req, res) {
  const { email = "", password = "" } = req.body || {};
  if (!email.trim() || !password.trim()) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const user = verifyUser(email, password);
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  const token = createSession(user);
  return res.json({ token, user: sanitizeUser(user) });
}

function signup(req, res) {
  const { name = "", email = "", password = "" } = req.body || {};
  if (!name.trim() || !email.trim() || !password.trim()) {
    return res.status(400).json({ error: "Name, email and password are required." });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters." });
  }

  const { user, error } = createUser({ name, email, password });
  if (error) {
    return res.status(409).json({ error });
  }

  const token = createSession(user);
  return res.status(201).json({ token, user: sanitizeUser(user) });
}

function me(req, res) {
  return res.json({ user: sanitizeUser(req.user) });
}

function logout(req, res) {
  removeSession(req.authToken);
  return res.status(204).send();
}

function uploadProfilePhoto(req, res) {
  const { avatarUrl = "" } = req.body || {};
  if (!avatarUrl.startsWith("data:image/")) {
    return res.status(400).json({ error: "Provide a valid image in data URL format." });
  }
  if (avatarUrl.length > 2_000_000) {
    return res.status(413).json({ error: "Image is too large. Please upload a smaller one." });
  }

  const user = updateAvatar(req.user.id, avatarUrl);
  return res.json({ user });
}

module.exports = { login, signup, me, logout, uploadProfilePhoto };
