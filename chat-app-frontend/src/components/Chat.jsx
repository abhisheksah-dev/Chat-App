// src/components/Chat.jsx

import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

// Create socket connection
const socket = io('https://chat-app-backend-s62h.onrender.com'); // Replace with deployed URL later

function Chat() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  // Receive messages
  useEffect(() => {
    socket.on('receiveMessage', (data) => {
      setMessages((prev) => [...prev, { text: data.text, sender: 'other' }]);
    });

    // Cleanup on unmount
    return () => {
      socket.off('receiveMessage');
    };
  }, []);

  // Send message
  const handleSend = (e) => {
    e.preventDefault();

    // Show own message instantly
    setMessages((prev) => [...prev, { text: message, sender: 'me' }]);

    // Send message to backend
    socket.emit('sendMessage', { text: message });

    // Clear input
    setMessage('');
  };

  return (
    <div className="chat-container">
      <h2>💬 Real-Time Chat</h2>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === 'me' ? 'me' : 'other'}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <form onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Chat;
