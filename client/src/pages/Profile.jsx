import React from 'react';

const Profile = () => {
  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1>User Profile</h1>
        <div className="profile-info">
          <div className="profile-header">
            <div className="avatar">👤</div>
            <div>
              <h2>John Doe</h2>
              <p>john@example.com</p>
            </div>
          </div>
          <div className="profile-stats">
            <div className="stat">
              <h3>10</h3>
              <p>Discussions</p>
            </div>
            <div className="stat">
              <h3>25</h3>
              <p>Comments</p>
            </div>
            <div className="stat">
              <h3>50</h3>
              <p>Messages</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
