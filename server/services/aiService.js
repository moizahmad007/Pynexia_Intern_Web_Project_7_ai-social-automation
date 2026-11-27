const demoCopy = ({ topic, platform, tone, keywords }) => {
  const cleanTopic = topic.trim();
  return {
    caption: `✨ ${cleanTopic}\n\nBig ideas start with small steps. Discover something new, make it yours, and share the experience. ${keywords ? `Keep an eye out for ${keywords}.` : ""}\n\nWhat do you think? Let us know below!`,
    hashtags: ["#SocialMedia", "#ContentCreation", "#Innovation", `#${cleanTopic.replace(/[^a-z0-9]/gi, "")}`],
    ideas: [
      `A behind-the-scenes look at ${cleanTopic}`,
      `Three things your audience should know about ${cleanTopic}`,
      `A customer question answered: ${cleanTopic}`
    ],
    mode: "demo",
    note: "Demo copy: configure AI_API_KEY on the server for live AI generation."
  };
};

export async function generateContent(input) {
  const { topic, platform = "Instagram", tone = "Friendly", keywords = "" } = input;
  if (!topic?.trim()) throw new Error("Please enter a topic");
  if (!process.env.AI_API_KEY) return demoCopy({ topic, platform, tone, keywords });

  const response = await fetch(process.env.AI_API_URL || "https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.AI_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.AI_MODEL || "gpt-4o-mini",
      temperature: 0.8,
      messages: [
        { role: "system", content: "You are a helpful social media copywriter. Return valid JSON only with keys caption (string), hashtags (array of strings), ideas (array of three strings). Avoid unsupported factual claims." },
        { role: "user", content: `Create content for ${platform}. Topic: ${topic}. Tone: ${tone}. Keywords: ${keywords}.` }
      ],
      response_format: { type: "json_object" }
    })
  });
  if (!response.ok) throw new Error(`AI provider returned ${response.status}`);
  const data = await response.json();
  const raw = data.choices?.[0]?.message?.content;
  if (!raw) throw new Error("AI provider returned an empty response");
  return { ...JSON.parse(raw), mode: "live" };
}
