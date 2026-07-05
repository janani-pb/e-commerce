import express from 'express';
import { getConversations, getMessages, startConversation } from '../controllers/chatController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getConversations);
router.get('/:id/messages', protect, getMessages);
router.post('/start/:userId', protect, startConversation);

export default router;
