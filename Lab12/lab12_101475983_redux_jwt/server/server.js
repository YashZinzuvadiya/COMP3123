import crypto from 'node:crypto';
import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const app = express();
app.use(express.json());

// A new random secret on every start unless one is provided
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');
const PORT = process.env.API_PORT || 4000;

// Demo account only (a real app would keep users in a database)
const users = [
  { id: 1, username: 'student', passwordHash: bcrypt.hashSync('redux123', 10), role: 'student' },
];

// 1. Check the password, then sign a token
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body || {};
  const user = users.find((u) => u.username === username);
  const valid = user && (await bcrypt.compare(String(password ?? ''), user.passwordHash));
  if (!valid) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }

  const token = jwt.sign(
    { sub: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '15m' }
  );
  res.json({ token });
});

// 2. Middleware: only let requests with a valid token through
function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Missing token' });
  }
  try {
    req.user = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
    next();
  } catch (err) {
    res.status(401).json({ message: `Token rejected: ${err.message}` });
  }
}

// 3. A protected route
app.get('/api/profile', requireAuth, (req, res) => {
  res.json({
    message: `Hello ${req.user.username}, this data came from a protected route.`,
    role: req.user.role,
  });
});

app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
