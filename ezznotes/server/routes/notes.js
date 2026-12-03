import { Router } from 'express';
import mongoose from 'mongoose';
import Note from '../models/Note.js';
import auth from '../middleware/auth.js';

const router = Router();
router.use(auth);

const FIELDS = ['title', 'content', 'category', 'isPinned', 'isFavorite', 'isArchived'];
const pick = (body) => Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const validId = (req, res, next) =>
  mongoose.isValidObjectId(req.params.id) ? next() : res.status(400).json({ message: 'Invalid note id' });
const tooLong = (d) => d.title && d.title.length > 200;

// GET /api/notes?q=&category=&view=all|favorites|pinned|archived&sort=updated|created
router.get('/', async (req, res, next) => {
  try {
    const { q, category, view = 'all', sort = 'updated' } = req.query;
    const filter = { userId: req.userId, isArchived: view === 'archived' };
    if (view === 'favorites') filter.isFavorite = true;
    if (view === 'pinned') filter.isPinned = true;
    if (category) filter.category = category;
    if (q) { const r = new RegExp(esc(String(q)), 'i'); filter.$or = [{ title: r }, { content: r }]; }
    const notes = await Note.find(filter).sort(sort === 'created' ? { createdAt: -1 } : { updatedAt: -1 });
    res.json({ notes });
  } catch (e) { next(e); }
});

router.get('/:id', validId, async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, userId: req.userId });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ note });
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const data = pick(req.body);
    if (tooLong(data)) return res.status(400).json({ message: 'Title is too long (200 max)' });
    res.status(201).json({ note: await Note.create({ ...data, userId: req.userId }) });
  } catch (e) { next(e); }
});

router.put('/:id', validId, async (req, res, next) => {
  try {
    const data = pick(req.body);
    if (tooLong(data)) return res.status(400).json({ message: 'Title is too long (200 max)' });
    const note = await Note.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, data, { new: true });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ note });
  } catch (e) { next(e); }
});

router.delete('/:id', validId, async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ message: 'Note deleted' });
  } catch (e) { next(e); }
});

export default router;
