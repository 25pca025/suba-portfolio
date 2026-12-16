import { useEffect, useRef, useState } from 'react'
import { P, RESUME, NAV, WORDS, ABOUT, FACTS, SKILLS, SOFT, PROJECTS, INTERNSHIPS, EDU } from './data.js'

/* ---------- hooks and small helpers ---------- */
function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, seen] = useInView(0.15)
  return (
    <div ref={ref} className={`rv ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }}>
      {children}
    </div>
  )
}

// Mouse-driven 3D tilt with a soft light that follows the pointer
function Tilt({ children, className = '', max = 8 }) {
  const ref = useRef(null)
  const move = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - y) * max}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * max}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }
  const leave = () => {
    const el = ref.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }
  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </div>
  )
}

const Split = ({ text, base = 0 }) =>
  text.split('').map((c, i) => (
    <span className="ch" style={{ '--i': base + i }} key={i} aria-hidden="true">{c}</span>
  ))

// Words go from faint to solid as you scroll through the paragraph
function ScrollWords({ text }) {
  const ref = useRef(null)
  const words = text.split(' ')
  const [n, setN] = useState(0)
  useEffect(() => {
    const f = () => {
      const r = ref.current.getBoundingClientRect()
      const h = window.innerHeight
      const p = Math.min(1, Math.max(0, (h * 0.85 - r.top) / (r.height + h * 0.25)))
      setN(Math.round(p * words.length))
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [words.length])
  return (
    <p ref={ref} className="big">
      {words.map((w, i) => (
        <span key={i} className={i < n ? 'w on' : 'w'}>{w} </span>
      ))}
    </p>
  )
}

function WipeWords({ text, tag: Tag = 'h2', className = '' }) {
  const [ref, seen] = useInView(0.3)
  return (
    <Tag ref={ref} className={`${className} ${seen ? 'in' : ''}`}>
      {text.split(' ').map((w, i) => (
        <span className="wd" key={i}><span style={{ '--i': i }}>{w}</span></span>
      ))}
    </Tag>
  )
}

function Roles() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2300)
    return () => clearInterval(t)
  }, [])
  return (
    <p className="roles">
      Working with <b key={i}>{WORDS[i]}</b>
    </p>
  )
}

function Magnetic({ href, children }) {
  const ref = useRef(null)
  const move = (e) => {
    const b = ref.current.getBoundingClientRect()
    ref.current.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.22}px, ${(e.clientY - b.top - b.height / 2) * 0.3}px)`
  }
  return (
    <a ref={ref} href={href} className="btn solid mag" onMouseMove={move} onMouseLeave={() => (ref.current.style.transform = '')}>
      {children}
    </a>
  )
}

/* ---------- sections ---------- */
const Rise = ({ text, base = 0 }) =>
  text.split(' ').map((w, i) => (
    <span className="wr" key={i}><span className="ch" style={{ '--i': base + i }}>{w}</span>{' '}</span>
  ))

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="ring r1" /><span className="ring r2" />
      </div>
      <div className="hero-l">
        <span className="avail"><i />Open to entry-level roles</span>
        <h1 className="name" aria-label={`Hi, I'm ${P.name[0]}. I turn data into stories.`}>
          <span className="ln" aria-hidden="true"><Rise text={`Hi, I'm ${P.name[0]}.`} base={0} /></span>
          <span className="ln" aria-hidden="true">
            <Rise text="I turn" base={3} />
            <span className="hl a"><Rise text="data" base={5} /></span>
            <Rise text="into" base={6} />
          </span>
          <span className="ln" aria-hidden="true">
            <span className="hl b"><Rise text="stories." base={7} /></span>
          </span>
        </h1>
        <p className="lede">{P.lede}</p>
        <Roles />
        <div className="cta">
          <a className="btn solid" href="#work">See my work</a>
          <a className="btn" href={RESUME} download={RESUME.endsWith('.pdf') ? 'Suba_K_Resume.pdf' : undefined}>Download resume</a>
        </div>
      </div>
      <div className="stage">
        <Tilt className="blobwrap" max={14}>
          <div className="blob" />
          <div className="blob b2" />
          <div className="core z40">SK</div>
          <span className="chip ca z60">Python</span>
          <span className="chip cb z50">BERT NER</span>
          <span className="chip cc z70">MySQL</span>
          <span className="chip cd z40">Data viz</span>
        </Tilt>
      </div>
    </section>
  )
}

