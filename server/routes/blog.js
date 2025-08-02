const router = require("express").Router();
const Blog = require("../models/blog");
const auth = require("../middleware/Auth");

router.post("/", auth, async (req, res) => {
  const { title, content, category } = req.body;
  try {
    const blog = new Blog({ title, content, category, author: req.user.id });
    await blog.save();
    res.json(blog);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

router.get("/", async (req, res) => {
  const { category, search } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (search) filter.title = { $regex: search, $options: "i" };
  const blogs = await Blog.find(filter).populate("author", "username");
  res.json(blogs);
});

router.put("/:id", auth, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (blog.author.toString() !== req.user.id)
    return res.status(403).json({ msg: "Not your blog" });

  const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete("/:id", auth, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (blog.author.toString() !== req.user.id)
    return res.status(403).json({ msg: "Not your blog" });

  await blog.remove();
  res.json({ msg: "Blog deleted" });
});

module.exports = router;
