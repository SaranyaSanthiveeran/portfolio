import { profile, links } from './data'
import { Section, Button, External } from './ui'
export default function Contact() {
  const send = e => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\nReply to: ' + f.get('email'))}`
  }
  const field = 'w-full border-b border-cream/40 bg-transparent py-3'
  return (
    <Section id="contact" title="Have an idea? Let's build something intelligent." className="bg-ink text-cream">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="flex flex-col items-start gap-4">
          <Button href={`mailto:${profile.email}`}>Email me</Button>
          <External href={links.linkedin} label="LinkedIn" /><External href={links.github} label="GitHub" />
        </div>
        <form onSubmit={send} className="space-y-4">
          <label className="block">Name<input name="name" required className={field} /></label>
          <label className="block">Email<input name="email" type="email" required className={field} /></label>
          <label className="block">Message<textarea name="message" rows="4" required className={field} /></label>
          <button className="rounded-full bg-lime px-7 py-3 text-ink">Open email draft</button>
        </form>
      </div>
    </Section>
  )
}
