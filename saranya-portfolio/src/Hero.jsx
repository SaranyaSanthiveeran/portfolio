import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from './ui'
const pts = [[60,200],[60,340],[240,110],[240,270],[240,430],[420,190],[420,350],[560,270]]
const edges = [[0,2],[0,3],[1,3],[1,4],[2,5],[3,5],[3,6],[4,6],[5,7],[6,7]]
export default function Hero() {
  const y = useTransform(useScroll().scrollY, [0, 800], [0, 90])
  return (
    <section id="home" className="px-5 pt-10 pb-16 md:px-12">
      <h1 className="text-[13.5vw] font-bold leading-[.88] tracking-tighter md:text-[10vw]">
        {['Building Intelligence.', 'Creating Impact.'].map((t, i) => (
          <span key={t} className="block overflow-hidden pb-2"><motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: i * .15, duration: .8, ease: [.2,.8,.2,1] }}>{t}</motion.span></span>
        ))}
      </h1>
      <div className="mt-10 grid overflow-hidden rounded-3xl bg-ink text-cream md:grid-cols-2">
        <div className="self-end p-7 md:p-12">
          <p className="text-3xl font-bold">SARANYA S</p><p className="text-lime">AI &amp; Data Science Student</p>
          <p className="my-6 max-w-md text-lg">I enjoy building practical solutions with Python, machine learning and data, and exploring emerging technologies.</p>
          <div className="flex flex-wrap gap-3"><Button href="#projects">Explore My Work</Button><Button href="#contact">Let's Connect</Button></div>
        </div>
        <motion.svg style={{ y }} viewBox="0 0 620 540" className="w-full text-lime" aria-hidden="true">
          {edges.map(([a,b], i) => <motion.line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="currentColor" strokeOpacity=".5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: .5 + i * .1 }} />)}
          {pts.map(([cx,cy], i) => <circle key={i} cx={cx} cy={cy} r={i === 7 ? 34 : 14} fill="currentColor" />)}
        </motion.svg>
      </div>
    </section>
  )
}
