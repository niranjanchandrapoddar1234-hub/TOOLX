const { getUserByToken } = require("../data/authStore");

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Authentication required." });
  }

  const user = getUserByToken(token);
  if (!user) {
    return res.status(401).json({ error: "Session expired. Please login again." });
  }

  req.user = user;
  req.authToken = token;
  return next();
}

module.exports = requireAuth;
