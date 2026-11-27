import cron from "node-cron";
import Post from "../models/Post.js";

// Demo scheduler: due posts become "published" in the app. Replace this
// branch with a platform-specific OAuth publishing adapter for live delivery.
export function startScheduler() {
  cron.schedule("* * * * *", async () => {
    try {
      const due = await Post.find({ status: "scheduled", scheduledAt: { $lte: new Date() } }).limit(50);
      for (const post of due) {
        if (post.publishMode === "demo") {
          post.status = "published";
          post.publishedAt = new Date();
          await post.save();
        } else {
          // Fail safely until a verified platform adapter is configured.
          post.status = "failed";
          post.errorMessage = "No live publishing adapter is configured.";
          await post.save();
        }
      }
    } catch (error) { console.error("Scheduler error:", error.message); }
  });
  console.log("Scheduler started (checks every minute)");
}
