const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',   // Set your Vercel URL in Render env vars
  methods: ['GET', 'POST'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// In-memory store for contact messages (demo purposes)
const messages = [];

// ─── API Routes ───────────────────────────────────────────────────────────────

// POST /api/contact — receive contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'All fields (name, email, message) are required.',
    });
  }

  const entry = {
    id: messages.length + 1,
    name,
    email,
    message,
    timestamp: new Date().toISOString(),
  };

  messages.push(entry);

  console.log(`📨 New message from ${name} <${email}>: "${message}"`);

  return res.status(200).json({
    success: true,
    message: `Thanks, ${name}! Your message has been received. We'll reach out to ${email} shortly.`,
  });
});

// GET /api/messages — retrieve all messages (for demo/admin)
app.get('/api/messages', (req, res) => {
  res.json({ success: true, count: messages.length, data: messages });
});

// GET /api/status — health check
app.get('/api/status', (req, res) => {
  res.json({ success: true, status: 'Server is running', port: PORT });
});

// Fallback: serve index.html for any unmatched route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('  ╔════════════════════════════════════════╗');
  console.log('  ║   🚀 Server running successfully!      ║');
  console.log(`  ║   📡 http://localhost:${PORT}             ║`);
  console.log('  ║   Press Ctrl+C to stop                 ║');
  console.log('  ╚════════════════════════════════════════╝');
  console.log('');
});
