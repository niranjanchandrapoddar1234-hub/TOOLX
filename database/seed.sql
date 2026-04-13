INSERT INTO users (id, name, email, password_hash, level, xp, streak_days)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'Astra Rao', 'astra@toolx.dev', 'demo-hash', 7, 1840, 12);

INSERT INTO saved_problems (id, user_id, prompt, domain, answer, formula, steps, share_slug)
VALUES
  (
    '22222222-2222-2222-2222-222222222222',
    '11111111-1111-1111-1111-111111111111',
    'Find current when voltage is 12V and resistance is 4 ohm',
    'Electrical',
    '3 A',
    'I = V / R',
    '["Known voltage V = 12 V","Known resistance R = 4 ohm","Use I = V / R","I = 12 / 4 = 3 A"]'::jsonb,
    'ohm-law-demo'
  );
