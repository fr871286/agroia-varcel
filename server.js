const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

console.log("OPENAI_API_KEY ok?", !!process.env.OPENAI_API_KEY);

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const MODEL = process.env.MODEL || "gpt-4o-mini";
const PORT = process.env.PORT || 3001;

app.get("/", (_, res) => res.json({ ok: true, nome: "AgroIA" }));

// >>> ROTA DE SAÚDE (item 2)
app.get("/health", (_, res) => {
  res.json({
    alive: true,
    model: MODEL,
    hasKey: !!process.env.OPENAI_API_KEY,
  });
});

app.post("/consultar", async (req, res) => {
  try {
    const pergunta = (req.body?.pergunta || "").trim();
    if (!pergunta) return res.status(400).json({ erro: "Campo 'pergunta' é obrigatório." });

    const resp = await client.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content:
          "Você é o AgroIA: consultor especialista em agronegócio (cana, grãos, gestão agrícola e industrial). Responda com objetividade e recomendações práticas." },
        { role: "user", content: pergunta }
      ],
      temperature: 0.2
    });

    res.json({ resposta: resp.choices[0].message.content });
  } catch (e) {
    console.error("ERRO OPENAI:",
      e?.response?.status,
      e?.response?.data?.error?.type,
      e?.response?.data?.error?.message || e?.message || e
    );
    res.status(500).json({ erro: e?.response?.data?.error?.message || "Falha ao processar a consulta." });
  }
});

app.listen(PORT, () => console.log(`AgroIA Chatbot rodando em http://localhost:${PORT}`));
