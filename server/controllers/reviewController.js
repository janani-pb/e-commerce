import Review from '../models/Review.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

// @desc    Leave review for a shop
// @route   POST /api/reviews/shop/:shopId
export const createReview = async (req, res) => {
  try {
    const { rating, comment, orderId } = req.body;
    const shopId = req.params.shopId;

    // Verify completed order exists
    const order = await Order.findOne({
      _id: orderId, buyer: req.user._id, seller: shopId, status: 'delivered',
    });
    if (!order) {
      return res.status(400).json({ message: 'You can only review after a completed order' });
    }

    // Check duplicate
    const existing = await Review.findOne({ reviewer: req.user._id, order: orderId });
    if (existing) return res.status(400).json({ message: 'Already reviewed this order' });

    const review = await Review.create({
      reviewer: req.user._id, reviewedShop: shopId, order: orderId, rating, comment,
    });
    await review.populate('reviewer', 'name shopName shopLogo');

    // Update shop average rating
    const allReviews = await Review.find({ reviewedShop: shopId });
    const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await User.findByIdAndUpdate(shopId, {
      averageRating: Math.round(avg * 10) / 10,
      totalReviews: allReviews.length,
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get reviews for a shop
// @route   GET /api/reviews/shop/:shopId
export const getShopReviews = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const reviews = await Review.find({ reviewedShop: req.params.shopId })
      .populate('reviewer', 'name shopName shopLogo')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Review.countDocuments({ reviewedShop: req.params.shopId });
    res.json({ reviews, page: Number(page), totalPages: Math.ceil(total / limit), total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
