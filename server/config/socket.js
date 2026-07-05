import jwt from 'jsonwebtoken';
import Message from '../models/Message.js';
import Conversation from '../models/Conversation.js';

// Track online users: { userId: socketId }
const onlineUsers = new Map();

export const setupSocket = (io) => {
  // Auth middleware for socket connections
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error('Authentication required'));

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch (err) {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.userId;
    onlineUsers.set(userId, socket.id);
    io.emit('user_online', { userId });
    console.log(`🟢 User connected: ${userId}`);

    // Join a conversation room
    socket.on('join_conversation', (conversationId) => {
      socket.join(conversationId);
    });

    // Leave a conversation room
    socket.on('leave_conversation', (conversationId) => {
      socket.leave(conversationId);
    });

    // Send message
    socket.on('send_message', async (data) => {
      try {
        const { conversationId, text, type = 'text', image, product } = data;

        const message = await Message.create({
          conversation: conversationId,
          sender: userId,
          type,
          text,
          image,
          product,
        });

        const populated = await Message.findById(message._id)
          .populate('sender', 'name shopName shopLogo');

        // Update conversation's last message
        await Conversation.findByIdAndUpdate(conversationId, {
          lastMessage: text || (type === 'image' ? '📷 Image' : '📦 Product'),
          lastMessageAt: new Date(),
          $inc: { [`unreadCount.${getOtherParticipant(conversationId, userId)}`]: 1 },
        });

        // Emit to the conversation room
        io.to(conversationId).emit('new_message', populated);

        // Notify the other user if they're online but not in the room
        const conv = await Conversation.findById(conversationId);
        const otherUserId = conv.participants.find(p => p.toString() !== userId)?.toString();
        if (otherUserId && onlineUsers.has(otherUserId)) {
          io.to(onlineUsers.get(otherUserId)).emit('message_notification', {
            conversationId,
            message: populated,
          });
        }
      } catch (error) {
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Typing indicator
    socket.on('typing', ({ conversationId }) => {
      socket.to(conversationId).emit('user_typing', { userId, conversationId });
    });

    socket.on('stop_typing', ({ conversationId }) => {
      socket.to(conversationId).emit('user_stop_typing', { userId, conversationId });
    });

    // Mark messages as read
    socket.on('mark_read', async ({ conversationId }) => {
      try {
        await Message.updateMany(
          { conversation: conversationId, sender: { $ne: userId }, isRead: false },
          { isRead: true }
        );
        await Conversation.findByIdAndUpdate(conversationId, {
          [`unreadCount.${userId}`]: 0,
        });
        socket.to(conversationId).emit('messages_read', { conversationId, userId });
      } catch (error) {
        console.error('Mark read error:', error);
      }
    });

    // Disconnect
    socket.on('disconnect', () => {
      onlineUsers.delete(userId);
      io.emit('user_offline', { userId });
      console.log(`🔴 User disconnected: ${userId}`);
    });
  });
};

// Helper to get the other participant (simplified)
async function getOtherParticipant(conversationId, currentUserId) {
  const conv = await Conversation.findById(conversationId);
  return conv?.participants.find(p => p.toString() !== currentUserId)?.toString();
}
