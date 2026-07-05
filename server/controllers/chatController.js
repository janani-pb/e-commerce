import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';

// @desc    Get my conversations
// @route   GET /api/conversations
export const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id,
    })
      .populate('participants', 'name shopName shopLogo shopSlug isVerified')
      .populate('product', 'title images slug price')
      .sort('-lastMessageAt');

    // Add unread count for current user
    const formatted = conversations.map(conv => ({
      ...conv.toObject(),
      unread: conv.unreadCount?.get(req.user._id.toString()) || 0,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get messages in a conversation
// @route   GET /api/conversations/:id/messages
export const getMessages = async (req, res) => {
  try {
    const { page = 1, limit = 50 } = req.query;

    const conv = await Conversation.findById(req.params.id);
    if (!conv || !conv.participants.includes(req.user._id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const messages = await Message.find({ conversation: req.params.id })
      .populate('sender', 'name shopName shopLogo')
      .populate('product', 'title images slug price priceType')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit));

    // Mark as read
    await Message.updateMany(
      { conversation: req.params.id, sender: { $ne: req.user._id }, isRead: false },
      { isRead: true }
    );
    conv.unreadCount?.set(req.user._id.toString(), 0);
    await conv.save();

    res.json(messages.reverse());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Start or get existing conversation
// @route   POST /api/conversations/start/:userId
export const startConversation = async (req, res) => {
  try {
    const otherUserId = req.params.userId;
    if (otherUserId === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot chat with yourself' });
    }

    // Check if conversation exists
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, otherUserId] },
    }).populate('participants', 'name shopName shopLogo shopSlug isVerified');

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, otherUserId],
        product: req.body.productId || null,
      });
      await conversation.populate('participants', 'name shopName shopLogo shopSlug isVerified');
    }

    res.json(conversation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
