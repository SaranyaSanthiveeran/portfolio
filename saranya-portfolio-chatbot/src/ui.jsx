import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
export const Reveal = ({ children, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }}>{children}</motion.div>
)
export const Section = ({ id, title, className = '', children }) => (
  <section id={id} className={`px-5 py-20 md:px-12 md:py-32 ${className}`}>
    <h2 className="mb-12 text-5xl font-bold tracking-tighter md:text-8xl">{title}</h2>{children}
  </section>
)
export const Button = ({ href, children, solid }) => (
  <a href={href} className={`inline-flex items-center gap-2 rounded-full border border-current px-6 py-3 transition hover:-translate-y-0.5 ${solid ? 'bg-ink text-cream' : ''}`}>{children}<ArrowUpRight size={18} /></a>
)
export const External = ({ href, label }) => href
  ? <Button href={href}>{label}</Button>
  : <span className="rounded-full border border-dashed border-current px-6 py-3 opacity-70">{label}: coming soon</span>
