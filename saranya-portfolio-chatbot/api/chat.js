import { GoogleGenAI } from '@google/genai'
import docs from './_knowledge.js'

const CHAT = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'
const EMBED = 'gemini-embedding-2'
let index // cached while the function stays warm

const embed = async (ai, text) => (await ai.models.embedContent({ model: EMBED, contents: text })).embeddings[0].values
const cosine = (a, b) => {
  let d = 0, x = 0, y = 0
  a.forEach((v, i) => { d += v * b[i]; x += v * v; y += b[i] * b[i] })
  return d / Math.sqrt(x * y)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' })
  const question = String(req.body?.question || '').trim()
  if (!question || question.length > 500) return res.status(400).json({ error: 'Ask a question of up to 500 characters.' })
  if (!process.env.GEMINI_API_KEY) return res.status(500).json({ error: 'The chatbot is not configured yet.' })
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    index ||= await Promise.all(docs.map(async text => ({ text, v: await embed(ai, text) })))
    const q = await embed(ai, question)
    const context = index.map(d => ({ ...d, score: cosine(q, d.v) })).sort((a, b) => b.score - a.score).slice(0, 3).map(d => d.text).join('\n')
    const out = await ai.models.generateContent({
      model: CHAT,
      contents: `Context:\n${context}\n\nQuestion: ${question}`,
      config: { systemInstruction: "You answer visitors' questions about Saranya S. Use only the context. If the answer is not there, say you don't know and suggest emailing Saranya. Be brief." }
    })
    res.status(200).json({ answer: out.text })
  } catch (e) {
    console.error(e)
    res.status(502).json({ error: 'The chatbot could not answer. Please try again.' })
  }
}
