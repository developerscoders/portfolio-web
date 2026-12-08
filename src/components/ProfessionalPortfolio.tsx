import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import {
  ArrowDownRight, ArrowUpRight, Check, Code2, Cpu, ExternalLink,
  Github, Layers3, Linkedin, Mail, MapPin, Menu, Send, Sparkles, X, Zap, ChevronLeft, ChevronRight
} from 'lucide-react'
import './professional-portfolio.css'

type Project = { name: string; category: string; group: string; description: string; stack: string[]; image: string; href: string; label: string; number: string; featured?: boolean }

const projects: Project[] = [
  {
    name: 'Uvilox AI', category: 'AI & ACCESSIBILITY', group: 'AI',
    description: 'Making communication more accessible through sign-language experiences, real-time translation and browser-first calling.',
    stack: ['React', 'TypeScript', 'AI / ML', 'WebSockets'],
    image: '/projects/uvilox-ai.svg', href: 'https://web.uviloxai.app', label: 'Explore product',
    number: '01', featured: true,
  },
  {
    name: 'DevForge AI', category: 'DEVELOPER TOOLING', group: 'Developer tools',
    description: 'A multi-agent development workspace that turns prompts into coordinated engineering workflows with visible execution.',
    stack: ['React', 'Node.js', 'Agents', 'LLM APIs'],
    image: '/projects/devforge.svg', href: 'https://forge-dev.developercoders.me/', label: 'Explore workspace',
    number: '02',
  },
  {
    name: 'Calmly AI', category: 'WELLNESS TECHNOLOGY', group: 'AI',
    description: 'A voice-first companion exploring approachable stress management, guided interactions and small moments of calm.',
    stack: ['React', 'Cloudflare', 'AI', 'Voice'],
    image: '/projects/calmly-ai.svg', href: 'https://calmly-ai.stress-reducer.workers.dev/', label: 'Visit Calmly',
    number: '03',
  },
  {
    name: 'RecruitFlow AI', category: 'RECRUITMENT WORKFLOWS', group: 'Platforms',
    description: 'An AI-assisted recruitment workflow designed to keep candidate communication and follow-ups moving.',
    stack: ['React', 'TypeScript', 'MongoDB', 'Automation'],
    image: '/projects/recruitflow-ai.svg', href: 'https://recruit-ai-dj0.pages.dev/', label: 'View platform',
    number: '04',
  },
  {
    name: 'BillKaro', category: 'FINTECH & BILLING', group: 'Platforms',
    description: 'A GST billing platform focused on clear invoice workflows, calculations and payment integration.',
    stack: ['Java', 'Spring Boot', 'MongoDB', 'Razorpay'],
    image: '/projects/billkaro.svg', href: 'https://github.com/developerscoders/BillKaro', label: 'View source',
    number: '05',
  },
]

const skillSets = {
  Frontend: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML / CSS', 'Responsive UI'],
  Backend: ['Python', 'FastAPI', 'Node.js', 'Java', 'Spring Boot', 'REST & WebSockets'],
  'AI / Data': ['LLM integrations', 'AI agents', 'YOLOv8', 'MongoDB', 'MySQL', 'Redis'],
  'Cloud & Tools': ['Docker', 'Cloudflare', 'Azure', 'Git / GitHub', 'CI / CD', 'Linux'],
}
const navItems = [
  ['About', 'about'], ['Experience', 'experience'], ['Work', 'work'], ['Skills', 'skills'], ['Contact', 'contact'],
] as const

function AnimatedMetric({ value, compact = false }: { value: number; compact?: boolean }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (reduceMotion) { setCount(value); return }
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1150, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setCount(Math.round(value * eased))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      observer.disconnect()
    }, { threshold: 0.65 })
    observer.observe(node)
    return () => { observer.disconnect(); if (frame) cancelAnimationFrame(frame) }
  }, [value, reduceMotion])
  return <span ref={ref}>{compact && count >= 1000 ? `${Math.round(count / 1000)}k` : count.toLocaleString('en-IN')}</span>
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="pp-eyebrow"><span />{children}</div>
}

