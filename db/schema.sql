CREATE TABLE IF NOT EXISTS players (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  position TEXT NOT NULL,
  team TEXT,
  pts NUMERIC DEFAULT 0,
  reb NUMERIC DEFAULT 0,
  ast NUMERIC DEFAULT 0,
  projected NUMERIC DEFAULT 0
);

CREATE TABLE IF NOT EXISTS teams (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  owner_name TEXT
);

CREATE TABLE IF NOT EXISTS roster_slots (
  id SERIAL PRIMARY KEY,
  team_id INTEGER REFERENCES teams(id) ON DELETE CASCADE,
  player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
  slot_type TEXT NOT NULL CHECK (slot_type IN ('starter', 'sub')),
  slot_index INTEGER NOT NULL,
  week INTEGER NOT NULL DEFAULT 1,
  UNIQUE(team_id, week, slot_type, slot_index)
);

INSERT INTO players (name, position, team, pts, reb, ast, projected) VALUES
  ('Jason Quigley', 'G', 'OSP', 100, 10, 10, 135),
  ('Nikola Jokic', 'C', 'DEN', 28, 13, 11, 52.4),
  ('Shai Gilgeous-Alexander', 'G', 'OKC', 31, 5, 6, 48.1),
  ('Anthony Edwards', 'G', 'MIN', 27, 6, 5, 43.8),
  ('Victor Wembanyama', 'F-C', 'SAS', 25, 11, 4, 51.2),
  ('Jayson Tatum', 'F', 'BOS', 26, 8, 6, 46.7),
  ('Stephen Curry', 'G', 'GSW', 29, 4, 7, 44.9)
ON CONFLICT DO NOTHING;
