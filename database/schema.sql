CREATE TABLE users (
  id UUID PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  level INTEGER DEFAULT 1,
  xp INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE saved_problems (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  prompt TEXT NOT NULL,
  domain VARCHAR(64) NOT NULL,
  answer TEXT NOT NULL,
  formula TEXT,
  steps JSONB NOT NULL,
  share_slug VARCHAR(64) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE practice_attempts (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  challenge_id VARCHAR(80) NOT NULL,
  submitted_answer TEXT,
  is_correct BOOLEAN DEFAULT FALSE,
  time_taken_seconds INTEGER,
  xp_awarded INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE formula_progress (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  category VARCHAR(80) NOT NULL,
  formula_name VARCHAR(160) NOT NULL,
  mastery_percent INTEGER DEFAULT 0,
  last_viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE leaderboard_snapshots (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  season_label VARCHAR(64) NOT NULL,
  xp INTEGER NOT NULL,
  rank INTEGER,
  captured_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