function SectionHeading({ index, eyebrow, title, accent, copy }: {
  index: string; eyebrow: string; title: string; accent?: string; copy?: string
}) {
  const headingRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: headingRef, offset: ['start end', 'end start'] })
  const headingY = useTransform(scrollYProgress, [0, 1], [24, -24])
  return <motion.div ref={headingRef} className="pp-section-heading" style={{ y: headingY }}>
    <div className="pp-heading-meta"><span>{index}</span><i />{eyebrow}</div>
    <h2>{title} {accent && <em>{accent}</em>}</h2>
    {copy && <p>{copy}</p>}
  </motion.div>
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const reduceMotion = useReducedMotion()
  const artRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: artProgress } = useScroll({ target: artRef, offset: ['start end', 'end start'] })
  const artY = useTransform(artProgress, [0, 1], [28, -28])
  const artScale = useTransform(artProgress, [0, 1], [1.12, 1.12])
  return <motion.a layout initial={reduceMotion ? false : { opacity: 0, y: 64, rotateX: 5, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} whileHover={reduceMotion ? undefined : { y: -7, scale: 1.008, transition: { type: 'spring', stiffness: 280, damping: 22 } }} style={{ top: `${112 + index * 14}px`, zIndex: 10 + index }} onPointerMove={event => { if (reduceMotion || event.pointerType !== 'mouse') return; const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`); event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`); }} onPointerLeave={event => { event.currentTarget.style.setProperty('--spot-x', '50%'); event.currentTarget.style.setProperty('--spot-y', '50%'); }} className={`pp-project-card ${project.featured ? 'is-featured' : ''}`} href={project.href} target="_blank" rel="noopener noreferrer">
    <div className="pp-project-art" ref={artRef}>
      <motion.div className="pp-project-art-inner" style={{ y: artY, scale: artScale }}>
      <img src={project.image} alt={`${project.name} product artwork`} loading="lazy" />
      <span className="pp-project-index">{project.number} / 05</span>
      <span className="pp-project-open"><ArrowUpRight size={17} /></span>
      </motion.div>
    </div>
    <div className="pp-project-info">
      <div className="pp-project-category">{project.category}</div>
      <div className="pp-project-title-row"><h3>{project.name}</h3><span>{project.label} <ArrowUpRight size={13}/></span></div>
      <p>{project.description}</p>
      <div className="pp-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
    </div>
  </motion.a>
}

function ProjectCarousel({ items }: { items: typeof projects }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragState = useRef<{ active: boolean; startX: number; startScroll: number; moved: boolean; captureTarget: HTMLElement | null }>({ active: false, startX: 0, startScroll: 0, moved: false, captureTarget: null })
  const [canGoBack, setCanGoBack] = useState(false)
  const [canGoForward, setCanGoForward] = useState(true)
  const [progress, setProgress] = useState(0)

  const syncControls = () => {
    const track = trackRef.current
    if (!track) return
    setCanGoBack(track.scrollLeft > 4)
    setCanGoForward(track.scrollLeft + track.clientWidth < track.scrollWidth - 4)
    setProgress(track.scrollWidth > track.clientWidth ? track.scrollLeft / (track.scrollWidth - track.clientWidth) : 1)
  }
  const move = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>('.pp-project-card')
    track.scrollBy({ left: direction * (card?.getBoundingClientRect().width ?? track.clientWidth * .82) + direction * 24, behavior: 'smooth' })
  }
  useEffect(() => { if (trackRef.current) trackRef.current.scrollLeft = 0; syncControls() }, [items])

  return <div className="pp-project-carousel">
    <div className="pp-carousel-controls">
      <span>DRAG OR SWIPE TO EXPLORE <i /></span>
      <div>
        <button type="button" aria-label="Previous projects" disabled={!canGoBack} onClick={() => move(-1)}><ChevronLeft size={18}/></button>
        <button type="button" aria-label="Next projects" disabled={!canGoForward} onClick={() => move(1)}><ChevronRight size={18}/></button>
      </div>
    </div>
    <div
      className={dragState.current.active ? 'pp-project-track is-dragging' : 'pp-project-track'}
      ref={trackRef}
      onScroll={syncControls}
      onPointerDown={event => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return
        const track = trackRef.current
        if (!track) return
        const captureTarget = (event.target as HTMLElement).closest('a') as HTMLElement | null
        dragState.current = { active: true, startX: event.clientX, startScroll: track.scrollLeft, moved: false, captureTarget }
        track.classList.add('is-dragging')
        ;(captureTarget ?? track).setPointerCapture(event.pointerId)
      }}
      onPointerMove={event => {
        const track = trackRef.current
        if (!track || !dragState.current.active) return
        const delta = event.clientX - dragState.current.startX
        if (Math.abs(delta) > 5) dragState.current.moved = true
        track.scrollLeft = dragState.current.startScroll - delta
      }}
      onPointerUp={event => {
        const track = trackRef.current
        dragState.current.active = false
        track?.classList.remove('is-dragging')
        const captureTarget = dragState.current.captureTarget ?? track
        if (captureTarget?.hasPointerCapture(event.pointerId)) captureTarget.releasePointerCapture(event.pointerId)
        dragState.current.captureTarget = null
      }}
      onPointerCancel={() => { dragState.current.active = false; trackRef.current?.classList.remove('is-dragging') }}
      onClickCapture={event => {
        if (dragState.current.moved) {
          event.preventDefault()
          event.stopPropagation()
          dragState.current.moved = false
        }
      }}
    >
      {items.map((project, index) => <ProjectCard key={project.name} project={project} index={index}/>)}
    </div>
    <div className="pp-carousel-progress" aria-hidden="true"><span style={{ width: `${8 + progress * 92}%` }}/></div>
  </div>
}

