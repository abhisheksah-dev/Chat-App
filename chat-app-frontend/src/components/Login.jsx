import React, { useState, useEffect, useRef } from 'react';
import { Send, Users, MessageCircle, User, Search, Smile, Paperclip, MoreVertical } from 'lucide-react';

// Mock socket for demo
const mockSocket = {
  on: () => {},
  off: () => {},
  emit: () => {}
};

// Login Component
function Login({ onLogin }) {
  const [input, setInput] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onLogin(input.trim());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 opacity-10 animate-pulse delay-500"></div>
      </div>
      
      <div className="relative w-full max-w-md">
        {/* Glass morphism card */}
        <div className="backdrop-blur-lg bg-white/10 p-8 rounded-3xl shadow-2xl border border-white/20">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome</h1>
            <p className="text-white/70">Join the conversation</p>
          </div>
          
          <div onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your username"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent backdrop-blur-sm transition-all duration-300"
              />
            </div>
            
            <button
              onClick={handleLogin}
              className="w-full py-4 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              Start Chatting
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;