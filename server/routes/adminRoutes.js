import express from 'express';
import { getUsers, verifyShop, toggleBan, getStats } from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, adminOnly);
router.get('/users', getUsers);
router.put('/users/:id/verify', verifyShop);
router.put('/users/:id/ban', toggleBan);
router.get('/stats', getStats);

export default router;
