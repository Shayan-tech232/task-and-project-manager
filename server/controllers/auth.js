import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { fail } from '../middleware/errors.js';

function credentials(body = {}) {
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = body.password;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof password !== 'string' || !password)
    fail(400, 'Enter a valid email and password.');
  return { email, password };
}

export async function register(req, res) {
  const { email, password } = credentials(req.body);
  const name = req.body.name;
  if (typeof name !== 'string' || !name.trim()) fail(400, 'Name is required.');
  if (password.length < 8 || Buffer.byteLength(password) > 72)
    fail(400, 'Use at least 8 characters and at most 72 UTF-8 bytes for the password.');
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
  res.status(201).json({ id: user.id, name: user.name, email: user.email });
}

export async function login(req, res) {
  const { email, password } = credentials(req.body);
  const user = await User.findOne({ email }).select('+password');
  if (!user || !await bcrypt.compare(password, user.password)) fail(401, 'Invalid email or password.');
  const token = jwt.sign({}, process.env.JWT_SECRET, { subject: user.id, expiresIn: '2h', algorithm: 'HS256' });
  res.json({ token });
}
