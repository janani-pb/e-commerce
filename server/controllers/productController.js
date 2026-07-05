import Product from '../models/Product.js';
import ApiFeatures from '../utils/apiFeatures.js';

// @desc    Create product listing
// @route   POST /api/products
export const createProduct = async (req, res) => {
  try {
    const productData = { ...req.body, seller: req.user._id };

    // Handle uploaded images
    if (req.files?.length) {
      productData.images = req.files.map(f => f.path);
    }

    // Parse specifications if sent as string
    if (typeof productData.specifications === 'string') {
      productData.specifications = JSON.parse(productData.specifications);
    }
    if (typeof productData.deliveryOptions === 'string') {
      productData.deliveryOptions = JSON.parse(productData.deliveryOptions);
    }
    if (typeof productData.tags === 'string') {
      productData.tags = productData.tags.split(',').map(t => t.trim());
    }

    const product = await Product.create(productData);
    await product.populate('seller', 'name shopName shopLogo shopSlug isVerified address');

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get new arrivals feed
// @route   GET /api/products/feed
export const getFeed = async (req, res) => {
  try {
    const filter = { isActive: true };

    if (req.query.category) filter.category = req.query.category;
    if (req.query.city) filter['seller'] = undefined; // Will filter after populate

    const features = new ApiFeatures(
      Product.find(filter).populate('seller', 'name shopName shopLogo shopSlug isVerified address location averageRating'),
      req.query
    ).search().sort().paginate();

    let products = await features.query;

    // Filter by city if specified (post-populate filter)
    if (req.query.city) {
      products = products.filter(p => 
        p.seller?.address?.city?.toLowerCase() === req.query.city.toLowerCase()
      );
    }

    // Filter by state
    if (req.query.state) {
      products = products.filter(p => 
        p.seller?.address?.state?.toLowerCase() === req.query.state.toLowerCase()
      );
    }

    const total = await Product.countDocuments(filter);

    res.json({
      products,
      page: features.page,
      totalPages: Math.ceil(total / features.limit),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get product by slug
// @route   GET /api/products/:slug
export const getProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug })
      .populate('seller', 'name shopName shopLogo shopSlug shopDescription isVerified address location averageRating totalReviews businessCategories');

    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Increment views
    product.views += 1;
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get products by shop
// @route   GET /api/products/shop/:shopId
export const getShopProducts = async (req, res) => {
  try {
    const features = new ApiFeatures(
      Product.find({ seller: req.params.shopId, isActive: true }),
      req.query
    ).sort().paginate();

    const products = await features.query;
    const total = await Product.countDocuments({ seller: req.params.shopId, isActive: true });

    res.json({
      products,
      page: features.page,
      totalPages: Math.ceil(total / features.limit),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my products
// @route   GET /api/products/my-products
export const getMyProducts = async (req, res) => {
  try {
    const features = new ApiFeatures(
      Product.find({ seller: req.user._id }),
      req.query
    ).sort().paginate();

    const products = await features.query;
    const total = await Product.countDocuments({ seller: req.user._id });

    res.json({
      products,
      page: features.page,
      totalPages: Math.ceil(total / features.limit),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this product' });
    }

    // Handle new images
    if (req.files?.length) {
      const newImages = req.files.map(f => f.path);
      req.body.images = [...(product.images || []), ...newImages];
    }

    if (typeof req.body.specifications === 'string') {
      req.body.specifications = JSON.parse(req.body.specifications);
    }
    if (typeof req.body.deliveryOptions === 'string') {
      req.body.deliveryOptions = JSON.parse(req.body.deliveryOptions);
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).populate('seller', 'name shopName shopLogo shopSlug isVerified address');

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search products
// @route   GET /api/products/search
export const searchProducts = async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice, city, sort: sortBy } = req.query;

    const filter = { isActive: true };
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let query = Product.find(filter)
      .populate('seller', 'name shopName shopLogo shopSlug isVerified address location');

    if (q) {
      query = Product.find({ ...filter, $text: { $search: q } })
        .populate('seller', 'name shopName shopLogo shopSlug isVerified address location');
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    let sortOption = '-createdAt';
    if (sortBy === 'price_asc') sortOption = 'price';
    if (sortBy === 'price_desc') sortOption = '-price';
    if (sortBy === 'popular') sortOption = '-views';

    let products = await query.sort(sortOption).skip((page - 1) * limit).limit(limit);

    if (city) {
      products = products.filter(p =>
        p.seller?.address?.city?.toLowerCase().includes(city.toLowerCase())
      );
    }

    res.json({ products, page });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
