import { Router } from 'express';
import { addComment, getCommentsForPost, deleteComment } from '../controllers/commentController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = Router();

router.route('/:postId')
  .post(protect, addComment)
  .get(getCommentsForPost);

router.route('/:id')
  .delete(protect, deleteComment);

export default router;