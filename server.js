const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const data = require('./data.json');

const app = express();
const PORT = process.env.PORT || 3000;
// Comma-separated list of origins allowed to call the API (e.g. https://princ09.github.io)
const ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
const MSG_FILE = process.env.MESSAGES_FILE || path.join(__dirname, 'messages.jsonl');

app.disable('x-powered-by');
app.use(cors(ORIGINS.length ? { origin: ORIGINS } : {}));
app.use(express.json({ limit: '10kb' }));

app.get('/api/resume.pdf', (_req,res)=>res.sendFile(path.join(__dirname,'resume.pdf')));
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/profile', (_req, res) => res.json(data.profile));
app.get('/api/projects', (_req, res) => res.json(data.projects));
app.get('/api/projects/:name', (req, res) => {
  const p = data.projects.find(x => x.name.toLowerCase().replace(/\s+/g, '-') === req.params.name.toLowerCase());
  return p ? res.json(p) : res.status(404).json({ error: 'not found' });
});
app.get('/api/resume', (_req, res) => res.json(data));
// Contact form: simple per-IP rate limit (5 per 10 min), messages appended to a file.
const hits = new Map();
app.post('/api/contact', (req, res) => {
  const ip = req.ip;
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 600000);
  if (recent.length >= 5) return res.status(429).json({ error: 'too many messages, try later' });
  const { name, email, message, website } = req.body || {};
  if (website) return res.json({ ok: true }); // honeypot
  if (![name, email, message].every(v => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ error: 'name, email and message are required' });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || name.length > 100 || message.length > 2000) {
    return res.status(400).json({ error: 'invalid input' });
  }
  recent.push(now); hits.set(ip, recent);
  fs.appendFileSync(MSG_FILE, JSON.stringify({ at: new Date().toISOString(), name: name.trim(), email: email.trim(), message: message.trim() }) + '\n');
  res.status(201).json({ ok: true });
});

// Serve the built frontend from ./site (copy a build there, see README)
const site = path.join(__dirname, 'docs');
if (fs.existsSync(site)) app.use(express.static(site));
app.use('/api', (_req, res) => res.status(404).json({ error: 'not found' }));

if (require.main === module) app.listen(PORT, () => console.log(`Portfolio on :${PORT}`));
module.exports = app;
