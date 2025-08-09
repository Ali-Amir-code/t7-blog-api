import { Router } from 'express';
import { createPost, getPosts, getPostById, updatePost, deletePost, likePost } from '../controllers/postController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/multerMiddleware.js';

const router = Router();

router.route('/')
  .post(protect, upload.single('image'), createPost)
  .get(getPosts);

router.route('/:id')
  .get(getPostById)
  .put(protect, updatePost)
  .delete(protect, deletePost);

router.route('/:id/like').put(protect, likePost);

export default router;