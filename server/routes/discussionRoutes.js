const express =
  require("express");

const router =
  express.Router();

const authMiddleware =
  require(
    "../middleware/authMiddleware"
  );

const {
  createDiscussion,
  getDiscussions,
  getDiscussionById,
  deleteDiscussion,
} = require(
  "../controllers/discussionController"
);

router.get(
  "/",
  getDiscussions
);

router.get(
  "/:id",
  getDiscussionById
);

router.post(
  "/",
  authMiddleware,
  createDiscussion
);

router.delete(
  "/:id",
  authMiddleware,
  deleteDiscussion
);

module.exports = router;