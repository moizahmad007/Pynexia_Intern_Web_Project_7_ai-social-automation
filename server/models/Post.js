import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, trim: true, maxlength: 120, default: "Untitled post" },
  content: { type: String, required: true, maxlength: 5000 },
  hashtags: [{ type: String, maxlength: 80 }],
  platform: { type: String, enum: ["Instagram", "Facebook", "LinkedIn", "X", "TikTok"], default: "Instagram" },
  status: { type: String, enum: ["draft", "scheduled", "published", "failed"], default: "draft", index: true },
  scheduledAt: { type: Date, default: null, index: true },
  publishedAt: { type: Date, default: null },
  publishMode: { type: String, enum: ["demo", "live"], default: "demo" },
  errorMessage: { type: String, default: "" }
}, { timestamps: true });

postSchema.index({ status: 1, scheduledAt: 1 });
export default mongoose.model("Post", postSchema);
