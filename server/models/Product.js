import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true, lowercase: true },
  description: { type: String, default: '' },
  images: [{ type: String }], // Cloudinary URLs

  category: { type: String, required: true },
  subcategory: { type: String, default: '' },
  tags: [{ type: String }],

  price: { type: Number, default: 0 },
  priceType: { type: String, enum: ['fixed', 'negotiable', 'contact'], default: 'fixed' },
  currency: { type: String, default: 'INR' },

  unit: {
    type: String,
    enum: ['piece', 'kg', 'dozen', 'box', 'meter', 'liter', 'quintal', 'ton', 'set', 'pair'],
    default: 'piece',
  },
  minimumOrderQty: { type: Number, default: 1 },
  availableStock: { type: Number, default: 0 },

  specifications: [{
    key: { type: String },
    value: { type: String },
  }],

  deliveryOptions: {
    pickup: { type: Boolean, default: true },
    courier: { type: Boolean, default: false },
    transport: { type: Boolean, default: false },
  },

  isNewArrival: { type: Boolean, default: true },
  expiresAt: { type: Date },
  isActive: { type: Boolean, default: true },

  views: { type: Number, default: 0 },
  inquiries: { type: Number, default: 0 },
}, {
  timestamps: true,
});

// Indexes
productSchema.index({ category: 1, createdAt: -1 });
productSchema.index({ seller: 1 });
productSchema.index({ slug: 1 });
productSchema.index({ price: 1 });
productSchema.index({ '$**': 'text' });

// Generate slug
productSchema.pre('save', function (next) {
  if (this.isModified('title') || !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim() + '-' + Date.now().toString(36);
  }
  // Set expiry for new arrival badge (7 days)
  if (this.isNew) {
    this.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  }
  next();
});

export default mongoose.model('Product', productSchema);
