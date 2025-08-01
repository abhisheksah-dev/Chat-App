import React, { useState, useEffect, useRef } from "react";
import {
  Send,
  Users,
  MessageCircle,
  User,
  Search,
  Smile,
  Paperclip,
  MoreVertical,
} from "lucide-react";

function UserList({ users, selectedUser, onSelect }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = users.filter((user) =>
    user.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-80 bg-gradient-to-b from-gray-50 to-white border-r border-gray-200/50 flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-200/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <h2 className="text-lg font-semibold text-gray-800">Online Users</h2>
          <span className="ml-auto bg-purple-100 text-purple-600 text-xs font-medium px-2 py-1 rounded-full">
            {users.length}
          </span>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-3 space-y-1">
          {filteredUsers.map((user) => (
            <div
              key={user}
              onClick={() => onSelect(user)}
              className={`group flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all duration-200 ${
                user === selectedUser
                  ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg transform scale-105"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              <div
                className={`relative flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                  user === selectedUser
                    ? "bg-white/20"
                    : "bg-gradient-to-r from-purple-400 to-indigo-500"
                }`}
              >
                <User
                  className={`w-5 h-5 ${
                    user === selectedUser ? "text-white" : "text-white"
                  }`}
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className={`font-medium truncate ${
                    user === selectedUser ? "text-white" : "text-gray-900"
                  }`}
                >
                  {user}
                </p>
                <p
                  className={`text-sm truncate ${
                    user === selectedUser ? "text-white/70" : "text-green-500"
                  }`}
                >
                  Online
                </p>
              </div>
            </div>
          ))}

          {filteredUsers.length === 0 && users.length > 0 && (
            <div className="text-center py-8 text-gray-500">
              <Search className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p>No users found</p>
            </div>
          )}

          {users.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="font-medium">No users online</p>
              <p className="text-sm text-gray-400 mt-1">
                Waiting for others to join...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserList;
