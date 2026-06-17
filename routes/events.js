const express = require('express');
const db = require('../db/database');

const router = express.Router();

router.get('/', (_req, res) => {
  const events = db.prepare(`
    SELECT e.*,
      (SELECT COUNT(*) FROM registrations r WHERE r.event_id = e.id AND r.status = 'confirmed') as registered_count
    FROM events e
    ORDER BY e.event_date ASC
  `).all();

  res.json(events.map((e) => ({
    ...e,
    spots_left: e.capacity - e.registered_count,
  })));
});

router.get('/:id', (req, res) => {
  const event = db.prepare(`
    SELECT e.*,
      (SELECT COUNT(*) FROM registrations r WHERE r.event_id = e.id AND r.status = 'confirmed') as registered_count
    FROM events e WHERE e.id = ?
  `).get(req.params.id);

  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  res.json({
    ...event,
    spots_left: event.capacity - event.registered_count,
  });
});

router.post('/', (req, res) => {
  const { title, description, event_date, location, capacity } = req.body;

  if (!title || !event_date || !location) {
    return res.status(400).json({ error: 'title, event_date, and location are required' });
  }

  const result = db.prepare(`
    INSERT INTO events (title, description, event_date, location, capacity)
    VALUES (?, ?, ?, ?, ?)
  `).run(title, description || '', event_date, location, capacity || 100);

  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(event);
});

module.exports = router;
