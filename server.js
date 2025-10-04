# Project: Timestamp Microservice

This repo contains a minimal full-stack JavaScript Timestamp Microservice (Node + Express). Files included below — copy them into a project folder with the same filenames.

--- FILE: package.json ---
```json
{
  "name": "timestamp-microservice",
  "version": "1.0.0",
  "description": "FreeCodeCamp - Timestamp Microservice (Node + Express)",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "devDependencies": {
    "nodemon": "^2.0.22"
  },
  "engines": {
    "node": ">=14"
  }
}
```

--- FILE: server.js ---
```javascript
const express = require('express');
const path = require('path');
const app = express();

// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// Basic API endpoint for testing
app.get('/api/hello', (req, res) => {
  res.json({greeting: 'hello API'});
});

// Timestamp endpoint
app.get('/api/timestamp/:date_string?', (req, res) => {
  const { date_string } = req.params;

  // If no date_string provided, use current date
  if (!date_string) {
    const now = new Date();
    return res.json({ unix: now.getTime(), utc: now.toUTCString() });
  }

  // If the date_string is purely digits, treat it as unix milliseconds
  // (some tests may also use seconds — but FreeCodeCamp uses milliseconds)
  const isNumeric = /^\d+$/.test(date_string);
  let date;

  if (isNumeric) {
    // parse as integer (milliseconds)
    const millis = parseInt(date_string, 10);
    date = new Date(millis);
  } else {
    // parse as date string
    date = new Date(date_string);
  }

  if (date.toString() === 'Invalid Date') {
    return res.json({ error: 'Invalid Date' });
  }

  return res.json({ unix: date.getTime(), utc: date.toUTCString() });
});

// Catch-all to serve index (for single page demo)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
```

--- FILE: public/index.html ---
```html
<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Timestamp Microservice</title>
    <style>
      body { font-family: Arial, sans-serif; max-width: 800px; margin: 2rem auto; padding: 1rem; }
      input { padding: .5rem; width: 100%; box-sizing: border-box; }
      pre { background:#f6f6f6; padding:1rem; border-radius:6px }
    </style>
  </head>
  <body>
    <h1>Timestamp Microservice</h1>
    <p>Try the API endpoints:</p>
    <ul>
      <li><code>/api/timestamp</code> — current time</li>
      <li><code>/api/timestamp/2015-12-25</code> — date string</li>
      <li><code>/api/timestamp/1451001600000</code> — unix milliseconds</li>
    </ul>

    <label for="input">Enter date string or unix milliseconds</label>
    <input id="input" placeholder="e.g. 2015-12-25 or 1451001600000" />
    <button id="btn">Fetch</button>

    <h3>Result</h3>
    <pre id="result">-</pre>

    <script>
      const input = document.getElementById('input');
      const btn = document.getElementById('btn');
      const result = document.getElementById('result');

      btn.addEventListener('click', async () => {
        const val = input.value.trim();
        const path = val ? `/api/timestamp/${encodeURIComponent(val)}` : '/api/timestamp';
        const res = await fetch(path);
        const json = await res.json();
        result.textContent = JSON.stringify(json, null, 2);
      });
    </script>
  </body>
</html>
```

--- FILE: README.md ---
```markdown
# Timestamp Microservice

Minimal Node + Express implementation for the FreeCodeCamp Timestamp Microservice project.

## Run locally

1. `npm install`
2. `npm start` (or `npm run dev` if you have nodemon)
3. Open `http://localhost:3000`

## Endpoints

- `GET /api/timestamp` — returns current time in `{ unix, utc }` format.
- `GET /api/timestamp/:date_string` — returns parsed time or `{ error: 'Invalid Date' }`.

## Notes
- Numeric-only `date_string` values are treated as milliseconds since epoch.
- Date parsing uses JavaScript's `Date` (UTC as specified by the project).
