// models/Message.js

import mongoose from 'mongoose';

// Schema defines how a message should look
const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: String,
      required: true,
    },
    receiver: {
      type: String, // Optional for room-based chat
      default: 'public', // fallback receiver for global chat
    },
    text: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // auto adds createdAt and updatedAt
  }
);

// Create model
const Message = mongoose.model('Message', messageSchema);

export default Message;
