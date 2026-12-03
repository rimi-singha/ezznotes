import { Router } from 'express';
import mongoose from 'mongoose';
import Category from '../models/Category.js';
import Note from '../models/Note.js';
import auth from '../middleware/auth.js';

const router = Router();
router.use(auth);

router.get('/', async (req, res, next) => {
  try { res.json({ categories: await Category.find({ userId: req.userId }).sort({ createdAt: 1 }) }); }
  catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    const color = /^#[0-9a-fA-F]{6}$/.test(req.body.color || '') ? req.body.color : '#4776E6';
    if (!name || name.length > 30) return res.status(400).json({ message: 'Category name must be 1-30 characters' });
    if (await Category.findOne({ userId: req.userId, name })) return res.status(409).json({ message: 'That category already exists' });
    res.status(201).json({ category: await Category.create({ userId: req.userId, name, color }) });
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid id' });
    const cat = await Category.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!cat) return res.status(404).json({ message: 'Category not found' });
    await Note.updateMany({ userId: req.userId, category: cat.name }, { category: '' });
    res.json({ message: 'Category deleted' });
  } catch (e) { next(e); }
});

export default router;