function ContactForm() {
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    setStatus('Sending your message…')
    const form = event.currentTarget
    const body = new FormData(form)
    body.append('access_key', '900595b9-0755-4c10-a8e0-605da9435468')
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body })
      const result = await response.json()
      if (response.ok && result.success) {
        setStatus('Thanks for reaching out. Your message has been sent.')
        form.reset()
      } else setStatus(result.message || 'Something went wrong. Please try again.')
    } catch {
      setStatus('Could not connect. Please email me directly instead.')
    } finally {
      setSending(false)
    }
  }
  return <form className="pp-contact-form" onSubmit={submit}>
    <div className="pp-form-row">
      <label>Your name<input name="name" placeholder="Name" autoComplete="name" required /></label>
      <label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
    </div>
    <label>What would you like to build?<textarea name="message" rows={4} placeholder="Tell me about the opportunity, idea or challenge…" required /></label>
    <div className="pp-form-bottom"><button className="pp-button pp-button-primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <Send size={15}/></button><span role="status" aria-live="polite">{status}</span></div>
  </form>
}

export default function ProfessionalPortfolio() {
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [projectFilter, setProjectFilter] = useState('All')
  const [skillTab, setSkillTab] = useState<keyof typeof skillSets>('Frontend')
  const filters = ['All', 'AI', 'Developer tools', 'Platforms']
  const visibleProjects = useMemo(() => projectFilter === 'All' ? projects : projects.filter(project => project.group === projectFilter), [projectFilter])

  // Continuous scroll-linked motion: page progress, hero depth and a chapter transition.
  const { scrollYProgress: pageScrollProgress } = useScroll()
  const smoothPageProgress = useSpring(pageScrollProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroScrollProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroCopyY = useTransform(heroScrollProgress, [0, 1], [0, -105])
  const heroCopyOpacity = useTransform(heroScrollProgress, [0, 0.78], [1, 0])
  const heroVisualY = useTransform(heroScrollProgress, [0, 1], [0, 150])
  const heroVisualScale = useTransform(heroScrollProgress, [0, 1], [1, 1.1])
  const interludeRef = useRef<HTMLElement>(null)
  const { scrollYProgress: interludeProgress } = useScroll({ target: interludeRef, offset: ['start start', 'end end'] })
  // Keep the chapter copy visible throughout the transition so no scroll position
  // produces an empty panel. The circle rises from below, then grows past the viewport.
  const interludeOpacity = useTransform(interludeProgress, [0, 0.05, 0.84, 0.96], [1, 1, 1, 0])
  const interludeY = useTransform(interludeProgress, [0, 0.1, 0.84, 0.96], [28, 0, 0, -28])
  const interludeColor = useTransform(interludeProgress, [0, 0.34, 0.5, 0.9], ['#eaf5f4', '#eaf5f4', '#071b20', '#071b20'])

  useEffect(() => {
    document.title = 'Pallav Burnwal — Full-Stack Developer & AI Engineer'
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 })
    document.querySelectorAll<HTMLElement>('[data-pp-section]').forEach(section => observer.observe(section))
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.pp-reveal').forEach(node => revealObserver.observe(node))
    return () => { observer.disconnect(); revealObserver.disconnect() }
  }, [])

  return <main className="professional-portfolio">
    <div className="pp-grain" aria-hidden="true" />
    <div className="pp-scroll-progress" aria-hidden="true"><motion.span style={{ scaleX: reduceMotion ? pageScrollProgress : smoothPageProgress }} /></div>
    <motion.header className="pp-header" initial={reduceMotion ? false : { y: -36, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
      <a className="pp-brand" href="#home" aria-label="Pallav Burnwal home"><span>PB</span><b>PALLAV<span>.</span></b></a>
      <AnimatePresence initial={false}>
        <motion.nav key="portfolio-nav" className={menuOpen ? 'pp-nav is-open' : 'pp-nav'} aria-label="Main navigation" initial={false} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.22 }}>
          {navItems.map(([label, id]) => <motion.a key={id} whileHover={reduceMotion ? undefined : { y: -2, color: "#dbe8ff" }} transition={{ type: "spring", stiffness: 420, damping: 24 }} className={activeSection === id ? 'is-active' : ''} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}{activeSection === id && <motion.span className="pp-nav-indicator" layoutId="pp-nav-indicator" transition={{ type: "spring", stiffness: 480, damping: 38 }} />}</motion.a>)}
        </motion.nav>
      </AnimatePresence>
      <div className="pp-header-actions">
        <a className="pp-header-cta" href="#contact">Let’s talk <ArrowUpRight size={14}/></a>
        <button className="pp-menu-button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </motion.header>

    <section id="home" ref={heroRef} data-pp-section className="pp-hero"
      onPointerMove={event => {
        if (reduceMotion || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        event.currentTarget.style.setProperty('--pp-parallax-x', `${x * -12}px`)
        event.currentTarget.style.setProperty('--pp-parallax-y', `${y * -10}px`)
        event.currentTarget.style.setProperty('--pp-tilt-x', `${x * 5}deg`)
        event.currentTarget.style.setProperty('--pp-tilt-y', `${y * -4}deg`)
      }}
      onPointerLeave={event => {
        event.currentTarget.style.setProperty('--pp-parallax-x', '0px')
        event.currentTarget.style.setProperty('--pp-parallax-y', '0px')
        event.currentTarget.style.setProperty('--pp-tilt-x', '0deg')
        event.currentTarget.style.setProperty('--pp-tilt-y', '0deg')
      }}>
      <div className="pp-hero-grid pp-container">
        <motion.div className="pp-hero-copy" style={{ y: heroCopyY, opacity: heroCopyOpacity }} initial={reduceMotion ? false : "hidden"} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.18 } } }}>
          <Eyebrow>FULL-STACK DEVELOPER <i>·</i> AI ENGINEER <i>·</i> INDIA</Eyebrow>
          <div className="pp-availability"><span /> OPEN TO ENGINEERING OPPORTUNITIES <span className="pp-availability-line"/></div>
          <motion.h1 variants={{ hidden: { opacity: 0, y: 35, filter: "blur(10px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } } }}>I build digital<br/>products with<br/><em>purpose.</em></motion.h1>
          <motion.p className="pp-hero-lead" variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>I’m Pallav — a full-stack developer and AI engineer turning complex ideas into thoughtful interfaces, reliable systems and useful products.</motion.p>
          <div className="pp-hero-actions">
            <a className="pp-button pp-button-primary" href="#work">Explore my work <ArrowUpRight size={16}/></a>
            <a className="pp-text-link" href="#about">A little about me <ArrowDownRight size={16}/></a>
          </div>
          <div className="pp-hero-foot"><span><MapPin size={13}/> Based in India · Working globally</span><span className="pp-scroll-note">SCROLL TO EXPLORE <i/></span></div>
        </motion.div>
        <motion.div className="pp-hero-visual" style={{ y: heroVisualY, scale: heroVisualScale }} initial={reduceMotion ? false : { opacity: 0, x: 48 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
          <div className="pp-photo-frame">
            <div className="pp-photo-top"><span>INDEPENDENT BUILDER</span><span>EST. 2026</span></div>
            <img src="/pallav_avatar.jpg" alt="Portrait of Pallav Burnwal" fetchPriority="high"/>
            <div className="pp-photo-shade"/>
            <div className="pp-photo-caption"><span>THE PERSON BEHIND THE PRODUCTS</span><strong>Pallav Burnwal</strong><small>Building at the intersection of code & curiosity.</small></div>
            <div className="pp-photo-corner">PB<span>®</span></div>
          </div>
          <motion.div className="pp-floating-note pp-note-top" animate={reduceMotion ? undefined : { y: [0, -12, 0], rotate: [0, -1.5, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}><Sparkles size={15}/><span>Ideas → Products</span></motion.div>
          <motion.div className="pp-tech-float pp-tech-float-a" animate={reduceMotion ? undefined : { y: [0, -16, 0], x: [0, 5, 0], rotate: [0, 4, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>REACT <span>↗</span></motion.div>
          <motion.div className="pp-tech-float pp-tech-float-b" animate={reduceMotion ? undefined : { y: [0, 13, 0], x: [0, -6, 0], rotate: [0, -5, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: .5 }}>AI / ML <span>✳</span></motion.div>
          <motion.div className="pp-tech-float pp-tech-float-c" animate={reduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, 3, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: .9 }}>REAL-TIME <span>⌁</span></motion.div>
          <div className="pp-floating-note pp-note-bottom"><span className="pp-live-dot"/> Available for collaboration</div>
          <div className="pp-visual-index">01 — 06 <i/></div>
        </motion.div>
      </div>
      <div className="pp-hero-bottom pp-container"><span>SELECTED WORK & ENGINEERING JOURNEY</span><span>SCROLL DOWN <ArrowDownRight size={14}/></span></div>
    </section>

    <section ref={interludeRef} className="pp-scroll-interlude" aria-label="Scroll-driven colour inversion transition">
      <div className="pp-interlude-sticky">
        <div className="pp-interlude-orbit pp-interlude-orbit-one" aria-hidden="true" />
        <div className="pp-interlude-orbit pp-interlude-orbit-two" aria-hidden="true" />
        <motion.div className="pp-interlude-copy" style={{ opacity: interludeOpacity, y: interludeY, color: interludeColor }}>
          <span>THE PROCESS · THE PURPOSE</span>
          <h2>Good ideas deserve<br/><em>great execution.</em></h2>
          <p>From the first sketch to the final deployment — every detail moves the work forward.</p>
          <i><span /> KEEP SCROLLING</i>
        </motion.div>
        <div className="pp-interlude-index" aria-hidden="true"><span>01</span><i/> 05 — THE JOURNEY</div>
      </div>
    </section>

    <motion.section id="about" data-pp-section className="pp-section pp-about" initial={reduceMotion ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}>
      <div className="pp-container">
        <SectionHeading index="01" eyebrow="THE PERSON & THE PROCESS" title="Curiosity first." accent="Engineering always." copy="I enjoy the space between a promising idea and a product people can rely on."/>
        <div className="pp-about-grid">
          <div className="pp-about-story pp-reveal">
            <p className="pp-large-copy">I care about the details users feel — and the systems they never have to think about.</p>
            <p>My work moves between frontend experiences, backend architecture, real-time communication and applied AI. I like owning the full journey: understanding a problem, shaping the experience, designing the data flow and shipping something dependable.</p>
            <p>At Hrfy.AI, I worked on recruitment and interview automation products, contributing to asynchronous services and React experiences while improving resume extraction performance by 30%.</p>
            <a className="pp-inline-link" href="mailto:pallavburnwal@gmail.com">More about my approach <ArrowUpRight size={14}/></a>
          </div>
          <div className="pp-stat-board pp-reveal">
            <motion.div className="pp-stat-main" initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}><span>01 / IMPACT</span><strong><AnimatedMetric value={30}/><em>%</em></strong><p>Improvement in resume extraction performance</p><i/></motion.div>
            <motion.div className="pp-stat-small" initial={reduceMotion ? false : { opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.12, duration: 0.6 }}><span>02 / SCALE</span><strong><AnimatedMetric value={1000} compact/><em>+</em></strong><p>Daily API requests supported</p></motion.div>
            <motion.div className="pp-stat-small" initial={reduceMotion ? false : { opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.24, duration: 0.6 }}><span>03 / APPROACH</span><strong>End-to-end</strong><p>From interface to infrastructure</p></motion.div>
          </div>
        </div>
        <motion.div className="pp-principles pp-reveal" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.article variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.55 }}><span>01</span><Code2/><h3>Thoughtful interfaces</h3><p>Clear, accessible experiences that make complex workflows feel simple.</p></motion.article>
          <motion.article variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.55 }}><span>02</span><Layers3/><h3>Reliable foundations</h3><p>Maintainable systems, sensible architecture and engineering with intent.</p></motion.article>
          <motion.article variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.55 }}><span>03</span><Cpu/><h3>Practical intelligence</h3><p>AI and automation applied where they solve real user problems.</p></motion.article>
        </motion.div>
      </div>
    </motion.section>

    <motion.section id="experience" data-pp-section className="pp-section pp-experience" initial={reduceMotion ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}>
      <div className="pp-container">
        <SectionHeading index="02" eyebrow="EXPERIENCE & EDUCATION" title="A journey of" accent="building and learning." copy="A growing engineering practice grounded in real products, collaboration and continuous learning."/>
        <div className="pp-experience-layout">
          <div className="pp-timeline">
            <div className="pp-timeline-label">PROFESSIONAL EXPERIENCE</div>
            <motion.article className="pp-timeline-item pp-reveal" initial={reduceMotion ? false : { opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}><span className="pp-timeline-dot"/><div className="pp-timeline-meta"><span>HRFY.AI · KHARAR</span><time>JAN 2026 — MAY 2026</time></div><h3>Full-Stack Developer</h3><p>Worked across an AI interview platform, asynchronous backend services and production-facing React experiences.</p><ul><li>Built FastAPI services backed by MongoDB and MySQL, supporting 1,000+ daily API requests.</li><li>Delivered real-time interview workflows using LiveKit and WebSockets.</li><li>Contributed to automated evaluation, report generation and candidate-facing chatbot workflows.</li></ul></motion.article>
            <motion.article className="pp-timeline-item pp-reveal" initial={reduceMotion ? false : { opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.12 }}><span className="pp-timeline-dot"/><div className="pp-timeline-meta"><span>HRFY.AI · KHARAR</span><time>SEP 2025 — DEC 2025</time></div><h3>Software Developer Intern</h3><p>Built recruitment automation features and refined the user experience across the platform.</p><ul><li>Improved resume extraction performance by 30% through backend optimisation.</li><li>Reduced page load time by 40% using lazy loading and reusable components.</li><li>Translated product designs into responsive React and TypeScript interfaces.</li></ul></motion.article>
          </div>
          <aside className="pp-education">
            <div className="pp-timeline-label">EDUCATION</div>
            <motion.article className="pp-education-card pp-reveal" initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}><span>2026 — 2028</span><h3>MCA · AI & Machine Learning</h3><p>Vellore Institute of Technology</p><i>POSTGRADUATE</i></motion.article>
            <motion.article className="pp-education-card pp-reveal" initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.12 }}><span>2023 — 2026</span><h3>BCA · Computer Applications</h3><p>Chandigarh University</p><i>CGPA 8.63 / 10</i></motion.article>
            <motion.div className="pp-recognition pp-reveal" initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}><span>RECOGNITION</span><p><b>1st Place</b> · HackWithUttarPradesh</p><p><b>5-Star</b> · HackerRank Python & Java</p><p><b>AZ-900</b> · Azure Fundamentals</p></motion.div>
          </aside>
        </div>
      </div>
    </motion.section>

    <motion.section id="work" data-pp-section className="pp-section pp-work" initial={reduceMotion ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}>
      <div className="pp-container">
        <div className="pp-work-heading"><SectionHeading index="03" eyebrow="SELECTED WORK · 2024—2026" title="Ideas made" accent="tangible." copy="A selection of products and experiments built around accessibility, developer experience, wellness and business workflows."/><a className="pp-inline-link" href="https://github.com/developerscoders" target="_blank" rel="noopener noreferrer">More on GitHub <ArrowUpRight size={14}/></a></div>
        <div className="pp-filter-bar" role="group" aria-label="Filter projects">{filters.map(filter => <button key={filter} className={projectFilter === filter ? 'is-active' : ''} onClick={() => setProjectFilter(filter)}>{filter}<span>{filter === 'All' ? projects.length : projects.filter(p => p.group === filter).length}</span></button>)}</div>
        <ProjectCarousel items={visibleProjects} />
      </div>
    </motion.section>

    <motion.section id="skills" data-pp-section className="pp-section pp-skills" initial={reduceMotion ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}>
      <div className="pp-container">
        <SectionHeading index="04" eyebrow="TOOLS, SYSTEMS & CRAFT" title="A versatile" accent="engineering toolkit." copy="I choose tools based on the problem, with a focus on building complete, maintainable products."/>
        <div className="pp-skills-layout pp-reveal">
          <div className="pp-skills-intro"><span>WHAT I WORK WITH</span><h3>From the first<br/>pixel to the<br/><em>production system.</em></h3><p>Comfortable moving across the stack, collaborating with product teams and learning whatever the problem requires.</p><div className="pp-skills-orbit"><div className="pp-orbit-ring pp-orbit-one"/><div className="pp-orbit-ring pp-orbit-two"/><div className="pp-orbit-core"><Code2 size={25}/></div><span className="pp-orbit-chip chip-a">JS</span><span className="pp-orbit-chip chip-b">AI</span><span className="pp-orbit-chip chip-c">API</span><span className="pp-orbit-chip chip-d">DB</span><span className="pp-orbit-chip chip-e">ML</span></div></div>
          <div className="pp-skills-panel">
            <div className="pp-skill-tabs" role="tablist" aria-label="Technology categories">
              {(Object.keys(skillSets) as (keyof typeof skillSets)[]).map(tab => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={skillTab === tab}
                  className={skillTab === tab ? 'is-active' : ''}
                  onClick={() => setSkillTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}><motion.div
              key={skillTab}
              className="pp-skill-content"
              role="tabpanel"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: reduceMotion ? 0 : 0.28 }}
            >
              <div className="pp-skill-content-head">
                <span>CORE CAPABILITIES</span>
                <span>0{(Object.keys(skillSets) as string[]).indexOf(skillTab) + 1} / 04</span>
              </div>
              <div className="pp-skill-pills">
                {skillSets[skillTab].map((skill, index) => (
                  <div key={skill} style={{ transitionDelay: `${index * 45}ms` }}>
                    <Check size={14} />{skill}
                  </div>
                ))}
              </div>
              <div className="pp-skill-foot">
                <span><Zap size={13} /> ALWAYS LEARNING</span>
                <span>BUILT THROUGH PRACTICE</span>
              </div>
            </motion.div></AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>

    <motion.section id="contact" data-pp-section className="pp-section pp-contact" initial={reduceMotion ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}>
      <div className="pp-container">
        <div className="pp-contact-top"><SectionHeading index="05" eyebrow="HAVE A GOOD CHALLENGE?" title="Let’s build" accent="something meaningful." copy="Open to full-time engineering opportunities, thoughtful collaborations and conversations about products worth building."/></div>
        <div className="pp-contact-grid">
          <motion.div className="pp-contact-copy pp-reveal" initial={reduceMotion ? false : { opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}><span className="pp-contact-label"><span/> OPEN TO OPPORTUNITIES</span><h3>Have an idea?<br/>I’d love to hear it.</h3><p>Tell me what you're working on, what needs solving or where you think we could create something useful together.</p><a className="pp-email-link" href="mailto:pallavburnwal@gmail.com"><Mail size={17}/> pallavburnwal@gmail.com <ArrowUpRight size={15}/></a><div className="pp-social-links"><a href="https://github.com/developerscoders" target="_blank" rel="noopener noreferrer"><Github size={16}/> GitHub <ExternalLink size={11}/></a><a href="https://linkedin.com/in/pallavburnwal" target="_blank" rel="noopener noreferrer"><Linkedin size={16}/> LinkedIn <ExternalLink size={11}/></a></div></motion.div>
          <motion.div className="pp-reveal" initial={reduceMotion ? false : { opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.12 }}><ContactForm/></motion.div>
        </div>
        <div className="pp-support-strip"><div><span>OPEN-SOURCE SUPPORT</span><strong>Enjoy what I build?</strong><p>Help me keep building accessible, useful and open developer tools.</p></div><a href="https://github.com/sponsors/developerscoders" target="_blank" rel="noopener noreferrer">Support on GitHub <ArrowUpRight size={15}/></a></div>
      </div>
    </motion.section>

    <footer className="pp-footer"><a className="pp-footer-brand" href="#home">PB<span>.</span></a><span>DESIGNED & BUILT WITH CURIOSITY · 2026</span><span>© PALLAV BURNWAL</span><a href="#home">BACK TO TOP ↑</a></footer>
  </main>
}
