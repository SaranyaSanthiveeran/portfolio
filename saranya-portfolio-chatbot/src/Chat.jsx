import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
export default function Chat() {
  const [open, setOpen] = useState(false)
  const [log, setLog] = useState([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const send = async e => {
    e.preventDefault()
    const question = text.trim()
    if (!question || busy) return
    setText(''); setBusy(true); setLog(l => [...l, { me: true, t: question }])
    let t
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }) })
      const d = await r.json()
      t = d.answer || d.error
    } catch { t = 'The chatbot is unavailable right now.' }
    setLog(l => [...l, { t }]); setBusy(false)
  }
  return (
    <div className="fixed bottom-4 left-4 z-30">
      {open && <div className="mb-3 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-ink bg-cream p-4 text-ink shadow-xl">
        <div aria-live="polite" className="mb-3 flex max-h-72 flex-col gap-2 overflow-y-auto">
          <p>Ask me about Saranya's skills, projects or education.</p>
          {log.map((m, i) => <p key={i} className={`rounded-xl px-3 py-2 whitespace-pre-wrap ${m.me ? 'self-end bg-ink text-cream' : 'bg-lime'}`}>{m.t}</p>)}
          {busy && <p>Thinking…</p>}
        </div>
        <form onSubmit={send} className="flex gap-2">
          <input aria-label="Your question" value={text} maxLength={500} onChange={e => setText(e.target.value)} className="min-w-0 flex-1 rounded-full border border-ink px-4 py-2" />
          <button className="rounded-full bg-ink px-4 text-cream">Send</button>
        </form>
      </div>}
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Chat" className="rounded-full bg-ink p-3 text-cream">{open ? <X /> : <MessageCircle />}</button>
    </div>
  )
}
