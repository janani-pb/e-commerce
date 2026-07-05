import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ['shopowner', 'admin'], default: 'shopowner' },
  refreshToken: { type: String, select: false },

  // Shop details
  shopName: { type: String, required: true, trim: true },
  shopSlug: { type: String, unique: true, lowercase: true },
  shopLogo: { type: String, default: '' },
  shopBanner: { type: String, default: '' },
  shopDescription: { type: String, default: '' },
  businessCategories: [{ type: String }],
  gstNumber: { type: String, default: '' },

  // Address
  address: {
    street: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    pincode: { type: String, default: '' },
  },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] }, // [lng, lat]
  },

  // Trust & stats
  isVerified: { type: Boolean, default: false },
  isBanned: { type: Boolean, default: false },
  averageRating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
  totalOrders: { type: Number, default: 0 },

  // Preferences
  preferredLanguage: { type: String, default: 'en' },
  savedSuppliers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, {
  timestamps: true,
});

// Indexes
userSchema.index({ location: '2dsphere' });
userSchema.index({ shopSlug: 1 });
userSchema.index({ businessCategories: 1 });

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Generate shop slug
userSchema.pre('save', function (next) {
  if (this.isModified('shopName') || !this.shopSlug) {
    this.shopSlug = this.shopName
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim() + '-' + Date.now().toString(36);
  }
  next();
});

export default mongoose.model('User', userSchema);
