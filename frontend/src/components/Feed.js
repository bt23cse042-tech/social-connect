import React, { useState, useEffect } from 'react';
import { postService, userService } from '../services/api';
import '../styles/Feed.css';

function Feed({ currentUser }) {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadFeed();
    loadUsers();
  }, []);

  const loadFeed = async () => {
    try {
      const response = await postService.getFeed();
      setPosts(response.data);
    } catch (err) {
      console.error('Failed to load feed:', err);
    }
  };

  const loadUsers = async () => {
    try {
      const response = await userService.getAllUsers();
      setUsers(response.data.filter(u => u._id !== currentUser.id));
    } catch (err) {
      console.error('Failed to load users:', err);
    }
  };

  const handlePostCreate = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      await postService.createPost(content);
      setContent('');
      loadFeed();
    } catch (err) {
      alert('Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      await postService.likePost(postId);
      loadFeed();
    } catch (err) {
      console.error('Like failed:', err);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await postService.deletePost(postId);
      loadFeed();
    } catch (err) {
      alert('Failed to delete post');
    }
  };

  return (
    <div className="feed-container">
      <div className="feed-main">
        {/* Post Creator */}
        <div className="post-creator">
          <img src={currentUser.avatar} alt="Avatar" className="avatar" />
          <form onSubmit={handlePostCreate} className="post-form">
            <textarea
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="3"
            ></textarea>
            <button type="submit" disabled={loading || !content.trim()}>
              {loading ? 'Posting...' : 'Post'}
            </button>
          </form>
        </div>

        {/* Posts Feed */}
        <div className="posts">
          {posts.map(post => (
            <div key={post._id} className="post">
              <div className="post-header">
                <img src={post.author.avatar} alt="Avatar" className="avatar" />
                <div>
                  <strong>{post.author.username}</strong>
                  <span className="timestamp">{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                {post.author._id === currentUser.id && (
                  <button className="delete-btn" onClick={() => handleDelete(post._id)}>✕</button>
                )}
              </div>
              <p className="post-content">{post.content}</p>
              <div className="post-stats">
                <span>❤️ {post.likes.length} likes</span>
                <span>💬 {post.comments.length} comments</span>
              </div>
              <div className="post-actions">
                <button onClick={() => handleLike(post._id)}>❤️ Like</button>
              </div>
              {post.comments.length > 0 && (
                <div className="comments">
                  {post.comments.map(comment => (
                    <div key={comment._id} className="comment">
                      <strong>{comment.user.username}</strong>: {comment.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Suggested Users */}
      <div className="sidebar">
        <div className="suggested">
          <h3>👥 Suggested Users</h3>
          {users.slice(0, 5).map(user => (
            <div key={user._id} className="user-card">
              <img src={user.avatar} alt="Avatar" />
              <div>
                <strong>{user.username}</strong>
                <p>{user.followers?.length || 0} followers</p>
              </div>
              <button className="follow-btn">Follow</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Feed;
