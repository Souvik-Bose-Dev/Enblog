const router = require("express").Router();
const Blog = require("../models/blog");
const User = require("../models/User");

router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  const blogs = await Blog.find({ author: req.params.id });
  res.json({ user, blogs });
});

module.exports = router;
