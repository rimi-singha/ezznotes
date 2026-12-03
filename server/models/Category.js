import mongoose from 'mongoose';
const categorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 30 },
  color: { type: String, default: '#4776E6' },
  createdAt: { type: Date, default: Date.now },
});
categorySchema.index({ userId: 1, name: 1 }, { unique: true });
export default mongoose.model('Category', categorySchema);
