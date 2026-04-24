// routes/users.js
// In-memory user store (replace with a database like MongoDB/PostgreSQL in production)
const express = require('express');
const router  = express.Router();

const users = []; // { name, email, pw, loc, acres, soil, since }

function findUser(email) { return users.find(u => u.email === email); }

// POST /api/users/register
router.post('/register', (req, res) => {
  const { name, email, password, location, acres, soilType } = req.body;
  if (!name || !email || !password || !location || !acres || !soilType) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  if (findUser(email)) {
    return res.status(409).json({ error: 'Email already registered' });
  }
  const user = { name, email, pw: password, loc: location, acres, soil: soilType, since: new Date().toLocaleDateString('en-IN') };
  users.push(user);
  const { pw: _, ...safe } = user;
  res.status(201).json({ message: 'Registration successful', user: safe });
});

// POST /api/users/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  const u = findUser(email);
  if (!u || u.pw !== password) return res.status(401).json({ error: 'Invalid credentials' });

  const { pw: _, ...safe } = u;
  res.json({ message: 'Login successful', user: safe });
});

// GET /api/users/profile/:email
router.get('/profile/:email', (req, res) => {
  const u = findUser(req.params.email);
  if (!u) return res.status(404).json({ error: 'User not found' });
  const { pw: _, ...safe } = u;
  res.json({ user: safe });
});

module.exports = router;
