import express from 'express';
import { getCategories, createCategory, updateCategory, seedCategories } from '../controllers/categoryController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getCategories);
router.post('/', protect, adminOnly, createCategory);
router.put('/:id', protect, adminOnly, updateCategory);
router.post('/seed', seedCategories);

export default router;
