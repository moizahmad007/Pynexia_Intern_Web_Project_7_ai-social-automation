import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { generateContent } from "../services/aiService.js";

const router = Router();
router.post("/generate", requireAuth, async (req, res) => {
  try {
    const result = await generateContent(req.body);
    res.json(result);
  } catch (error) { res.status(400).json({ message: error.message || "Content generation failed" }); }
});
export default router;
