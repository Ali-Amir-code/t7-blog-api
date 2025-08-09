import Comment from '../models/Comment.js';

const addComment = async (req, res) => {
  const { content } = req.body;
  const { postId } = req.params;
  const comment = new Comment({
    content,
    author: req.user._id,
    post: postId,
  });
  const createdComment = await comment.save();
  res.status(201).json(createdComment);
};

const getCommentsForPost = async (req, res) => {
  const pageSize = 10;
  const page = Number(req.query.pageNumber) || 1;
  const { postId } = req.params;
  const count = await Comment.countDocuments({ post: postId });
  const comments = await Comment.find({ post: postId })
    .sort({ createdAt: -1 })
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .populate('author', 'username');
  res.json({ comments, page, pages: Math.ceil(count / pageSize) });
};

const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (comment && comment.author.toString() === req.user._id.toString()) {
    await Comment.deleteOne({ _id: comment._id });
    res.json({ message: 'Comment removed' });
  } else {
    res.status(404).json({ message: 'Comment not found or unauthorized' });
  }
};

export { addComment, getCommentsForPost, deleteComment };