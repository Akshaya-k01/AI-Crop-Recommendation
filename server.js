// ═══════════════════════════════════════════════════
//  SMART FARMING ASSISTANT — Backend Server
//  Express REST API serving all rule-based logic
// ═══════════════════════════════════════════════════

const express = require('express');
const cors    = require('cors');

const cropRoutes   = require('./routes/crops');
const soilRoutes   = require('./routes/soil');
const pestRoutes   = require('./routes/pests');
const marketRoutes = require('./routes/market');
const chatRoutes   = require('./routes/chat');
const userRoutes   = require('./routes/users');

const app  = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──
app.use(cors({
  origin: function(origin, callback) {
    // Allow requests from any localhost port, file://, or no origin (Postman etc.)
    if (!origin || origin.startsWith('http://localhost') || origin.startsWith('http://127.0.0.1') || origin === 'null') {
      callback(null, true);
    } else {
      callback(null, true); // Allow all origins in dev
    }
  },
  credentials: true
}));
app.use(express.json());

// ── API Routes ──
app.use('/api/crops',  cropRoutes);
app.use('/api/soil',   soilRoutes);
app.use('/api/pests',  pestRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/chat',   chatRoutes);
app.use('/api/users',  userRoutes);

// ── Health check ──
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Smart Farming API is running' });
});

// ── 404 handler ──
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ── Global error handler ──
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\n🌾 Smart Farming Backend running at http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health\n`);
});
