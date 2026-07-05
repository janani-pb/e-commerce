import express from 'express';
import { getShop, updateMyShop, getNearbyShops, saveSupplier, unsaveSupplier, getSavedSuppliers } from '../controllers/shopController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../config/cloudinary.js';

const router = express.Router();

router.get('/saved', protect, getSavedSuppliers);
router.get('/nearby', protect, getNearbyShops);
router.get('/:slug', getShop);
router.put('/my-shop', protect, upload.single('shopLogo'), updateMyShop);
router.post('/:id/save', protect, saveSupplier);
router.delete('/:id/unsave', protect, unsaveSupplier);

export default router;
