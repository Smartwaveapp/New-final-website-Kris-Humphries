const path = require('path');
const fs = require('fs');
const express = require('express');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic rate limiting for API routes
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
});
app.use('/api/', apiLimiter);

// Serve static assets
app.use(express.static(path.join(__dirname, 'public')));

// Ensure data directory exists for newsletter storage (best-effort)
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  try {
    fs.mkdirSync(dataDir, { recursive: true });
  } catch (e) {
    // ignore write errors in readonly environments
  }
}

function buildTransport() {
  const host = process.env.EMAIL_HOST;
  const port = Number(process.env.EMAIL_PORT || 587);
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!host || !user || !pass) return null;

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, intent, message } = req.body || {};

  if (!name || !email || !intent || !message) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }

  const allowedIntents = ['parent', 'sponsor', 'media'];
  if (!allowedIntents.includes(intent)) {
    return res.status(400).json({ ok: false, error: 'Invalid intent' });
  }

  const to = process.env.EMAIL_TO || process.env.EMAIL_USER;
  const from = process.env.EMAIL_FROM || process.env.EMAIL_USER || email;

  const subject = `New ${intent} inquiry from ${name}`;
  const text = `Contact Form Submission\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nIntent: ${intent}\n\nMessage:\n${message}`;

  const transporter = buildTransport();

  if (!transporter || !to || !from) {
    // In environments without SMTP configured, simulate success
    return res.json({ ok: true, sent: false, message: 'Message queued (no email transport configured).' });
  }

  try {
    await transporter.sendMail({ to, from, subject, text });
    res.json({ ok: true, sent: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'Failed to send message' });
  }
});

app.post('/api/newsletter', async (req, res) => {
  const { email, consent } = req.body || {};
  if (!email) return res.status(400).json({ ok: false, error: 'Email is required' });
  if (consent !== true && consent !== 'true') return res.status(400).json({ ok: false, error: 'Consent is required' });

  const record = { email, consent: true, ts: new Date().toISOString(), ip: req.ip };
  const file = path.join(dataDir, 'newsletter.jsonl');

  try {
    fs.appendFileSync(file, JSON.stringify(record) + '\n');
  } catch (e) {
    // ignore write errors in readonly environments
  }

  res.json({ ok: true });
});

// Fallback to contact page
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
