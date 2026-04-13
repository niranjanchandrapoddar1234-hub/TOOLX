const crypto = require("crypto");

const usersByEmail = new Map();
const sessions = new Map();

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const passwordHash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, passwordHash };
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    level: user.level,
    xp: user.xp,
    streak: user.streak,
    avatarUrl: user.avatarUrl || "",
  };
}

function createUser({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  if (usersByEmail.has(normalizedEmail)) {
    return { error: "An account already exists for this email." };
  }

  const { salt, passwordHash } = hashPassword(password);
  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    salt,
    passwordHash,
    level: 1,
    xp: 0,
    streak: 0,
    avatarUrl: "",
  };

  usersByEmail.set(normalizedEmail, user);
  return { user };
}

function verifyUser(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = usersByEmail.get(normalizedEmail);
  if (!user) {
    return null;
  }

  const { passwordHash } = hashPassword(password, user.salt);
  if (passwordHash !== user.passwordHash) {
    return null;
  }

  return user;
}

function createSession(user) {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, user.email);
  return token;
}

function getUserByToken(token) {
  const email = sessions.get(token);
  if (!email) {
    return null;
  }
  return usersByEmail.get(email) || null;
}

function removeSession(token) {
  sessions.delete(token);
}

function updateAvatar(userId, avatarUrl) {
  for (const user of usersByEmail.values()) {
    if (user.id === userId) {
      user.avatarUrl = avatarUrl;
      return sanitizeUser(user);
    }
  }
  return null;
}

module.exports = {
  createUser,
  verifyUser,
  createSession,
  getUserByToken,
  removeSession,
  updateAvatar,
  sanitizeUser,
};
