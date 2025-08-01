// server.js

import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';
import connectDB from './config/db.js';
import Message from './models/Message.js';

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

const users = {}; // Map: username -> socket.id

// ⚡ Socket.IO Logic
io.on('connection', (socket) => {
  console.log('✅ New client connected:', socket.id);

  // Handle user joining
  socket.on('join', (username) => {
    users[username] = socket.id;
    socket.username = username;
    console.log(`${username} joined`);
    io.emit('userList', Object.keys(users)); // send updated user list to all
  });

  // Handle incoming messages
  socket.on('sendMessage', async ({ sender, receiver, text }) => {
    const newMessage = new Message({ sender, receiver, text });
    await newMessage.save();

    // Send to receiver only
    const targetSocket = users[receiver];
    if (targetSocket) {
      io.to(targetSocket).emit('receiveMessage', { sender, text });
    }

    // Optional: echo message back to sender
    socket.emit('receiveMessage', { sender, text });
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    const username = socket.username;
    delete users[username];
    io.emit('userList', Object.keys(users)); // update all clients
    console.log('❌ Disconnected:', socket.id);
  });
});

// Express route to fetch old messages (chat history)
app.get('/api/messages/:user1/:user2', async (req, res) => {
  const { user1, user2 } = req.params;

  const messages = await Message.find({
    $or: [
      { sender: user1, receiver: user2 },
      { sender: user2, receiver: user1 },
    ],
  }).sort({ createdAt: 1 });

  res.json(messages);
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
