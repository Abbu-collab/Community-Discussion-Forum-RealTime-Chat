import React from 'react';

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <h1>Welcome to Community Forum</h1>
      <p>Join discussions, share ideas, and connect with others</p>
      <div className="dashboard-cards">
        <div className="card">
          <h2>Discussions</h2>
          <p>Browse and participate in discussions</p>
        </div>
        <div className="card">
          <h2>Real-time Chat</h2>
          <p>Connect with community members instantly</p>
        </div>
        <div className="card">
          <h2>Share Ideas</h2>
          <p>Start new discussions and share your thoughts</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
