import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

// @desc    Get all users
export const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, role, verified } = req.query;
    const filter = {};
    if (role) filter.role = role;
    if (verified !== undefined) filter.isVerified = verified === 'true';

    const users = await User.find(filter)
      .select('-password -refreshToken')
      .sort('-createdAt')
      .skip((page - 1) * limit).limit(Number(limit));

    const total = await User.countDocuments(filter);
    res.json({ users, page: Number(page), totalPages: Math.ceil(total / limit), total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify a shop
export const verifyShop = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isVerified: true }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: `${user.shopName} verified`, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Ban/unban user
export const toggleBan = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isBanned = !user.isBanned;
    await user.save();
    res.json({ message: `User ${user.isBanned ? 'banned' : 'unbanned'}`, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Platform stats
export const getStats = async (req, res) => {
  try {
    const [totalUsers, totalProducts, totalOrders, pendingVerifications] = await Promise.all([
      User.countDocuments({ role: 'shopowner' }),
      Product.countDocuments({ isActive: true }),
      Order.countDocuments(),
      User.countDocuments({ isVerified: false, role: 'shopowner' }),
    ]);

    const recentOrders = await Order.find().sort('-createdAt').limit(5)
      .populate('buyer', 'shopName').populate('seller', 'shopName');

    const ordersByStatus = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    res.json({
      totalUsers, totalProducts, totalOrders, pendingVerifications,
      ordersByStatus, recentOrders,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
