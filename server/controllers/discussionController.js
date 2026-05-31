const Discussion = require("../models/Discussion");

// Create Discussion
const createDiscussion = async (
  req,
  res
) => {
  try {
    const { title, description } =
      req.body;

    const discussion =
      await Discussion.create({
        title,
        description,
        createdBy: req.user.id,
      });

    res.status(201).json(
      discussion
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Discussions
const getDiscussions = async (
  req,
  res
) => {
  try {
    const discussions =
      await Discussion.find()
        .populate(
          "createdBy",
          "name email"
        )
        .sort({
          createdAt: -1,
        });

    res.json(discussions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Discussion
const getDiscussionById =
  async (req, res) => {
    try {
      const discussion =
        await Discussion.findById(
          req.params.id
        ).populate(
          "createdBy",
          "name"
        );

      if (!discussion) {
        return res
          .status(404)
          .json({
            message:
              "Discussion Not Found",
          });
      }

      res.json(discussion);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

// Delete Discussion
const deleteDiscussion =
  async (req, res) => {
    try {
      const discussion =
        await Discussion.findById(
          req.params.id
        );

      if (!discussion) {
        return res
          .status(404)
          .json({
            message:
              "Discussion Not Found",
          });
      }

      await discussion.deleteOne();

      res.json({
        message:
          "Discussion Deleted",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

module.exports = {
  createDiscussion,
  getDiscussions,
  getDiscussionById,
  deleteDiscussion,
};