const User = require('../models/User');
const Post = require('../models/Post');

// Get user profile
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate('followers')
      .populate('following')
      .select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const { bio, avatar, username } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { bio, avatar, username },
      { new: true }
    ).select('-password');

    res.json({ message: 'Profile updated', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Follow user
exports.followUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUser = req.user.id;

    if (userId === currentUser) {
      return res.status(400).json({ message: 'Cannot follow yourself' });
    }

    const user = await User.findById(userId);
    const follower = await User.findById(currentUser);

    if (!user || !follower) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!user.followers.includes(currentUser)) {
      user.followers.push(currentUser);
      follower.following.push(userId);
      await user.save();
      await follower.save();
    }

    res.json({ message: 'User followed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Unfollow user
exports.unfollowUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUser = req.user.id;

    const user = await User.findById(userId);
    const follower = await User.findById(currentUser);

    if (!user || !follower) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.followers = user.followers.filter(f => f.toString() !== currentUser);
    follower.following = follower.following.filter(f => f.toString() !== userId);
    await user.save();
    await follower.save();

    res.json({ message: 'User unfollowed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').limit(20);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
