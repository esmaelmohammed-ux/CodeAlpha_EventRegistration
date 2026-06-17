const express = require('express');
const db = require('../db/database');

const router = express.Router();

router.get('/', (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: 'email query parameter is required' });
  }

  const registrations = db.prepare(`
    SELECT r.*, e.title as event_title, e.event_date, e.location
    FROM registrations r
    JOIN events e ON e.id = r.event_id
    WHERE r.email = ?
    ORDER BY r.created_at DESC
  `).all(email);

  res.json(registrations);
});

router.post('/events/:eventId/register', (req, res) => {
  const eventId = req.params.eventId;
  const { name, email, phone } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }

  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(eventId);
  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  const registeredCount = db.prepare(`
    SELECT COUNT(*) as count FROM registrations
    WHERE event_id = ? AND status = 'confirmed'
  `).get(eventId).count;

  if (registeredCount >= event.capacity) {
    return res.status(409).json({ error: 'Event is fully booked' });
  }

  const duplicate = db.prepare(`
    SELECT id FROM registrations
    WHERE event_id = ? AND email = ? AND status = 'confirmed'
  `).get(eventId, email);

  if (duplicate) {
    return res.status(409).json({ error: 'You are already registered for this event' });
  }

  const result = db.prepare(`
    INSERT INTO registrations (event_id, name, email, phone)
    VALUES (?, ?, ?, ?)
  `).run(eventId, name, email, phone || '');

  const registration = db.prepare(`
    SELECT r.*, e.title as event_title, e.event_date, e.location
    FROM registrations r
    JOIN events e ON e.id = r.event_id
    WHERE r.id = ?
  `).get(result.lastInsertRowid);

  res.status(201).json(registration);
});

router.delete('/:id', (req, res) => {
  const registration = db.prepare('SELECT * FROM registrations WHERE id = ?').get(req.params.id);

  if (!registration) {
    return res.status(404).json({ error: 'Registration not found' });
  }

  db.prepare(`UPDATE registrations SET status = 'cancelled' WHERE id = ?`).run(req.params.id);
  res.json({ message: 'Registration cancelled successfully', id: registration.id });
});

module.exports = router;
