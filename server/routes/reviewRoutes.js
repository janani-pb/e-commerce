import express from 'express';
import { createReview, getShopReviews } from '../controllers/reviewController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/shop/:shopId', protect, createReview);
router.get('/shop/:shopId', getShopReviews);

export default router;
