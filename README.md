# CodeAlpha_EventRegistration

**CodeAlpha Backend Internship — Task 2: Event Registration System**

A backend system to manage events and user registrations. Users can browse events, register, view their registrations, and cancel them.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** SQLite (via `better-sqlite3`)

## Features

- Event listing with available spots
- Event details by ID
- User registration with capacity checks
- Duplicate registration prevention
- View registrations by email
- Cancel registrations
- Create new events via API
- Sample events seeded on first run
- Web UI for browsing and registering

## Project Structure

```
CodeAlpha_EventRegistration/
├── db/
│   └── database.js           # SQLite schema & seed data
├── routes/
│   ├── events.js             # Event routes
│   └── registrations.js      # Registration routes
├── public/
│   └── index.html            # Frontend UI
├── data/                     # SQLite database (auto-created)
├── server.js
└── package.json
```

## Setup & Run

### Prerequisites

- Node.js 18+ installed

### Installation

```bash
cd CodeAlpha_EventRegistration
npm install
```

### Start server

```bash
npm start
```

Server runs at **http://localhost:3002**

For development with auto-reload:

```bash
npm run dev
```

## API Endpoints

### Events

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | List all events |
| GET | `/api/events/:id` | Get event details |
| POST | `/api/events` | Create a new event |

### Registrations

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/registrations/events/:eventId/register` | Register for an event |
| GET | `/api/registrations?email=user@example.com` | Get user's registrations |
| DELETE | `/api/registrations/:id` | Cancel a registration |

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |

## Example Requests

### List events

```http
GET /api/events
```

### Register for an event

```http
POST /api/registrations/events/1/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210"
}
```

### View registrations

```http
GET /api/registrations?email=john@example.com
```

### Cancel registration

```http
DELETE /api/registrations/1
```

### Create an event

```http
POST /api/events
Content-Type: application/json

{
  "title": "AI Workshop",
  "description": "Introduction to machine learning",
  "event_date": "2026-09-10T14:00:00",
  "location": "Delhi Tech Park",
  "capacity": 60
}
```

## Sample Data

Three events are created automatically on first run:

1. Tech Meetup 2026
2. Web Dev Workshop
3. Startup Pitch Night

## Web UI

Visit **http://localhost:3002** to browse events and register from the browser.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3002` | Server port |

## Author

CodeAlpha Backend Development Internship — M1
