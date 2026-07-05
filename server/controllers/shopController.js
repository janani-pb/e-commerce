import User from '../models/User.js';

// @desc    Get shop by slug (public profile)
// @route   GET /api/shops/:slug
export const getShop = async (req, res) => {
  try {
    const shop = await User.findOne({ shopSlug: req.params.slug })
      .select('-password -refreshToken -savedSuppliers');
    if (!shop) return res.status(404).json({ message: 'Shop not found' });
    res.json(shop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update my shop
// @route   PUT /api/shops/my-shop
export const updateMyShop = async (req, res) => {
  try {
    const allowed = [
      'shopName', 'shopDescription', 'businessCategories', 'gstNumber',
      'address', 'location', 'preferredLanguage',
    ];
    const updates = {};
    allowed.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    // Handle logo/banner uploads
    if (req.files) {
      if (req.files.shopLogo) updates.shopLogo = req.files.shopLogo[0].path;
      if (req.files.shopBanner) updates.shopBanner = req.files.shopBanner[0].path;
    }
    if (req.file) updates.shopLogo = req.file.path;

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true, runValidators: true,
    }).select('-password -refreshToken');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get nearby shops
// @route   GET /api/shops/nearby?lat=&lng=&radius=50
export const getNearbyShops = async (req, res) => {
  try {
    const { lat, lng, radius = 50, category } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ message: 'Latitude and longitude required' });
    }

    const radiusInMeters = Number(radius) * 1000;
    const filter = {
      _id: { $ne: req.user._id },
      isBanned: false,
      location: {
        $nearSphere: {
          $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
          $maxDistance: radiusInMeters,
        },
      },
    };
    if (category) filter.businessCategories = category;

    const shops = await User.find(filter)
      .select('name shopName shopSlug shopLogo isVerified averageRating totalReviews address businessCategories location')
      .limit(50);

    res.json(shops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Save a supplier
// @route   POST /api/shops/:id/save
export const saveSupplier = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user.savedSuppliers.includes(req.params.id)) {
      return res.status(400).json({ message: 'Already saved' });
    }
    user.savedSuppliers.push(req.params.id);
    await user.save();
    res.json({ message: 'Supplier saved' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove saved supplier
// @route   DELETE /api/shops/:id/unsave
export const unsaveSupplier = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { savedSuppliers: req.params.id },
    });
    res.json({ message: 'Supplier removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get saved suppliers
// @route   GET /api/shops/saved
export const getSavedSuppliers = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('savedSuppliers', 'name shopName shopSlug shopLogo isVerified averageRating address businessCategories');
    res.json(user.savedSuppliers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
