const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(path.join(dataDir, 'events.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    event_date TEXT NOT NULL,
    location TEXT NOT NULL,
    capacity INTEGER NOT NULL DEFAULT 100,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    status TEXT DEFAULT 'confirmed',
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
  );
`);

const eventCount = db.prepare('SELECT COUNT(*) as count FROM events').get().count;
if (eventCount === 0) {
  const insert = db.prepare(`
    INSERT INTO events (title, description, event_date, location, capacity)
    VALUES (?, ?, ?, ?, ?)
  `);
  insert.run(
    'Tech Meetup 2026',
    'A networking event for developers and tech enthusiasts.',
    '2026-07-15T18:00:00',
    'Bangalore Convention Center',
    50
  );
  insert.run(
    'Web Dev Workshop',
    'Hands-on workshop covering Express.js, REST APIs, and SQLite.',
    '2026-08-01T10:00:00',
    'Online (Zoom)',
    100
  );
  insert.run(
    'Startup Pitch Night',
    'Watch early-stage startups pitch to investors.',
    '2026-08-20T19:00:00',
    'Mumbai Innovation Hub',
    80
  );
}

module.exports = db;
