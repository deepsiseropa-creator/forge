import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

// =========================
// MIDDLEWARE
// =========================
app.use(cors());
app.use(express.json());

// =========================
// OPENAI CLIENT
// =========================
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// =========================
// HEALTH CHECK ROUTE
// =========================
app.get("/", (req, res) => {
  res.send("Study Buddy AI Server is running 🚀");
});

// =========================
// AI ROUTE
// =========================
app.post("/api/ai", async (req, res) => {
  try {
    const { type, input } = req.body;

    // Validate input
    if (!input || input.trim() === "") {
      return res.status(400).json({ error: "Input is required" });
    }

    // Default prompt
    let systemPrompt = "You are a helpful study assistant for students.";

    // Adjust behavior based on type
    if (type === "explain") {
      systemPrompt = "Explain the topic in a simple way with real-life examples.";
    } 
    else if (type === "summarize") {
      systemPrompt = "Summarize the content into short exam-ready bullet points.";
    } 
    else if (type === "plan") {
      systemPrompt = "Create a structured daily study plan with time slots and priorities.";
    }

    // Call OpenAI
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: input }
      ]
    });

    const result = response.choices?.[0]?.message?.content;

    if (!result) {
      return res.status(500).json({ error: "No response from AI" });
    }

    res.json({ result });

  } catch (error) {
    console.error("AI ERROR:", error);

    res.status(500).json({
      error: "AI request failed. Check server logs."
    });
  }
});

// =========================
// START SERVER
// =========================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});