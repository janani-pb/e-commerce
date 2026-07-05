import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: {
    en: { type: String, required: true },
    ta: { type: String, default: '' },
    hi: { type: String, default: '' },
    te: { type: String, default: '' },
    kn: { type: String, default: '' },
    ml: { type: String, default: '' },
  },
  slug: { type: String, unique: true, lowercase: true },
  icon: { type: String, default: '📦' },
  parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
  isActive: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 0 },
}, {
  timestamps: true,
});

export default mongoose.model('Category', categorySchema);
