import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Proxy Endpoint
  app.post("/api/ai/generate", async (req, res) => {
    const { provider, model, prompt, apiKey, systemInstruction } = req.body;

    try {
      if (provider === "gemini") {
        // Gemini is handled client-side usually, but we can proxy it too
        // For now, let's assume we handle other providers here
        return res.status(400).json({ error: "Gemini should be handled client-side for better streaming" });
      }

      // Example for Groq/OpenAI compatible APIs
      const response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: model || "llama3-8b-8192",
          messages: [
            { role: "system", content: systemInstruction || "You are a helpful coding assistant." },
            { role: "user", content: prompt }
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
        }
      );

      res.json(response.data);
    } catch (error: any) {
      console.error("AI Proxy Error:", error.response?.data || error.message);
      res.status(500).json({ error: error.response?.data || "Internal Server Error" });
    }
  });

  // GitHub Integration Placeholder
  app.get("/api/github/auth", (req, res) => {
    // Redirect to GitHub OAuth
    const clientId = process.env.GITHUB_CLIENT_ID;
    const redirectUri = `${process.env.APP_URL}/api/github/callback`;
    res.json({ url: `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=repo,workflow` });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
