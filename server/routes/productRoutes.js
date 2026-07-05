import express from 'express';
import { createProduct, getFeed, getProduct, getShopProducts, getMyProducts, updateProduct, deleteProduct, searchProducts } from '../controllers/productController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../config/cloudinary.js';

const router = express.Router();

router.get('/feed', getFeed);
router.get('/search', searchProducts);
router.get('/my-products', protect, getMyProducts);
router.get('/shop/:shopId', getShopProducts);
router.get('/:slug', getProduct);
router.post('/', protect, upload.array('images', 5), createProduct);
router.put('/:id', protect, upload.array('images', 5), updateProduct);
router.delete('/:id', protect, deleteProduct);

export default router;
