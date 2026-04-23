const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  createPost,
  getFeed,
  likePost,
  unlikePost,
  addComment,
  deletePost
} = require('../controllers/postController');

const router = express.Router();

router.post('/', authenticateToken, createPost);
router.get('/', authenticateToken, getFeed);
router.post('/:postId/like', authenticateToken, likePost);
router.post('/:postId/unlike', authenticateToken, unlikePost);
router.post('/:postId/comment', authenticateToken, addComment);
router.delete('/:postId', authenticateToken, deletePost);

module.exports = router;
