import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const ChatRoom = () => {
  const { roomId } = useParams();
  const [messages, setMessages] = useState([
    { id: 1, user: 'User1', text: 'Hello everyone!' },
    { id: 2, user: 'User2', text: 'Hi! How is everyone?' },
  ]);
  const [input, setInput] = useState('');

  const handleSendMessage = () => {
    if (input.trim()) {
      setMessages([...messages, { id: messages.length + 1, user: 'You', text: input }]);
      setInput('');
    }
  };

  return (
    <div className="chat-room-page">
      <h1>Chat Room - {roomId}</h1>
      <div className="messages-container">
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <strong>{msg.user}:</strong> {msg.text}
          </div>
        ))}
      </div>
      <div className="input-area">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message..." />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  );
};

export default ChatRoom;
