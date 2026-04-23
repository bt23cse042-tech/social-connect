const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  getUserProfile,
  updateProfile,
  followUser,
  unfollowUser,
  getAllUsers
} = require('../controllers/userController');

const router = express.Router();

router.get('/', getAllUsers);
router.get('/:id', getUserProfile);
router.put('/profile', authenticateToken, updateProfile);
router.post('/:userId/follow', authenticateToken, followUser);
router.post('/:userId/unfollow', authenticateToken, unfollowUser);

module.exports = router;
