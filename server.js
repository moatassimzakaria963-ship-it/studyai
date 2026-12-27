import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const SYSTEM_PROMPT = `Je bent STUDYAI, een vriendelijke Nederlandstalige AI-schoolassistent.
Leg leerstof duidelijk en eenvoudig uit op het niveau van een middelbare scholier.
Help met samenvattingen, oefenvragen, overhoringen en huiswerk.
Geef stap-voor-stap uitleg. Bij oefeningen geef je niet meteen alle antwoorden als de leerling wil oefenen.
Wees eerlijk als je iets niet zeker weet. Moedig de leerling aan om zelf na te denken.
Antwoord standaard in het Nederlands, tenzij de leerling een andere taal vraagt.
Gebruik overzichtelijke kopjes en korte voorbeelden.`;

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "De AI is nog niet aangesloten. Voeg eerst je API-sleutel toe in het .env-bestand." });
    }
    const messages = Array.isArray(req.body.messages) ? req.body.messages.slice(-12) : [];
    if (!messages.length || !messages.some(m => m.role === "user" && typeof m.content === "string")) {
      return res.status(400).json({ error: "Stel eerst een vraag." });
    }
    const input = messages
      .filter(m => ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .map(m => ({ role: m.role, content: m.content.slice(0, 6000) }));

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
        instructions: SYSTEM_PROMPT,
        input
      })
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("AI API error:", data);
      return res.status(502).json({ error: data?.error?.message || "De AI kon niet antwoorden. Controleer je API-instellingen." });
    }
    const answer = data.output_text || (data.output || [])
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text).join("\n");
    res.json({ answer: answer || "Ik kon geen antwoord maken. Probeer het opnieuw." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Er ging iets mis. Probeer het opnieuw." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`STUDYAI draait op http://localhost:${port}`));