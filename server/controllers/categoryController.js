import Category from '../models/Category.js';

// @desc    Get all active categories
// @route   GET /api/categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).sort('sortOrder');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create category (admin)
// @route   POST /api/categories
export const createCategory = async (req, res) => {
  try {
    const { name, icon, parentCategory, sortOrder } = req.body;
    const slug = name.en.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const category = await Category.create({ name, slug, icon, parentCategory, sortOrder });
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update category (admin)
// @route   PUT /api/categories/:id
export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Seed default categories
// @route   POST /api/categories/seed
export const seedCategories = async (req, res) => {
  try {
    const count = await Category.countDocuments();
    if (count > 0) return res.json({ message: 'Categories already seeded' });

    const defaults = [
      { name: { en: 'Textiles & Fabrics', ta: 'ஜவுளி & துணிகள்', hi: 'कपड़ा और कपड़े' }, icon: '🧵', sortOrder: 1 },
      { name: { en: 'Electronics', ta: 'மின்னணுவியல்', hi: 'इलेक्ट्रॉनिक्स' }, icon: '📱', sortOrder: 2 },
      { name: { en: 'Groceries & FMCG', ta: 'மளிகை & FMCG', hi: 'किराना और FMCG' }, icon: '🛒', sortOrder: 3 },
      { name: { en: 'Hardware & Tools', ta: 'வன்பொருள் & கருவிகள்', hi: 'हार्डवेयर और उपकरण' }, icon: '🔧', sortOrder: 4 },
      { name: { en: 'Cosmetics & Beauty', ta: 'அழகுசாதனம்', hi: 'सौंदर्य प्रसाधन' }, icon: '💄', sortOrder: 5 },
      { name: { en: 'Auto Parts', ta: 'வாகன உதிரிபாகங்கள்', hi: 'ऑटो पार्ट्स' }, icon: '🚗', sortOrder: 6 },
      { name: { en: 'Stationery & Office', ta: 'எழுதுபொருள்', hi: 'स्टेशनरी' }, icon: '📎', sortOrder: 7 },
      { name: { en: 'Building Materials', ta: 'கட்டுமான பொருட்கள்', hi: 'निर्माण सामग्री' }, icon: '🧱', sortOrder: 8 },
      { name: { en: 'Agriculture', ta: 'விவசாயம்', hi: 'कृषि' }, icon: '🌾', sortOrder: 9 },
      { name: { en: 'Fashion & Apparel', ta: 'ஆடை & நாகரிகம்', hi: 'फैशन और परिधान' }, icon: '👔', sortOrder: 10 },
      { name: { en: 'Food & Bakery', ta: 'உணவு & பேக்கரி', hi: 'खाद्य और बेकरी' }, icon: '🍞', sortOrder: 11 },
      { name: { en: 'Furniture', ta: 'மரச்சாமான்', hi: 'फर्नीचर' }, icon: '🪑', sortOrder: 12 },
      { name: { en: 'Medical Supplies', ta: 'மருத்துவ பொருட்கள்', hi: 'चिकित्सा आपूर्ति' }, icon: '💊', sortOrder: 13 },
      { name: { en: 'Plastics & Packaging', ta: 'பிளாஸ்டிக் & பேக்கேஜிங்', hi: 'प्लास्टिक और पैकेजिंग' }, icon: '📦', sortOrder: 14 },
      { name: { en: 'Other', ta: 'மற்றவை', hi: 'अन्य' }, icon: '🏷️', sortOrder: 99 },
    ];

    const slugged = defaults.map(c => ({
      ...c,
      slug: c.name.en.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
    }));

    await Category.insertMany(slugged);
    res.status(201).json({ message: `Seeded ${slugged.length} categories` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
