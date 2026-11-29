
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const Message = require('../models/Message');

const configureSocket = (io) => {
  // Authenticate every socket connection.
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error('Authentication required.'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await User.findById(decoded.id).select('_id name');

      if (!user) {
        return next(new Error('User not found.'));
      }

      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Invalid or expired token.'));
    }
  });

  io.on('connection', (socket) => {
    const senderId = socket.user._id.toString();
    const senderRoom = `user:${senderId}`;

    socket.join(senderRoom);

    console.log(`${socket.user.name} connected`);

    // Send a message to another user.
    socket.on('message:send', async (data, acknowledge) => {
      try {
        const { recipientId, content } = data || {};

        if (!mongoose.Types.ObjectId.isValid(recipientId)) {
          throw new Error('Invalid recipient.');
        }

        if (recipientId === senderId) {
          throw new Error('You cannot message yourself.');
        }

        if (
          typeof content !== 'string' ||
          !content.trim() ||
          content.trim().length > 2000
        ) {
          throw new Error('Message must be between 1 and 2000 characters.');
        }

        const recipient = await User.findById(recipientId).select('_id name');

        if (!recipient) {
          throw new Error('Recipient not found.');
        }

        // Save before notifying either user.
        const message = await Message.create({
          sender: senderId,
          recipient: recipientId,
          content: content.trim(),
        });

        const messageData = {
          id: message._id,
          sender: {
            id: senderId,
            name: socket.user.name,
          },
          recipient: {
            id: recipientId,
            name: recipient.name,
          },
          content: message.content,
          read: message.read,
          createdAt: message.createdAt,
        };

        const recipientRoom = `user:${recipientId}`;

        // Deliver the message to the recipient.
        io.to(recipientRoom).emit('message:new', messageData);

        // Send a targeted notification to the recipient.
        io.to(recipientRoom).emit('notification:new', {
          message: `New message from ${socket.user.name}`,
          senderId,
          senderName: socket.user.name,
        });

        // Update the sender's other connected sessions too.
        io.to(senderRoom).emit('message:new', messageData);

        if (typeof acknowledge === 'function') {
          acknowledge({
            success: true,
            message: messageData,
          });
        }
      } catch (error) {
        if (typeof acknowledge === 'function') {
          acknowledge({
            success: false,
            error: error.message || 'Failed to send message.',
          });
        }
      }
    });

    socket.on('disconnect', () => {
      console.log(`${socket.user.name} disconnected`);
    });
  });
};

module.exports = configureSocket;
    