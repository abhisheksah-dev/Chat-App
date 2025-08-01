// src/components/ChatBox.jsx

import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { Send, User, MessageCircle, MoreVertical, Paperclip, Smile } from 'lucide-react';
import UserList from './UserList'; // Make sure UserList component is imported

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://chat-app-backend-s62h.onrender.com';

// Re-establish the connection to your backend server
const socket = io(BACKEND_URL);

function ChatBox({ username, selectedUser, setSelectedUser }) {
  // State should start empty, not with mock data
  const [users, setUsers] = useState([]);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // **RESTORED:** This effect handles all real-time socket events
  useEffect(() => {
    // Join the chat with the current username
    socket.emit('join', username);

    // Listen for the updated list of online users
    socket.on('userList', (userList) => {
      setUsers(userList.filter((u) => u !== username));
    });

    // Listener for incoming messages from the server
    const handleReceiveMessage = (data) => {
      // Only add the message if the chat window for that user is open
      if (data.sender === selectedUser || data.sender === username) {
        setMessages((prev) => [...prev, data]);
      }
    };

    socket.on('receiveMessage', handleReceiveMessage);

    // Cleanup listeners when the component unmounts to prevent memory leaks
    return () => {
      socket.off('userList');
      socket.off('receiveMessage', handleReceiveMessage);
    };
  }, [selectedUser, username]); // Rerun this effect if the user changes

  // **RESTORED:** This effect fetches message history when you select a new user
  useEffect(() => {
    if (selectedUser) {
      fetch(`http://localhost:3000/api/messages/${username}/${selectedUser}`)
        .then((res) => res.json())
        .then((data) => setMessages(data))
        .catch(err => console.error("Failed to fetch message history:", err));
    } else {
      setMessages([]); // Clear messages when no user is selected
    }
  }, [selectedUser, username]);

  // **FIXED:** The handleSend function now emits to the server
  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim() || !selectedUser) return;

    const msg = {
      sender: username,
      receiver: selectedUser,
      text: text.trim(),
    };

    // Send the message to the server
    socket.emit('sendMessage', msg);
    
    // Clear the input field
    setText('');
    // NOTE: We do NOT add the message to the local state here.
    // We wait for the server to send it back to us via the 'receiveMessage' event.
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <UserList
        users={users}
        selectedUser={selectedUser}
        onSelect={setSelectedUser}
      />

      <div className="flex flex-col flex-1 min-w-0">
        {selectedUser ? (
          <>
            <div className="bg-white border-b border-gray-200/50 px-6 py-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{selectedUser}</h3>
                    <p className="text-sm text-green-500">Online</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200">
                  <MoreVertical className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
              <div className="p-6 space-y-4">
                {messages.map((message) => {
                  const isOwn = message.sender === username;
                  
                  return (
                    <div
                      key={message._id} // Use the unique ID from MongoDB
                      className={`flex items-end gap-2 ${isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isOwn && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-indigo-500 flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-white" />
                        </div>
                      )}
                      
                      <div className={`group max-w-xs lg:max-w-md ${isOwn ? 'order-2' : ''}`}>
                        <div
                          className={`px-4 py-3 rounded-2xl shadow-sm ${
                            isOwn
                              ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-br-md'
                              : 'bg-white text-gray-800 border border-gray-200 rounded-bl-md'
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{message.text}</p>
                        </div>
                        <p className={`text-xs text-gray-400 mt-1 px-1 ${isOwn ? 'text-right' : 'text-left'}`}>
                          {formatTime(message.createdAt)}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <div className="bg-white border-t border-gray-200/50 p-4">
              <form onSubmit={handleSend} className="flex items-end gap-3">
                <div className="flex-1 relative">
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend(e);
                      }
                    }}
                    placeholder="Type your message..."
                    rows="1"
                    className="w-full px-4 py-3 pr-20 bg-gray-100 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none transition-all duration-200"
                    style={{ maxHeight: '120px' }}
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                    <button type="button" className="p-2 hover:bg-gray-200 rounded-full transition-colors duration-200">
                      <Paperclip className="w-4 h-4 text-gray-400" />
                    </button>
                    <button type="button" className="p-2 hover:bg-gray-200 rounded-full transition-colors duration-200">
                      <Smile className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={!text.trim()}
                  className="p-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-md"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
            <div className="text-center max-w-md mx-auto p-8">
              <div className="w-24 h-24 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="w-12 h-12 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Welcome to Chat</h3>
              <p className="text-gray-500 mb-6">Select a user from the sidebar to start your conversation</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatBox;