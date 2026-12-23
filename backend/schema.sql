CREATE TABLE IF NOT EXISTS users (
  _id text PRIMARY KEY, name text NOT NULL CHECK(name <> ''),
  email text UNIQUE NOT NULL, "passwordHash" text NOT NULL
);
CREATE TABLE IF NOT EXISTS studysessions (
  _id text PRIMARY KEY, title text NOT NULL CHECK(title <> ''),
  description text DEFAULT '', link text DEFAULT '', notes text DEFAULT '',
  "hostEmail" text NOT NULL,
  "createdAt" timestamptz DEFAULT now(), "updatedAt" timestamptz DEFAULT now()
);
CREATE TABLE IF NOT EXISTS resources (
  _id text PRIMARY KEY, title text NOT NULL, description text DEFAULT '',
  link text DEFAULT '', subject text DEFAULT '', "uploadedBy" text DEFAULT '',
  "createdAt" timestamptz DEFAULT now(), "updatedAt" timestamptz DEFAULT now()
);
CREATE TABLE IF NOT EXISTS messages (
  _id text PRIMARY KEY, type text NOT NULL CHECK(type IN ('dm','session')),
  room text NOT NULL, "from" text NOT NULL REFERENCES users(_id),
  "toUser" text REFERENCES users(_id), session text REFERENCES studysessions(_id),
  text text DEFAULT '', attachments jsonb DEFAULT '[]', edited boolean DEFAULT false,
  reactions jsonb DEFAULT '[]', "createdAt" timestamptz DEFAULT now()
);
CREATE INDEX IF NOT EXISTS message_history ON messages(room, "createdAt");
CREATE TABLE IF NOT EXISTS pomodoros (
  _id text PRIMARY KEY, "user" text UNIQUE NOT NULL,
  "totalSessions" double precision DEFAULT 0, "totalStudyTime" double precision DEFAULT 0,
  "tasksDone" double precision DEFAULT 0, todos jsonb DEFAULT '[]', notes text DEFAULT '',
  "createdAt" timestamptz DEFAULT now(), "updatedAt" timestamptz DEFAULT now()
);
CREATE TABLE IF NOT EXISTS settings (
  _id text PRIMARY KEY, "focusTime" integer DEFAULT 25, "shortBreak" integer DEFAULT 5,
  "longBreak" integer DEFAULT 15, "cyclesBeforeLong" integer DEFAULT 4
);
CREATE UNIQUE INDEX IF NOT EXISTS single_settings ON settings ((true));