function Marquee() {
  const items = ['Python', 'MySQL', 'Data visualization', 'Statistical analysis', 'BERT NER', 'UI/UX basics', 'Problem solving']
  const row = [...items, ...items]
  return (
    <div className="mq" aria-hidden="true">
      <div>{row.map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  )
}

function About() {
  return (
    <section id="about">
      <p className="sh">About me</p>
      <ScrollWords text={ABOUT} />
      <div className="facts">
        {FACTS.map(([h, t], i) => (
          <Reveal key={h} delay={i * 120}><h3>{h}</h3><p>{t}</p></Reveal>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="alt">
      <p className="sh">Skills</p>
      <div className="sk">
        {SKILLS.map((s, i) => (
          <Reveal key={s.n} delay={i * 90} className="sc">
            <h3>{s.n}</h3>
            <p>{s.d}</p>
            <div className="bar"><i style={{ '--w': `${s.l}%` }} /></div>
          </Reveal>
        ))}
      </div>
      <Reveal className="chips" delay={200}>
        {SOFT.map((t) => <span key={t}>{t}</span>)}
      </Reveal>
    </section>
  )
}

function Work() {
  const [open, setOpen] = useState(0)
  return (
    <section id="work">
      <p className="sh">Selected work</p>
      {PROJECTS.map((p, i) => (
        <Tilt key={p.title} className={`proj${open === i ? ' open' : ''}`} max={3}>
          <button className="ph" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="pt">{p.title}</span>
            <span className="tag">{p.tag}</span>
            <span className="plus" aria-hidden="true" />
          </button>
          <p className="pb">{p.blurb}</p>
          <div className="pd">
            <div>
              <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="stack">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
          </div>
        </Tilt>
      ))}
      <p className="sh sub">Internships</p>
      <div className="in2">
        {INTERNSHIPS.map((c, i) => (
          <Reveal key={c.title} delay={i * 140}>
            <Tilt className="ic" max={7}>
              <h3>{c.title}</h3>
              <ul>{c.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Path() {
  const [ref, seen] = useInView(0.25)
  return (
    <section id="path" className="alt">
      <p className="sh">Education and certification</p>
      <div ref={ref} className={`tl ${seen ? 'in' : ''}`}>
        {EDU.map((e, i) => (
          <div className="te" style={{ '--d': `${400 + i * 450}ms` }} key={e.h}>
            <time>{e.t}</time>
            <h3>{e.h}</h3>
            <p>{e.s}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const links = Object.entries(P.links).filter(([, v]) => v)
  return (
    <section id="contact" className="ct">
      <p className="sh">Contact</p>
      <WipeWords text="Let's build something together." className="cth" />
      <p className="ctp">I'm open to entry-level software developer roles and project work. Send me a note.</p>
      <Magnetic href={`mailto:${P.email}`}>{P.email}</Magnetic>
      {links.length > 0 && (
        <p className="ln2">{links.map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</p>
      )}
      <p className="foot">{P.location} · © 2026 {P.short}</p>
    </section>
  )
}

/* ---------- app shell ---------- */
export default function App() {
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const f = () => {
      const max = document.body.scrollHeight - window.innerHeight
      root.style.setProperty('--p', max > 0 ? window.scrollY / max : 0)
      root.style.setProperty('--sy', window.scrollY)
      let cur = NAV[0].id
      NAV.forEach((n) => {
        const el = document.getElementById(n.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = n.id
      })
      setActive(cur)
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    window.addEventListener('resize', f)
    return () => {
      window.removeEventListener('scroll', f)
      window.removeEventListener('resize', f)
    }
  }, [])

  return (
    <div className={`app${ready ? ' ready' : ''}`}>
      <div className={`curtain${ready ? ' gone' : ''}`} aria-hidden="true">
        <span className="cm">SK</span>
        <span className="cl" />
      </div>
      <div className="prog" />
      <header className="top">
        <a href="#home" className="brand">{P.short}</a>
        <nav aria-label="Sections">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={active === n.id ? 'on' : ''}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Work />
        <Path />
        <Contact />
      </main>
    </div>
  )
}
