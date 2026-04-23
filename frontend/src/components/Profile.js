import React, { useState, useEffect } from 'react';
import { userService, postService } from '../services/api';
import '../styles/Profile.css';

function Profile({ userId, currentUser }) {
  const [user, setUser] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    loadUserProfile();
  }, [userId]);

  const loadUserProfile = async () => {
    try {
      const response = await userService.getUserProfile(userId);
      setUser(response.data);
      setIsFollowing(response.data.followers?.includes(currentUser.id));
      setLoading(false);
    } catch (err) {
      console.error('Failed to load profile:', err);
    }
  };

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await userService.unfollowUser(userId);
      } else {
        await userService.followUser(userId);
      }
      setIsFollowing(!isFollowing);
      loadUserProfile();
    } catch (err) {
      alert('Action failed');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <div className="error">User not found</div>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img src={user.avatar} alt="Avatar" className="profile-avatar" />
        <div className="profile-info">
          <h1>{user.username}</h1>
          <p className="bio">{user.bio || 'No bio yet'}</p>
          <div className="stats">
            <span>{userPosts.length} Posts</span>
            <span>{user.followers?.length || 0} Followers</span>
            <span>{user.following?.length || 0} Following</span>
          </div>
          {user._id !== currentUser.id && (
            <button 
              className={`follow-btn ${isFollowing ? 'following' : ''}`}
              onClick={handleFollow}
            >
              {isFollowing ? 'Unfollow' : 'Follow'}
            </button>
          )}
        </div>
      </div>

      <div className="profile-posts">
        <h2>Posts</h2>
        {userPosts.length === 0 ? (
          <p className="no-posts">No posts yet</p>
        ) : (
          userPosts.map(post => (
            <div key={post._id} className="post">
              <p>{post.content}</p>
              <small>{new Date(post.createdAt).toLocaleDateString()}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Profile;
