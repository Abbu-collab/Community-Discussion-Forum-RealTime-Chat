import React, { useState } from 'react';

const CreateDiscussion = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Create discussion:', { title, content });
  };

  return (
    <div className="create-discussion-page">
      <h1>Create New Discussion</h1>
      <form onSubmit={handleSubmit} className="discussion-form">
        <div className="form-group">
          <label>Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} rows="8" required></textarea>
        </div>
        <button type="submit" className="btn">Create Discussion</button>
      </form>
    </div>
  );
};

export default CreateDiscussion;
