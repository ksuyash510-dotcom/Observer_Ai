import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.OPENAI_API_KEY;

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",   // 🔑 SAFE & ENABLED
          messages: [
            {
              role: "system",
              content:
                "You are a calm, observant presence that subtly comments on the user's behavior and tone."
            },
            {
              role: "user",
              content: userMessage
            }
          ],
          temperature: 0.9
        })
      }
    );

    const data = await response.json();

    // 🔍 LOG EVERYTHING (THIS IS IMPORTANT)
    console.log("RAW OPENAI RESPONSE:");
    console.log(JSON.stringify(data, null, 2));

    if (data.error) {
      return res.json({
        reply: "The Observer encountered an internal disturbance."
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    res.json({
      reply: reply || "The Observer watches quietly."
    });

  } catch (err) {
    console.error("SERVER ERROR:", err);
    res.json({ reply: "The Observer faltered." });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
