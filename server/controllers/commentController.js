const Comment = require("../models/Comment");

// Add Comment
const addComment = async (
  req,
  res
) => {
  try {
    const {
      discussionId,
      content,
    } = req.body;

    const comment =
      await Comment.create({
        discussionId,
        userId: req.user.id,
        content,
      });

    res.status(201).json(
      comment
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Comments
const getComments = async (
  req,
  res
) => {
  try {
    const comments =
      await Comment.find({
        discussionId:
          req.params.discussionId,
      })
        .populate(
          "userId",
          "name"
        )
        .sort({
          createdAt: -1,
        });

    res.json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addComment,
  getComments,
};