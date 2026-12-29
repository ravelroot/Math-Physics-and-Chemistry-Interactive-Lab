PRAGMA foreign_keys = ON;

CREATE TABLE areas (
  id TEXT PRIMARY KEY CHECK (id GLOB '[a-z]*' AND length(id) <= 40),
  position INTEGER NOT NULL UNIQUE CHECK (position >= 0),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  short_name TEXT NOT NULL CHECK (length(short_name) BETWEEN 1 AND 30),
  lead TEXT NOT NULL CHECK (length(lead) BETWEEN 1 AND 300)
) STRICT;

CREATE TABLE modules (
  id TEXT PRIMARY KEY CHECK (id GLOB '[a-z]*/[a-z0-9]*' AND length(id) <= 100),
  area_id TEXT NOT NULL REFERENCES areas (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position >= 0),
  level TEXT NOT NULL CHECK (level IN ('basico', 'intermediario', 'avancado')),
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  lead TEXT NOT NULL CHECK (length(lead) BETWEEN 1 AND 300),
  UNIQUE (area_id, position)
) STRICT;

CREATE TABLE topics (
  id TEXT PRIMARY KEY CHECK (id GLOB '[a-z]*/[a-z0-9]*/[a-z0-9]*' AND length(id) <= 200),
  module_id TEXT NOT NULL REFERENCES modules (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position >= 0),
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 4000),
  everyday TEXT CHECK (length(everyday) BETWEEN 1 AND 600),
  UNIQUE (module_id, position)
) STRICT;

CREATE TABLE formulas (
  topic_id TEXT NOT NULL REFERENCES topics (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position >= 0),
  tex TEXT NOT NULL CHECK (length(tex) BETWEEN 1 AND 1000),
  PRIMARY KEY (topic_id, position)
) STRICT, WITHOUT ROWID;

CREATE TABLE figures (
  topic_id TEXT NOT NULL REFERENCES topics (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position >= 0),
  kind TEXT NOT NULL CHECK (length(kind) BETWEEN 1 AND 30),
  source TEXT NOT NULL CHECK (length(source) <= 20000),
  PRIMARY KEY (topic_id, position)
) STRICT, WITHOUT ROWID;

CREATE TABLE calculators (
  topic_id TEXT NOT NULL REFERENCES topics (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position >= 0),
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  definition TEXT NOT NULL CHECK (json_valid(definition)),
  PRIMARY KEY (topic_id, position)
) STRICT, WITHOUT ROWID;

CREATE TABLE exercises (
  id TEXT PRIMARY KEY CHECK (length(id) <= 220),
  topic_id TEXT NOT NULL REFERENCES topics (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position >= 0),
  question TEXT NOT NULL CHECK (length(question) BETWEEN 1 AND 1000),
  answer TEXT NOT NULL CHECK (length(answer) BETWEEN 1 AND 500),
  UNIQUE (topic_id, position)
) STRICT;

CREATE TABLE exercise_steps (
  exercise_id TEXT NOT NULL REFERENCES exercises (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position >= 0),
  words TEXT NOT NULL CHECK (length(words) BETWEEN 1 AND 600),
  tex TEXT CHECK (length(tex) BETWEEN 1 AND 1000),
  PRIMARY KEY (exercise_id, position)
) STRICT, WITHOUT ROWID;

CREATE TABLE scenes (
  id TEXT PRIMARY KEY CHECK (id GLOB '[a-z]*' AND length(id) <= 60),
  module_id TEXT NOT NULL REFERENCES modules (id) ON DELETE RESTRICT,
  position INTEGER NOT NULL UNIQUE CHECK (position >= 0),
  name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  note TEXT NOT NULL CHECK (length(note) BETWEEN 1 AND 300),
  kind TEXT NOT NULL CHECK (kind IN ('cena', 'simulacao')),
  source TEXT NOT NULL CHECK (length(source) BETWEEN 1 AND 20000)
) STRICT;

CREATE TABLE content_releases (
  version TEXT PRIMARY KEY CHECK (version GLOB '[0-9]*.[0-9]*.[0-9]*'),
  sha256 TEXT NOT NULL CHECK (length(sha256) = 64),
  installed_at INTEGER NOT NULL CHECK (installed_at > 0)
) STRICT;

CREATE TABLE profiles (
  id TEXT PRIMARY KEY CHECK (length(id) = 36),
  nickname TEXT NOT NULL CHECK (length(nickname) BETWEEN 1 AND 40),
  created_at INTEGER NOT NULL CHECK (created_at > 0),
  updated_at INTEGER NOT NULL CHECK (updated_at >= created_at)
) STRICT;

CREATE TABLE topic_progress (
  profile_id TEXT NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL REFERENCES topics (id) ON DELETE CASCADE,
  studied_at INTEGER NOT NULL CHECK (studied_at > 0),
  PRIMARY KEY (profile_id, topic_id)
) STRICT, WITHOUT ROWID;

CREATE TABLE attempts (
  id TEXT PRIMARY KEY CHECK (length(id) = 36),
  profile_id TEXT NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL REFERENCES exercises (id) ON DELETE CASCADE,
  correct INTEGER NOT NULL CHECK (correct IN (0, 1)),
  answered_at INTEGER NOT NULL CHECK (answered_at > 0)
) STRICT;

CREATE TABLE bookmarks (
  profile_id TEXT NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL REFERENCES topics (id) ON DELETE CASCADE,
  note TEXT CHECK (length(note) BETWEEN 1 AND 2000),
  created_at INTEGER NOT NULL CHECK (created_at > 0),
  PRIMARY KEY (profile_id, topic_id)
) STRICT, WITHOUT ROWID;

CREATE TABLE settings (
  profile_id TEXT NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  key TEXT NOT NULL CHECK (key GLOB '[a-z]*' AND length(key) <= 60),
  value TEXT NOT NULL CHECK (json_valid(value) AND length(value) <= 4000),
  PRIMARY KEY (profile_id, key)
) STRICT, WITHOUT ROWID;

CREATE TABLE schema_migrations (
  version INTEGER PRIMARY KEY CHECK (version > 0),
  applied_at INTEGER NOT NULL CHECK (applied_at > 0)
) STRICT;

CREATE VIRTUAL TABLE topic_search USING fts5 (topic_id UNINDEXED, title, body, tokenize = 'unicode61 remove_diacritics 2');

CREATE TRIGGER topics_search_insert AFTER INSERT ON topics BEGIN
  INSERT INTO topic_search (topic_id, title, body) VALUES (new.id, new.title, new.body);
END;

CREATE TRIGGER topics_search_update AFTER UPDATE OF title, body ON topics BEGIN
  UPDATE topic_search SET title = new.title, body = new.body WHERE topic_id = new.id;
END;

CREATE TRIGGER topics_search_delete AFTER DELETE ON topics BEGIN
  DELETE FROM topic_search WHERE topic_id = old.id;
END;

CREATE INDEX modules_level ON modules (area_id, level, position);
CREATE INDEX scenes_module ON scenes (module_id);
CREATE INDEX attempts_recent ON attempts (profile_id, answered_at DESC);
CREATE INDEX attempts_exercise ON attempts (exercise_id, profile_id, answered_at DESC);
CREATE INDEX progress_topic ON topic_progress (topic_id);
CREATE INDEX bookmarks_topic ON bookmarks (topic_id);
