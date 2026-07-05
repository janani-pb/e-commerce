import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    title: String,
    image: String,
    quantity: { type: Number, required: true },
    unit: String,
    pricePerUnit: Number,
    totalPrice: Number,
  }],

  totalAmount: { type: Number, required: true },
  orderNote: { type: String, default: '' },

  status: {
    type: String,
    enum: ['pending', 'confirmed', 'dispatched', 'delivered', 'cancelled', 'rejected'],
    default: 'pending',
  },
  statusHistory: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    note: String,
  }],

  paymentMode: { type: String, enum: ['upi', 'bank_transfer', 'cash', 'other'], default: 'cash' },
  deliveryMode: { type: String, enum: ['pickup', 'courier', 'transport'], default: 'pickup' },
}, {
  timestamps: true,
});

orderSchema.index({ buyer: 1, createdAt: -1 });
orderSchema.index({ seller: 1, createdAt: -1 });
orderSchema.index({ status: 1 });

// Add initial status to history
orderSchema.pre('save', function (next) {
  if (this.isNew) {
    this.statusHistory.push({ status: 'pending', timestamp: new Date() });
  }
  next();
});

export default mongoose.model('Order', orderSchema);
