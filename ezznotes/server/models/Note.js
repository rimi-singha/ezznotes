import mongoose from 'mongoose';
const noteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, trim: true, maxlength: 200, default: 'Untitled' },
  content: { type: String, default: '' },
  category: { type: String, default: 'Personal' },
  isPinned: { type: Boolean, default: false },
  isFavorite: { type: Boolean, default: false },
  isArchived: { type: Boolean, default: false },
}, { timestamps: true });
export default mongoose.model('Note', noteSchema);
