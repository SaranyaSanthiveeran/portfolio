import { ArrowUp } from 'lucide-react'
import { interests, skills, links } from './data'
import { Reveal, Section, External } from './ui'
import Header from './Header'
import Hero from './Hero'
import Contact from './Contact'
import Chat from './Chat'
export default function App() {
  return (<>
    <Header />
    <main>
      <Hero />
      <Section id="about" title="About me">
        <Reveal><p className="max-w-4xl text-2xl md:text-4xl">I'm a third-year Artificial Intelligence and Data Science student, passionate about Python, machine learning, data analytics and AI-powered applications.</p>
        <ul className="mt-10 flex flex-wrap gap-3">{interests.map(i => <li key={i} className="rounded-full border border-ink px-5 py-2">{i}</li>)}</ul></Reveal>
      </Section>
      <Section id="skills" title="Technical skills">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group} className="grid gap-4 border-t border-ink py-8 md:grid-cols-[1fr_3fr]"><h3 className="text-xl">{group}</h3>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-4xl font-bold tracking-tight md:text-6xl">{list.map(s => <li key={s}>{s}</li>)}</ul></div>
        ))}
      </Section>
      <Section id="projects" title="Featured work">
        <Reveal className="rounded-3xl bg-lime p-7 md:p-14">
          <h3 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">AI Placement Preparation Assistant Using RAG</h3>
          <p className="my-8 max-w-2xl text-xl">An AI-powered placement preparation assistant that uses Retrieval-Augmented Generation to provide relevant information and assist students with placement preparation.</p>
          <p className="mb-8">Built around: Retrieval-Augmented Generation and Large Language Models</p>
          <div className="flex flex-wrap gap-3"><External href={links.repo} label="GitHub repository" /><External href={links.demo} label="Live demo" /></div>
        </Reveal>
      </Section>
      <Section id="experience" title="Experience and learning">
        {[['Data Science Intern, Edutantor', '2 months', 'A two-month internship giving exposure to data science concepts and practical learning.'],
          ['B.E. Artificial Intelligence and Data Science', 'Expected 2028', 'RVS College of Engineering and Technology. Currently in 3rd year.']].map(([t, m, d]) => (
          <Reveal key={t} className="grid gap-3 border-t border-ink py-10 md:grid-cols-[1fr_3fr]"><p>{m}</p><div><h3 className="text-3xl font-bold md:text-4xl">{t}</h3><p className="mt-3 text-lg">{d}</p></div></Reveal>
        ))}
        <h3 className="mt-12 mb-6 text-3xl font-bold">Certifications</h3>
        <div className="grid gap-4 md:grid-cols-2">{['Data Analysis Certification', 'Data Science Internship Certification'].map(c => <div key={c} className="min-h-40 rounded-2xl border border-ink p-7 text-2xl transition hover:bg-ink hover:text-cream">{c}</div>)}</div>
      </Section>
      <Contact />
      <Chat />
    </main>
    <a href="#home" aria-label="Back to top" className="fixed right-4 bottom-4 z-20 rounded-full border border-ink bg-lime p-3 text-ink"><ArrowUp /></a>
    <footer className="px-5 py-8 md:px-12">© {new Date().getFullYear()} Saranya S</footer>
  </>)
}
