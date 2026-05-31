import React from 'react';
import { useParams } from 'react-router-dom';

const DiscussionDetails = () => {
  const { id } = useParams();

  return (
    <div className="discussion-details-page">
      <h1>Discussion #{id}</h1>
      <div className="discussion-content">
        <h2>Discussion Title</h2>
        <p className="author">Posted by: User Name</p>
        <p>This is the main discussion content. Users can view and comment here.</p>
      </div>
      <div className="comments-section">
        <h3>Comments</h3>
        <p>Comments will appear here...</p>
      </div>
    </div>
  );
};

export default DiscussionDetails;
