import React from 'react';

const DiscussionList = () => {
  const discussions = [
    { id: 1, title: 'Getting Started with React', author: 'John Doe', replies: 5 },
    { id: 2, title: 'Best Practices for Node.js', author: 'Jane Smith', replies: 8 },
    { id: 3, title: 'MongoDB Tips and Tricks', author: 'Bob Johnson', replies: 3 },
  ];

  return (
    <div className="discussion-list-page">
      <h1>Discussions</h1>
      <div className="discussions-container">
        {discussions.map((discussion) => (
          <div key={discussion.id} className="discussion-item">
            <h3>{discussion.title}</h3>
            <p>By {discussion.author}</p>
            <p className="replies">{discussion.replies} replies</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiscussionList;
