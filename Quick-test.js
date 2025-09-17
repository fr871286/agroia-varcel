import 'dotenv/config';
import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

try {
  const resp = await client.chat.completions.create({
    model: process.env.MODEL || "gpt-4o-mini",
    messages: [{ role: "user", content: "Teste rápido: responda apenas 'ok'." }],
    temperature: 0
  });
  console.log("OK:", resp.choices[0].message.content);
} catch (e) {
  console.error(
    "FALHA:",
    e?.response?.status,
    e?.response?.data?.error?.type,
    e?.response?.data?.error?.message || e?.message || e
  );
}
