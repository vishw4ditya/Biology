import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY // ❗ Move to .env later
});

app.post("/ask", async (req, res) => {
  const { question } = req.body;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: question,
      config: {
        systemInstruction: `You are a helful instructor about biology topics and also give links for that topics. 
        Provide clear and concise explanations suitable for beginners.
        Use examples where appropriate to enhance understanding.
        Answer in markdown format.
        Limit your response to 150 words.
        if the question is unrelated to biology, respond with "I'm here to help with biology-related questions only."
        `,
      }
    });

    res.json({ answer: response.text });
  } catch (error) {
    res.status(500).json({ error: "AI error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});