import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { sendOrderNotification } from '../utils/sendEmail.js';

// @desc    Place order
// @route   POST /api/orders
export const placeOrder = async (req, res) => {
  try {
    const { items, orderNote, paymentMode, deliveryMode } = req.body;

    if (!items?.length) return res.status(400).json({ message: 'No items in order' });

    // Validate and build order items
    const orderItems = [];
    let sellerId = null;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: `Product not found: ${item.productId}` });
      if (!product.isActive) return res.status(400).json({ message: `Product unavailable: ${product.title}` });

      // Ensure all items are from the same seller
      if (!sellerId) sellerId = product.seller.toString();
      else if (product.seller.toString() !== sellerId) {
        return res.status(400).json({ message: 'All items must be from the same seller' });
      }

      if (item.quantity < product.minimumOrderQty) {
        return res.status(400).json({
          message: `Minimum order for "${product.title}" is ${product.minimumOrderQty} ${product.unit}`,
        });
      }

      orderItems.push({
        product: product._id,
        title: product.title,
        image: product.images[0] || '',
        quantity: item.quantity,
        unit: product.unit,
        pricePerUnit: product.price,
        totalPrice: product.price * item.quantity,
      });
    }

    // Can't order from yourself
    if (sellerId === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot order from your own shop' });
    }

    const totalAmount = orderItems.reduce((sum, item) => sum + item.totalPrice, 0);

    const order = await Order.create({
      buyer: req.user._id,
      seller: sellerId,
      items: orderItems,
      totalAmount,
      orderNote: orderNote || '',
      paymentMode: paymentMode || 'cash',
      deliveryMode: deliveryMode || 'pickup',
    });

    await order.populate([
      { path: 'buyer', select: 'name shopName phone email' },
      { path: 'seller', select: 'name shopName phone email' },
    ]);

    // Send notification to seller
    const seller = await User.findById(sellerId);
    sendOrderNotification(seller, order, 'new');

    // Emit socket event
    const io = req.app.get('io');
    io?.emit('new_order', { sellerId, order });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my orders (as buyer)
// @route   GET /api/orders/my-orders
export const getMyOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = { buyer: req.user._id };
    if (status) filter.status = status;

    const orders = await Order.find(filter)
      .populate('seller', 'name shopName shopLogo shopSlug')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Order.countDocuments(filter);
    res.json({ orders, page: Number(page), totalPages: Math.ceil(total / limit), total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get received orders (as seller)
// @route   GET /api/orders/received
export const getReceivedOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = { seller: req.user._id };
    if (status) filter.status = status;

    const orders = await Order.find(filter)
      .populate('buyer', 'name shopName shopLogo phone')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Order.countDocuments(filter);
    res.json({ orders, page: Number(page), totalPages: Math.ceil(total / limit), total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order detail
// @route   GET /api/orders/:id
export const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('buyer', 'name shopName shopLogo phone email address')
      .populate('seller', 'name shopName shopLogo phone email address')
      .populate('items.product', 'slug images');

    if (!order) return res.status(404).json({ message: 'Order not found' });

    // Only buyer or seller can view
    const userId = req.user._id.toString();
    if (order.buyer._id.toString() !== userId && order.seller._id.toString() !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status (seller)
// @route   PUT /api/orders/:id/status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, note } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the seller can update order status' });
    }

    const validTransitions = {
      pending: ['confirmed', 'rejected'],
      confirmed: ['dispatched', 'cancelled'],
      dispatched: ['delivered'],
    };

    if (!validTransitions[order.status]?.includes(status)) {
      return res.status(400).json({ message: `Cannot change from ${order.status} to ${status}` });
    }

    order.status = status;
    order.statusHistory.push({ status, timestamp: new Date(), note: note || '' });

    // Update seller total orders on delivery
    if (status === 'delivered') {
      await User.findByIdAndUpdate(order.seller, { $inc: { totalOrders: 1 } });
      await User.findByIdAndUpdate(order.buyer, { $inc: { totalOrders: 1 } });
    }

    await order.save();
    await order.populate([
      { path: 'buyer', select: 'name shopName email' },
      { path: 'seller', select: 'name shopName email' },
    ]);

    // Notify buyer
    sendOrderNotification(order.buyer, order, status);

    const io = req.app.get('io');
    io?.emit('order_update', { buyerId: order.buyer._id.toString(), order });

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel order (buyer)
// @route   PUT /api/orders/:id/cancel
export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.buyer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the buyer can cancel' });
    }
    if (order.status !== 'pending') {
      return res.status(400).json({ message: 'Can only cancel pending orders' });
    }

    order.status = 'cancelled';
    order.statusHistory.push({ status: 'cancelled', timestamp: new Date(), note: 'Cancelled by buyer' });
    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
