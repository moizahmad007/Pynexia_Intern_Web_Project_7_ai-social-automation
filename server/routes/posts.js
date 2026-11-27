import { Router } from "express";
import Post from "../models/Post.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res) => {
  const posts = await Post.find({ user: req.userId }).sort({ scheduledAt: 1, createdAt: -1 }).limit(300);
  res.json({ posts });
});

router.post("/", async (req, res) => {
  const { title, content, hashtags = [], platform = "Instagram", status = "draft", scheduledAt, publishMode = "demo" } = req.body;
  if (!content?.trim()) return res.status(400).json({ message: "Post content is required" });
  if (!["draft", "scheduled"].includes(status)) return res.status(400).json({ message: "Invalid initial status" });
  if (status === "scheduled" && (!scheduledAt || new Date(scheduledAt) <= new Date()))
    return res.status(400).json({ message: "Choose a future date and time" });
  const post = await Post.create({ user: req.userId, title, content, hashtags, platform, status, scheduledAt: scheduledAt || null, publishMode });
  res.status(201).json({ post });
});

router.patch("/:id", async (req, res) => {
  const allowed = ["title", "content", "hashtags", "platform", "status", "scheduledAt"];
  const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const post = await Post.findOneAndUpdate({ _id: req.params.id, user: req.userId }, { $set: update }, { new: true, runValidators: true });
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json({ post });
});

router.delete("/:id", async (req, res) => {
  const post = await Post.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json({ message: "Post deleted" });
});

router.get("/stats/summary", async (req, res) => {
  const [total, scheduled, published, drafts] = await Promise.all([
    Post.countDocuments({ user: req.userId }),
    Post.countDocuments({ user: req.userId, status: "scheduled" }),
    Post.countDocuments({ user: req.userId, status: "published" }),
    Post.countDocuments({ user: req.userId, status: "draft" })
  ]);
  res.json({ total, scheduled, published, drafts });
});
export default router;
