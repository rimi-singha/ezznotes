import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Category from '../models/Category.js';
import auth from '../middleware/auth.js';

const router = Router();
const DEFAULTS = [
  ['Personal', '#F59E0B'], ['College', '#10B981'], ['Programming', '#4776E6'],
  ['Projects', '#8B5CF6'], ['Ideas', '#EC4899'], ['Work', '#64748B'],
];
const sign = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, createdAt: u.createdAt });
const emailOk = (e) => /^\S+@\S+\.\S+$/.test(e);

router.post('/register', async (req, res, next) => {
  try {
    const { name = '', email = '', password = '' } = req.body;
    if (name.trim().length < 2) return res.status(400).json({ message: 'Name must be at least 2 characters' });
    if (!emailOk(email)) return res.status(400).json({ message: 'Enter a valid email address' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
    if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: 'An account with this email already exists' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    await Category.insertMany(DEFAULTS.map(([n, color]) => ({ userId: user._id, name: n, color })));
    res.status(201).json({ token: sign(user), user: publicUser(user) });
  } catch (e) { next(e); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email = '', password = '' } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: 'Incorrect email or password' });
    res.json({ token: sign(user), user: publicUser(user) });
  } catch (e) { next(e); }
});

router.get('/me', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(401).json({ message: 'Account not found' });
    res.json({ user: publicUser(user) });
  } catch (e) { next(e); }
});

export default router;
