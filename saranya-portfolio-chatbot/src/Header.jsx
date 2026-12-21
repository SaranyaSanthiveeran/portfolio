import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { nav, profile } from './data'
export default function Header() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('section[id]').forEach(s => o.observe(s))
    return () => o.disconnect()
  }, [])
  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 bg-cream/90 px-5 py-3 backdrop-blur md:px-12">
      <a href="#home" className="text-xl font-bold">{profile.name}</a>
      <nav aria-label="Main" className="flex gap-4 overflow-x-auto text-sm capitalize md:gap-8">
        {nav.map(n => <a key={n} href={`#${n}`} className="relative py-2">{n}{active === n && <motion.span layoutId="dot" className="absolute inset-x-0 bottom-0 h-0.5 bg-ink" />}</a>)}
      </nav>
    </header>
  )
}
