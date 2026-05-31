import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import DiscussionList from './pages/DiscussionList';
import DiscussionDetails from './pages/DiscussionDetails';
import CreateDiscussion from './pages/CreateDiscussion';
import ChatRoom from './pages/ChatRoom';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/discussions" element={<DiscussionList />} />
          <Route path="/discussions/:id" element={<DiscussionDetails />} />
          <Route path="/create-discussion" element={<CreateDiscussion />} />
          <Route path="/chat/:roomId" element={<ChatRoom />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
