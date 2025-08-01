// src/App.jsx

import React, { useState } from 'react';
import Login from './components/Login';
import ChatBox from './components/ChatBox';

function App() {
  const [username, setUsername] = useState('');
  const [selectedUser, setSelectedUser] = useState('');

  if (!username) {
    return <Login onLogin={setUsername} />;
  }

  return (
    <div className="App">
      <ChatBox
        username={username}
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
      />
    </div>
  );
}

export default App;