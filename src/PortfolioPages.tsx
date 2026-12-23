import { lazy, Suspense, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Check, ChevronDown, CodeXml, Heart,
  Link2, Mail, Menu, Moon, Sparkles, Sun, X,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import {
  achievements, experience, featuredProjects, leadership, navItems, personal,
  projects, research, site, skills,
} from './data/content'
import ProjectArtwork from './components/ProjectArtwork'
import './portfolio.css'

const HeroObject = lazy(() => import('./components/HeroObject'))
const filters = ['All', 'ML/AI', 'Backend', 'Systems', 'Hardware'] as const
const roleOptions = ['ML Engineer', 'Computer Vision', 'Battery Prognostics', 'Quantum ML'] as const
const ambientNodes = [
  { kind: 'code', symbol: '</>', edge: 'left', left: '2%', top: '17%', depth: 0.016, far: true },
  { kind: 'matrix', edge: 'right', left: '96%', top: '11%', depth: 0.023 },
  { kind: 'network', edge: 'left', left: '3%', top: '36%', depth: 0.031 },
  { kind: 'braces', symbol: '{ }', edge: 'right', left: '95%', top: '28%', depth: 0.018, far: true },
  { kind: 'chart', edge: 'right', left: '96%', top: '48%', depth: 0.029 },
  { kind: 'qubit', edge: 'left', left: '2%', top: '61%', depth: 0.021, far: true },
  { kind: 'circuit', edge: 'right', left: '94%', top: '70%', depth: 0.034 },
  { kind: 'ml', symbol: 'ML', edge: 'left', left: '4%', top: '84%', depth: 0.017 },
  { kind: 'matrix', edge: 'left', left: '2%', top: '95%', depth: 0.026, far: true },
  { kind: 'code', symbol: 'Py', edge: 'right', left: '96%', top: '89%', depth: 0.02 },
  { kind: 'network', edge: 'right', left: '95%', top: '58%', depth: 0.014, far: true },
  { kind: 'chart', edge: 'left', left: '3%', top: '48%', depth: 0.027 },
  { kind: 'circuit', edge: 'center', left: '47%', top: '56%', depth: 0.017, far: true },
  { kind: 'qubit', edge: 'center', left: '53%', top: '32%', depth: 0.024 },
] as const

type ProjectCardData = {
  id: string
  title: string
  subtitle?: string
  dates: string
  context?: string
  stack: readonly string[]
  description: string
  highlights: readonly string[]
  repo?: string
  extraLink?: string
  category: readonly string[]
  artwork?: 'battery' | 'vegetables' | 'chart'
}

type PhotoData = { src: string; alt: string; caption?: string }

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.62, delay }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string | readonly string[]; note?: string }) {
  const titleLines: readonly string[] = typeof title === 'string' ? [title] : title
  const [shimmer, setShimmer] = useState(false)
  return (
    <div className="section-heading">
      <span className="eyebrow"><span className="eyebrow-marker" aria-hidden="true" />{eyebrow}</span>
      <div className="section-heading-row">
        <motion.h2 className={shimmer ? 'title-shimmer' : ''} aria-label={titleLines.join(' ')} initial="hidden" whileInView="visible" onViewportEnter={() => setShimmer(true)} viewport={{ once: true, amount: 0.4 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}>
          {titleLines.map((line, lineIndex) => <span className="heading-line-mask" key={`${line}-${lineIndex}`} aria-hidden="true">{line.split(' ').map((word, wordIndex, words) => <motion.span className="heading-word" key={`${word}-${wordIndex}`} variants={{ hidden: { opacity: 0, y: '115%' }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 145, damping: 17, delay: wordIndex * 0.035 } } }}>{word}{wordIndex < words.length - 1 ? ' ' : ''}</motion.span>)}</span>)}
        </motion.h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  )
}

function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string | readonly string[]; description: string }) {
  const titleLines: readonly string[] = typeof title === 'string' ? [title] : title
  const [shimmer, setShimmer] = useState(false)
  return (
    <section className="page-intro">
      <div className="content-wrap">
        <span className="eyebrow"><span className="eyebrow-marker" aria-hidden="true" />{eyebrow}</span>
        <motion.h1 className={shimmer ? 'title-shimmer' : ''} aria-label={titleLines.join(' ')} initial="hidden" animate="visible" onAnimationComplete={() => setShimmer(true)} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}>
          {titleLines.map((line, lineIndex) => <span className="heading-line-mask" key={`${line}-${lineIndex}`} aria-hidden="true">{line.split(' ').map((word, wordIndex, words) => <motion.span className="heading-word" key={`${word}-${wordIndex}`} variants={{ hidden: { opacity: 0, y: '115%' }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 145, damping: 17, delay: wordIndex * 0.035 } } }}>{word}{wordIndex < words.length - 1 ? ' ' : ''}</motion.span>)}</span>)}
        </motion.h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

function Stat({ value, label, countUp = false, className = '' }: { value: string; label?: string; countUp?: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })
  const reducedMotion = useReducedMotion()
  const match = /^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(value)
  const numeric = match ? Number(match[2].replaceAll(',', '')) : Number.NaN
  const decimals = match?.[2].split('.')[1]?.length ?? 0
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!countUp || !Number.isFinite(numeric)) return
    if (reducedMotion) { setCount(numeric); return }
    if (!inView) return
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 900, 1)
      setCount(numeric * (1 - (1 - progress) ** 3))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [countUp, inView, numeric, reducedMotion])

  const output = countUp && match && Number.isFinite(numeric)
    ? `${match[1]}${count.toFixed(decimals)}${match[3]}`
    : value

  return (
    <span className={`stat ${className}`}>
      <span className="stat-value" ref={ref}>{output}</span>
      {label && <span className="stat-label">{label}</span>}
    </span>
  )
}

function InlineNumbers({ text }: { text: string }) {
  return <>{text.split(/(\d+(?:[,.]\d+)*%?)/g).map((part, index) => /^\d/.test(part) ? <span className="inline-number" key={`${part}-${index}`}>{part}</span> : part)}</>
}

function PhotoGallery({ images, className = '' }: { images: readonly PhotoData[]; className?: string }) {
  return (
    <div className={`photo-gallery ${className}`}>
      {images.map((image) => (
        <figure key={image.src}>
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function BatteryFallback() {
  return (
    <svg className="battery-fallback" viewBox="0 0 360 360" role="img" aria-label="Illustration of a rose crystal battery">
      <circle cx="180" cy="180" r="145" fill="#f2dcea" opacity=".7" />
      <ellipse cx="180" cy="180" rx="157" ry="61" fill="none" stroke="#c2185b" strokeWidth="1.5" opacity=".34" transform="rotate(-22 180 180)" />
      <ellipse cx="180" cy="180" rx="155" ry="58" fill="none" stroke="#a18ab7" strokeWidth="1.5" opacity=".48" transform="rotate(40 180 180)" />
      <path d="m180 51 84 49v111l-84 49-84-49V100z" fill="#e9bbd3" fillOpacity=".78" stroke="#fff8fa" strokeWidth="5" />
      <rect x="143" y="103" width="74" height="145" rx="20" fill="#fff8fa" stroke="#c2185b" strokeWidth="3" />
      <rect x="164" y="89" width="32" height="18" rx="5" fill="#c2185b" />
      <rect x="154" y="184" width="13" height="48" rx="6" fill="#f4a7b9" />
      <rect x="174" y="163" width="13" height="69" rx="6" fill="#d5c1e3" />
      <rect x="194" y="140" width="13" height="92" rx="6" fill="#c2185b" />
      <path d="m68 262 7 14 15 2-11 11 2 15-13-7-13 7 2-15-11-11 15-2z" fill="#fff1b8" />
      <path d="m284 78 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#c2185b" />
    </svg>
  )
}

function RoleTicker() {
  const reducedMotion = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roleOptions.length), 3000)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  return (
    <span className="role-ticker" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={reducedMotion ? roleOptions[0] : roleOptions[roleIndex]} initial={{ y: '110%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-110%', opacity: 0 }} transition={{ type: 'spring', stiffness: 150, damping: 22 }}>
          {reducedMotion ? roleOptions[0] : roleOptions[roleIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function HeadshotArtwork({ className = '' }: { className?: string }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, y: 0 })
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    setTilt({ rotateX: (0.5 - y) * 4, rotateY: (x - 0.5) * 4, y: -4 })
  }

  return (
    <motion.div
      className={`headshot-frame ${className}`}
      animate={tilt}
      transition={{ type: 'spring', stiffness: 190, damping: 20 }}
      style={{ transformPerspective: 900 }}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setTilt({ rotateX: 0, rotateY: 0, y: 0 })}
    >
      <img src="/images/01-about-me/headshot-square.webp" alt="Professional portrait of Gunika Sohal" loading="lazy" decoding="async" />
    </motion.div>
  )
}

function AmbientSymbol({ kind, symbol }: { kind: string; symbol?: string }) {
  if (kind === 'network') {
    return <svg viewBox="0 0 48 48"><path d="M10 12 23 23 38 11M10 12l4 24 9-13 12 14 3-26M14 36l21-1M23 23l12 11" /><circle cx="10" cy="12" r="3" /><circle cx="23" cy="23" r="3" /><circle cx="38" cy="11" r="3" /><circle cx="14" cy="36" r="3" /><circle cx="35" cy="35" r="3" /></svg>
  }
  if (kind === 'chart') {
    return <svg viewBox="0 0 48 48"><path d="M8 39V9M8 39h34M14 32l8-10 7 4 11-15" /><path d="M34 11h6v6M14 35v-8M21 35V20M28 35v-5M35 35V17" /></svg>
  }
  if (kind === 'circuit') {
    return <svg viewBox="0 0 48 48"><path d="M7 14h12v8h10v-9h12M7 34h10v-8h12v9h12M19 14v-5M29 22h7v7M17 34v5" /><circle cx="7" cy="14" r="2.5" /><circle cx="41" cy="14" r="2.5" /><circle cx="7" cy="34" r="2.5" /><circle cx="41" cy="34" r="2.5" /><circle cx="19" cy="9" r="2" /><circle cx="17" cy="39" r="2" /></svg>
  }
  if (kind === 'qubit') {
    return <svg viewBox="0 0 48 48"><ellipse cx="24" cy="24" rx="18" ry="8" /><ellipse cx="24" cy="24" rx="18" ry="8" transform="rotate(60 24 24)" /><ellipse cx="24" cy="24" rx="18" ry="8" transform="rotate(120 24 24)" /><circle cx="24" cy="24" r="2.5" /></svg>
  }
  if (kind === 'matrix') return <span className="ambient-matrix">1 0<br />0 1</span>
  return <span className={`ambient-glyph ambient-glyph--${kind}`}>{symbol}</span>
}

function AmbientBackground() {
  const nodesRef = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let pointerX = 0
    let pointerY = 0
    let pointerClientX = -1000
    let pointerClientY = -1000
    let frame = 0

    const updatePositions = () => {
      frame = 0
      const scroll = window.scrollY
      nodesRef.current.forEach((node) => {
        if (!node) return
        const depth = Number(node.dataset.depth || 0)
        const x = pointerX * depth * 0.12
        const y = pointerY * depth * 0.12 - scroll * depth * 0.18
        node.style.setProperty('--parallax-x', `${x}px`)
        node.style.setProperty('--parallax-y', `${y}px`)
      })
    }
    const updateLighting = (clientX: number, clientY: number) => {
      nodesRef.current.forEach((node) => {
        if (!node) return
        const bounds = node.getBoundingClientRect()
        const distance = Math.hypot(clientX - (bounds.left + bounds.width / 2), clientY - (bounds.top + bounds.height / 2))
        node.classList.toggle('ambient-node--lit', distance < 170)
      })
    }
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updatePositions)
    }
    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType === 'touch' || !window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 760px)').matches) return
      pointerX = event.clientX - window.innerWidth / 2
      pointerY = event.clientY - window.innerHeight / 2
      pointerClientX = event.clientX
      pointerClientY = event.clientY
      updateLighting(pointerClientX, pointerClientY)
      scheduleUpdate()
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    scheduleUpdate()
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('pointermove', onPointerMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="ambient-background" aria-hidden="true">
      {ambientNodes.map((node, index) => (
        <div
          className={`ambient-node ambient-node--${node.kind} ${'far' in node && node.far ? 'ambient-node--far' : ''}`}
          data-depth={node.depth}
          data-edge={node.edge}
          key={`${node.kind}-${index}`}
          ref={(element) => { nodesRef.current[index] = element }}
          style={{ left: node.left, top: node.top, '--float-duration': `${12 + ((index * 7) % 19)}s`, '--float-delay': `-${(index * 3) % 17}s` } as CSSProperties}
        >
          <span className="ambient-shape"><AmbientSymbol kind={node.kind} symbol={'symbol' in node ? node.symbol : undefined} /></span>
        </div>
      ))}
    </div>
  )
}

function HeroVisual() {
  const [canUseCanvas, setCanUseCanvas] = useState(false)
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const eligible = window.matchMedia('(min-width: 760px) and (prefers-reduced-motion: no-preference)').matches
    if (!eligible || !host.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCanUseCanvas(true)
        observer.disconnect()
      }
    }, { rootMargin: '120px' })
    observer.observe(host.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`hero-art ${canUseCanvas ? 'hero-art--canvas' : ''}`} ref={host}>
      <div className="hero-art-orbit hero-art-orbit--one" />
      <div className="hero-art-orbit hero-art-orbit--two" />
      <div className="hero-art-label"><span className="status-dot" /> model in motion</div>
      {canUseCanvas ? <Suspense fallback={<BatteryFallback />}><HeroObject /></Suspense> : <BatteryFallback />}
      <span className="float-note float-note--top">✦ curious by design</span>
      <span className="float-note float-note--bottom">✦</span>
    </div>
  )
}

function Header({ dark, onTheme }: { dark: boolean; onTheme: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [burst, setBurst] = useState(false)
  const { pathname } = useLocation()
  const closeMenu = () => setMenuOpen(false)
  const logoClick = () => {
    setBurst(true)
    window.setTimeout(() => setBurst(false), 700)
  }
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" onClick={logoClick} aria-label="Gunika Sohal, home">
          <span className="brand-mark">g<span>.</span></span>
          <span className="brand-name">Gunika Sohal</span>
          {burst && <span className="brand-burst" aria-hidden="true">✦　♡　✦</span>}
        </Link>
        <nav className={`desktop-nav ${menuOpen ? 'desktop-nav--open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => <Link key={item.href} to={item.href} onClick={closeMenu} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-toggle" type="button" onClick={onTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Light theme' : 'Dark theme'}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link className="header-cta" to="/contact">Say hello <ArrowUpRight size={15} /></Link>
          <button className="icon-button menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function ProjectCard({ project, featured, selected, dimmed, onSelect }: { project: ProjectCardData; featured?: boolean; selected: boolean; dimmed: boolean; onSelect: (project: ProjectCardData) => void }) {
  return (
    <motion.article
      id={`project-card-${project.id}`}
      className={`project-card ${featured ? 'project-card--featured' : ''} ${selected ? 'project-card--selected' : ''} ${dimmed ? 'project-card--dimmed' : ''}`}
      layout
      animate={{ opacity: dimmed ? .48 : 1, scale: dimmed ? .97 : selected ? 1.015 : 1 }}
      transition={{ type: 'spring', stiffness: 190, damping: 22 }}
    >
      <button className="project-card-trigger" type="button" aria-expanded={selected} aria-controls="project-expansion" onClick={() => onSelect(project)}>
        {project.artwork && <span className={`project-art project-art--${project.artwork}`}><ProjectArtwork kind={project.artwork} /></span>}
        <span className="project-card-body">
          <span className="project-meta"><span>{project.dates}</span>{project.context && <><span className="meta-dot">·</span><span>{project.context}</span></>}</span>
          <span className="project-card-title" role="heading" aria-level={3}>{project.title}</span>
          {project.subtitle && project.subtitle !== project.title && <span className="project-subtitle">{project.subtitle}</span>}
          {project.description && <span className="project-description">{project.description}</span>}
          {project.id === 'voltquant' && <span className="metric-row"><span className="metric-badge"><Stat value="78.14%" countUp className="stat--compact" /><small>LOCO warning recall</small></span><span className="metric-badge metric-badge--lavender"><Stat value="86.63%" countUp className="stat--compact" /><small>balanced accuracy</small></span></span>}
          {project.id === 'vegetable-freshness' && <span className="metric-row"><span className="metric-badge"><Stat value="98.4%" countUp className="stat--compact" /><small>accuracy</small></span></span>}
          <span className="tag-row">{project.stack.slice(0, featured ? 5 : 4).map((tag) => <span className="tag" key={tag}>{tag}</span>)}{project.stack.length > (featured ? 5 : 4) && <span className="tag tag--more">+{project.stack.length - (featured ? 5 : 4)}</span>}</span>
          <span className="project-card-bottom">
            {project.repo ? <span className="repo-label"><CodeXml size={14} />{project.repo.replace('GitHub (', '').replace(')', '')}</span> : <span className="repo-label repo-label--quiet">Project details</span>}
            <span className="text-link">{selected ? 'Close details' : 'Explore project'} <ArrowUpRight size={16} /></span>
          </span>
        </span>
      </button>
    </motion.article>
  )
}

function ProjectExpansion({ project, onClose }: { project: ProjectCardData | null; onClose: () => void }) {
  return (
    <div className={`project-expansion-host ${project ? 'project-expansion-host--open' : ''}`} id="project-expansion">
      <AnimatePresence initial={false} mode="wait">
        {project && <motion.section key={project.id} className="project-expansion" role="region" aria-labelledby="project-expansion-title" initial={{ height: 0, opacity: 0, y: -8 }} animate={{ height: 'auto', opacity: 1, y: 0 }} exit={{ height: 0, opacity: 0, y: -8 }} transition={{ type: 'spring', stiffness: 150, damping: 24 }}>
          <div className="project-expansion-content">
            <div className="project-expansion-heading"><div><span className="eyebrow"><span className="eyebrow-marker" aria-hidden="true" />{project.dates}{project.context ? ` · ${project.context}` : ''}</span><h2 id="project-expansion-title">{project.title}</h2>{project.subtitle && project.subtitle !== project.title && <p>{project.subtitle}</p>}</div><button className="icon-button" type="button" aria-label="Collapse project details" onClick={onClose}><X size={18} /></button></div>
            {project.description && <p className="project-expansion-description">{project.description}</p>}
            {(project.id === 'voltquant' || project.id === 'vegetable-freshness') && <div className="metric-row project-expansion-metrics">{project.id === 'voltquant' ? <><span className="metric-badge"><Stat value="78.14%" countUp className="stat--compact" /><small>LOCO warning recall</small></span><span className="metric-badge metric-badge--lavender"><Stat value="86.63%" countUp className="stat--compact" /><small>balanced accuracy</small></span></> : <span className="metric-badge"><Stat value="98.4%" countUp className="stat--compact" /><small>accuracy</small></span>}</div>}
            {project.highlights.length > 0 && <ul className="detail-list">{project.highlights.map((highlight) => <li key={highlight}><span className="list-spark">·</span>{highlight}</li>)}</ul>}
            {project.stack.length > 0 && <div className="project-expansion-stack"><span className="eyebrow">Stack</span><div className="tag-row">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>}
            {(project.repo || project.extraLink) && <div className="project-expansion-links">{project.repo && <span className="repo-label"><CodeXml size={15} />{project.repo}</span>}{project.extraLink && <span className="repo-label">{project.extraLink}</span>}</div>}
          </div>
        </motion.section>}
      </AnimatePresence>
    </div>
  )
}

function HomePage({ selectedProject, onSelectProject, onCloseProject }: { selectedProject: ProjectCardData | null; onSelectProject: (project: ProjectCardData) => void; onCloseProject: () => void }) {
  const featured = featuredProjects.map((project) => ({ ...project, category: [project.category] }))
  return (
    <>
      <section className="hero-section" id="top" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hand-note">hi, I’m <ArrowDownRight size={23} /></div>
            <p className="hero-kicker"><RoleTicker /></p>
            <motion.h1 id="hero-title" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .16 } } }}>
              <span className="hero-word-mask"><motion.span variants={{ hidden: { y: '110%', opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 135, damping: 17 } } }}>Gunika</motion.span></span>
              <span className="hero-word-mask"><motion.em variants={{ hidden: { y: '110%', opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 135, damping: 17 } } }}>Sohal.</motion.em></span>
            </motion.h1>
            <p className="hero-role">{site.role}</p>
            <p className="hero-intro">{personal.heroDescription}</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/projects">View projects <ArrowDown size={16} /></Link>
              <a className="button button-secondary" href={site.githubUrl} target="_blank" rel="noreferrer"><CodeXml size={17} /> GitHub <ArrowUpRight size={15} /></a>
              <a className="button button-secondary" href={site.linkedinUrl} target="_blank" rel="noreferrer"><Link2 size={17} /> LinkedIn <ArrowUpRight size={15} /></a>
              <a className="resume-link" href={site.resumeUrl}>Resume <ArrowUpRight size={14} /></a>
            </div>
            <div className="hero-footnote"><span className="footnote-line" />{personal.heroLine}<Sparkles size={14} /></div>
          </div>
          <Reveal className="hero-visual-wrap" delay={0.14}><HeroVisual /></Reveal>
        </div>
        <div className="hero-bottomline"><span>scroll to explore</span><span className="bottomline-dots">✦　✦　✦</span><span>ECE · TIET</span></div>
      </section>

      <section className="section home-about-section">
        <div className="content-wrap home-about-layout">
          <Reveal><HeadshotArtwork className="home-headshot" /></Reveal>
          <div>
            <SectionHeading eyebrow="A little about me" title={personal.aboutHeadingLines} note="The work is technical. The questions are human." />
            <p className="home-about-copy">{personal.about[0]}</p>
            <Link className="text-link page-inline-link" to="/about">More about me <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section projects-section home-projects-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="Selected work" title="Projects with a pulse." note="Machine learning, connected to the systems around it." />
          <div className="featured-grid">
            {featured.map((project, index) => <Reveal key={project.id} delay={index * 0.06}><ProjectCard project={project} featured selected={selectedProject?.id === project.id} dimmed={Boolean(selectedProject && selectedProject.id !== project.id)} onSelect={onSelectProject} /></Reveal>)}
          </div>
          <ProjectExpansion project={selectedProject} onClose={onCloseProject} />
          <div className="home-more-link"><Link className="button button-secondary" to="/projects">Explore all projects <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section home-next-section">
        <div className="content-wrap home-next-grid">
          <article><span className="eyebrow">Currently</span><h2>{personal.education.institution}</h2><p>{personal.education.degree} · {personal.education.dates}</p><Link className="text-link" to="/about">Education & about <ArrowUpRight size={16} /></Link></article>
          <article><span className="eyebrow">Latest experience</span><h2>{experience.role}</h2><p>{experience.dates}</p><Link className="text-link" to="/experience">Experience & leadership <ArrowUpRight size={16} /></Link></article>
          <article className="home-contact-card"><span className="eyebrow">Say hello</span><h2>Have a thoughtful challenge?</h2><p>Let’s talk about research, engineering, or what comes next.</p><Link className="button button-primary" to="/contact">Get in touch <ArrowUpRight size={16} /></Link></article>
        </div>
      </section>
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About Gunika" title={personal.aboutHeadingLines} description={personal.heroLine} />
      <section className="section about-page-section">
        <div className="content-wrap about-story-layout">
          <Reveal><HeadshotArtwork className="about-headshot" /></Reveal>
          <div className="about-story-copy">{personal.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p className="about-motto">“{personal.motto}”</p></div>
        </div>
      </section>
      <section className="section education-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="Education" title="Learning across systems." />
          <div className="education-card education-card--wide">
            <div className="education-card-heading"><span className="eyebrow">{personal.education.dates}</span><h3>{personal.education.institution}</h3><p>{personal.education.degree}</p></div>
            <div className="education-stats">
              <Stat value={personal.education.cgpa} label="CGPA" countUp className="stat--education" />
              <Stat value={personal.education.classXii} label="Class XII (CBSE, Science)" countUp className="stat--education" />
            </div>
          </div>
        </div>
      </section>
      <section className="section skills-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="Technical toolkit" title="Skills, by toolkit." />
          <SkillsMarquee />
          <div className="skills-layout"><div className="skills-intro"><span className="skills-flower">✿</span><h3>Built across<br /><em>the stack.</em></h3><p>From models and data pipelines to hardware and deployment.</p></div><div className="skill-groups">{skills.map((group, index) => <Reveal className="skill-group" key={group.category} delay={index * 0.04}><h3>{group.category}</h3><div className="skill-pills">{group.items.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}</div></Reveal>)}</div></div>
        </div>
      </section>
      <section className="section interests-section">
        <div className="content-wrap">
          <SectionHeading eyebrow="Beyond the code" title="Little things I love." note="A few details that make the person behind the projects." />
          <div className="interests-grid">
            <article className="interest-card interest-card--books"><span className="card-index">THE BOOKSHELF</span><h3>Stories that linger</h3><p>Psychological thrillers, murder mysteries, fantasy and historical fiction.</p><div className="interest-tags">{personal.interests.books.map((book) => <span key={book}>{book}</span>)}</div></article>
            <article className="interest-card interest-card--music"><span className="card-index">THE SOUNDTRACK</span><h3>Currently on repeat</h3><div className="interest-tags">{personal.interests.artists.map((artist) => <span key={artist}>{artist}</span>)}</div><p>No embedded audio; just the artists I enjoy.</p></article>
            <article className="interest-card interest-card--list"><span className="card-index">LITTLE THINGS</span><ul>{personal.interests.list.map((item) => <li key={item}>{item}</li>)}</ul></article>
          </div>
          <div className="fun-facts-block"><SectionHeading eyebrow="Fun facts" title="A few things about me." /><div className="fun-facts-grid">{personal.funFacts.map((fact, index) => <div key={fact}><span>0{index + 1}</span><p>{fact}</p></div>)}</div></div>
        </div>
      </section>
      <section className="section travel-section">
        <div className="content-wrap travel-layout travel-layout--text-only"><div><SectionHeading eyebrow="Travel diaries" title={personal.travel.title} /><p>{personal.travel.description}</p><span className="eyebrow">A new place, a new perspective</span></div></div>
      </section>
      <section className="section aspirations-section">
        <div className="content-wrap aspirations-layout"><div><SectionHeading eyebrow="Dreams and aspirations" title="A work in progress — and happily so." /></div><ul>{personal.aspirations.map((item) => <li key={item}><span>✦</span>{item}</li>)}</ul></div>
      </section>
    </>
  )
}

function SkillsMarquee() {
  const items = [...new Set(skills.flatMap((group) => group.items))]
  return (
    <div className="skills-marquee" aria-label="Technical skills">
      <div className="skills-marquee-track">
        {[...items, ...items].map((item, index) => <span className="skills-marquee-item" key={`${item}-${index}`}>{item}</span>)}
      </div>
    </div>
  )
}

function ProjectsPage({ activeFilter, onFilterChange, visibleProjects, selectedProject, onSelectProject, onCloseProject }: {
  activeFilter: (typeof filters)[number]
  onFilterChange: (filter: (typeof filters)[number]) => void
  visibleProjects: readonly ProjectCardData[]
  selectedProject: ProjectCardData | null
  onSelectProject: (project: ProjectCardData) => void
  onCloseProject: () => void
}) {
  const featured = featuredProjects.map((project) => ({ ...project, category: [project.category] }))
  return (
    <>
      <PageIntro eyebrow="Selected work" title="Projects with a pulse." description="Machine learning, connected to the systems around it." />
      <section className="section projects-section projects-page-section">
        <div className="content-wrap">
          <h2 className="subsection-title">Featured projects</h2>
          <div className="featured-grid">{featured.map((project, index) => <Reveal key={project.id} delay={index * 0.06}><ProjectCard project={project} featured selected={selectedProject?.id === project.id} dimmed={Boolean(selectedProject && selectedProject.id !== project.id)} onSelect={onSelectProject} /></Reveal>)}</div>
          <div className="project-tools"><div><span className="eyebrow">More work</span><h3>Explore by discipline</h3></div><div className="filter-list" role="group" aria-label="Filter projects by category">{filters.map((filter) => <button key={filter} type="button" className={`filter-button ${activeFilter === filter ? 'filter-button--active' : ''}`} aria-pressed={activeFilter === filter} onClick={() => onFilterChange(filter)}>{filter}</button>)}</div></div>
          <motion.div className="more-projects-grid" layout><AnimatePresence mode="popLayout">{visibleProjects.map((project) => <motion.div key={project.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: selectedProject && selectedProject.id !== project.id ? .48 : 1, y: 0, scale: selectedProject && selectedProject.id !== project.id ? .97 : 1 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.22 }}><ProjectCard project={project} selected={selectedProject?.id === project.id} dimmed={Boolean(selectedProject && selectedProject.id !== project.id)} onSelect={onSelectProject} /></motion.div>)}</AnimatePresence></motion.div>
          <ProjectExpansion project={selectedProject} onClose={onCloseProject} />
        </div>
      </section>
    </>
  )
}

function ResearchPage() {
  return (
    <>
      <PageIntro eyebrow="Research" title="Ideas, tested in the open." description="Conference presentations and work in progress across health and cybersecurity." />
      <section className="section research-section research-page-section">
        <div className="content-wrap">
          <div className="timeline research-timeline">{research.map((item, index) => <Reveal className="timeline-row" key={item.title} delay={index * 0.07}><div className="timeline-marker"><span aria-hidden="true" /></div><article className="timeline-card"><span className="timeline-number">0{index + 1}</span><span className="eyebrow">{index === 2 ? 'In preparation' : 'Research'}</span><h3><InlineNumbers text={item.title} /></h3><span className="timeline-role"><InlineNumbers text={item.role} /></span>{item.description && <p>{item.description}</p>}</article></Reveal>)}</div>
          <div className="research-image-block"><SectionHeading eyebrow="Conference moments" title="People, papers and presentations." /><PhotoGallery images={personal.researchPhotos} className="research-gallery" /></div>
        </div>
      </section>
    </>
  )
}

function ExperiencePage() {
  return (
    <>
      <PageIntro eyebrow="Experience & community" title="Built with a team." description="Professional work, student leadership and the coordination behind bringing plans to life." />
      <section className="section experience-section experience-page-section">
        <div className="content-wrap">
          <div className="timeline experience-timeline">
            <Reveal className="timeline-row"><div className="timeline-marker"><span aria-hidden="true" /></div><article className="timeline-card"><span className="timeline-number">01</span><span className="eyebrow">Prophecy</span><h3>{experience.role}</h3><span className="timeline-role">{experience.dates}</span><ul className="detail-list">{experience.highlights.map((item) => <li key={item}><span className="list-spark">·</span>{item}</li>)}</ul></article></Reveal>
            <Reveal className="timeline-row"><div className="timeline-marker"><span aria-hidden="true" /></div><article className="timeline-card"><span className="timeline-number">02</span><span className="eyebrow">Upcoming</span><h3>{personal.nextInternship.organization}</h3><span className="timeline-role">{personal.nextInternship.role} · {personal.nextInternship.joining}</span><p>{personal.nextInternship.description}</p></article></Reveal>
          </div>
          <div className="leadership-page-block"><SectionHeading eyebrow="Leadership & activities" title="People, community, and coordination." /><div className="leadership-grid">{leadership.map((item, index) => <Reveal className="leadership-item" key={item.role} delay={index * 0.05}><span className="leadership-number">0{index + 1}</span><div><h3><InlineNumbers text={item.role} /></h3><p><InlineNumbers text={item.details} /></p></div><ArrowUpRight className="leadership-arrow" size={17} /></Reveal>)}</div></div>
        </div>
      </section>
    </>
  )
}

function AchievementsPage() {
  return (
    <>
      <PageIntro eyebrow="Selected achievements" title="Good work, recognized." description="Academic, competition, coding and patent milestones." />
      <section className="section achievements-section achievements-page-section">
        <div className="content-wrap"><div className="achievement-grid">{achievements.map((item, index) => <Reveal key={item.label} delay={index * 0.05}><article className={`achievement-card achievement-card--${index + 1}`}><span className="achievement-spark" aria-hidden="true">{index % 2 === 0 ? '✦' : '✿'}</span><Stat value={item.value} countUp={item.kind === 'number'} className="stat--achievement" /><p>{item.label}</p></article></Reveal>)}</div></div>
      </section>
    </>
  )
}

function ContactPage({ onCopy, copied }: { onCopy: () => void; copied: boolean }) {
  return (
    <section className="contact-section contact-page-section" aria-labelledby="contact-title">
      <div className="content-wrap contact-wrap">
        <div className="contact-copy"><span className="eyebrow">Open to thoughtful work</span><h1 id="contact-title">Let’s build<br /><em>something useful.</em></h1><p>Have a project, a research question, or a role in mind? I’d love to hear about it.</p><span className="contact-signoff">warmly, Gunika <span>♡</span></span></div>
        <div className="contact-letter"><div className="letter-top"><span>WRITE ME A NOTE</span><Mail size={18} /></div><div className="email-row"><span>{site.email}</span><button className="copy-button" type="button" onClick={onCopy} aria-label="Copy email address" title="Copy email address">{copied ? <Check size={17} /> : <span>copy</span>}</button></div><div className="letter-links"><a href={site.linkedinUrl} target="_blank" rel="noreferrer"><Link2 size={17} /> LinkedIn <ArrowUpRight size={14} /></a><a href={site.githubUrl} target="_blank" rel="noreferrer"><CodeXml size={17} /> GitHub <ArrowUpRight size={14} /></a></div><div className="letter-seal"><Heart size={18} fill="currentColor" /></div></div>
        <span className="contact-side-note">good things start<br />with a conversation <ArrowDownRight size={20} /></span>
      </div>
    </section>
  )
}

function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(frame); lenis.destroy() }
  }, [])
  return null
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

function CursorEffects() {
  useEffect(() => {
    const spotlight = document.createElement('div')
    spotlight.className = 'cursor-spotlight'
    const ring = document.createElement('div')
    ring.className = 'cursor-ring'
    document.body.append(spotlight, ring)
    let frame = 0
    let cursorX = -1000
    let cursorY = -1000
    let activeCard: HTMLElement | null = null
    let activeMagnet: HTMLElement | null = null
    const cardSelector = '.project-card, .about-card, .interest-card, .achievement-card, .skill-group, .research-card, .timeline-card, .education-card, .experience-card, .leadership-item, .contact-letter, .next-role-card, .home-next-grid article'
    const magnetSelector = '.button, .header-cta, .resume-link, .icon-button, .filter-button'
    const clearElement = (element: HTMLElement | null, className: string) => {
      if (!element) return
      element.classList.remove(className)
      element.style.removeProperty('--spot-x')
      element.style.removeProperty('--spot-y')
      element.style.removeProperty('--tilt-x')
      element.style.removeProperty('--tilt-y')
      element.style.removeProperty('--mag-x')
      element.style.removeProperty('--mag-y')
    }
    const renderCursor = () => {
      frame = 0
      spotlight.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`
      ring.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`
    }
    const onPointerMove = (event: PointerEvent) => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)').matches) return
      cursorX = event.clientX
      cursorY = event.clientY
      const target = event.target instanceof Element ? event.target : null
      ring.classList.toggle('cursor-ring--over', Boolean(target?.closest('a, button, [role="button"]')))
      if (!frame) frame = requestAnimationFrame(renderCursor)
      const cardContainer = target?.closest<HTMLElement>(cardSelector) ?? null
      const card = cardContainer?.matches('.project-card') ? cardContainer.querySelector<HTMLElement>('.project-card-trigger') ?? cardContainer : cardContainer
      if (card !== activeCard) {
        clearElement(activeCard, 'cursor-card-active')
        activeCard = card
      }
      if (card) {
        const bounds = card.getBoundingClientRect()
        const x = (event.clientX - bounds.left) / bounds.width
        const y = (event.clientY - bounds.top) / bounds.height
        card.style.setProperty('--spot-x', `${x * 100}%`)
        card.style.setProperty('--spot-y', `${y * 100}%`)
        card.style.setProperty('--tilt-x', `${(0.5 - y) * 2.4}deg`)
        card.style.setProperty('--tilt-y', `${(x - 0.5) * 2.4}deg`)
        card.classList.add('cursor-card-active')
      }

      const magnet = target?.closest<HTMLElement>(magnetSelector) ?? null
      if (magnet !== activeMagnet) clearElement(activeMagnet, 'cursor-magnet-active')
      activeMagnet = magnet
      if (magnet) {
        const bounds = magnet.getBoundingClientRect()
        magnet.style.setProperty('--mag-x', `${(event.clientX - bounds.left - bounds.width / 2) * 0.11}px`)
        magnet.style.setProperty('--mag-y', `${(event.clientY - bounds.top - bounds.height / 2) * 0.11}px`)
        magnet.classList.add('cursor-magnet-active')
      }
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      cancelAnimationFrame(frame)
      activeCard?.classList.remove('cursor-card-active')
      activeMagnet?.classList.remove('cursor-magnet-active')
      spotlight.remove()
      ring.remove()
    }
  }, [])
  return null
}

function App() {
  const [dark, setDark] = useState(false)
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectCardData | null>(null)
  const [copied, setCopied] = useState(false)
  const [notice, setNotice] = useState('')
  const { pathname } = useLocation()
  const visibleProjects = useMemo(() => projects.filter((project) => activeFilter === 'All' || project.category.some((category) => category === activeFilter)), [activeFilter])

  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedProject(null) }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  const toggleProject = (project: ProjectCardData) => {
    const next = selectedProject?.id === project.id ? null : project
    setSelectedProject(next)
    if (next) window.setTimeout(() => document.getElementById(`project-card-${next.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80)
  }

  useEffect(() => {
    const root = document.querySelector('.portfolio')
    const sections = [...document.querySelectorAll<HTMLElement>('main > section')]
    if (!root || sections.length === 0) return
    root.classList.add('has-scroll-effects')
    sections.forEach((section) => {
      section.classList.add('scroll-reveal-section')
      section.querySelectorAll<HTMLElement>('.section-heading, .project-card, .research-card, .timeline-card, .education-card, .experience-card, .interest-card, .achievement-card, .skill-group, .contact-letter').forEach((item, index) => {
        item.classList.add('scroll-reveal-item')
        item.style.setProperty('--reveal-order', String(index))
      })
    })
    const updateCurrent = () => {
      const center = window.innerHeight * 0.48
      let active: HTMLElement | null = null
      let closestDistance = Number.POSITIVE_INFINITY
      sections.forEach((section) => {
        const bounds = section.getBoundingClientRect()
        const distance = Math.abs((bounds.top + Math.min(bounds.height, window.innerHeight)) / 2 - center)
        if (bounds.bottom > 0 && bounds.top < window.innerHeight && distance < closestDistance) {
          closestDistance = distance
          active = section
        }
      })
      sections.forEach((section) => section.classList.toggle('section-current', section === active))
      const timeline = document.querySelector<HTMLElement>('.timeline')
      if (timeline) {
        const bounds = timeline.getBoundingClientRect()
        const progress = Math.max(0, Math.min(1, (window.innerHeight * .78 - bounds.top) / (bounds.height + window.innerHeight * .2)))
        timeline.style.setProperty('--timeline-progress', String(progress))
      }
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const section = entry.target as HTMLElement
        section.classList.add('section-revealed')
        section.querySelectorAll('.scroll-reveal-item').forEach((item) => item.classList.add('scroll-item-revealed'))
      })
      updateCurrent()
    }, { threshold: [0.08, 0.2, 0.4], rootMargin: '-8% 0px -12% 0px' })
    sections.forEach((section) => observer.observe(section))
    window.addEventListener('scroll', updateCurrent, { passive: true })
    updateCurrent()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateCurrent)
      root.classList.remove('has-scroll-effects')
      sections.forEach((section) => section.classList.remove('scroll-reveal-section', 'section-revealed', 'section-current'))
    }
  }, [pathname])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setNotice('Email address copied')
      window.setTimeout(() => { setCopied(false); setNotice('') }, 1800)
    } catch {
      setNotice(`Email: ${site.email}`)
      window.setTimeout(() => setNotice(''), 3000)
    }
  }

  const knownPage = ['/', '/about', '/projects', '/research', '/experience', '/achievements', '/contact'].includes(pathname)

  return (
    <MotionConfig reducedMotion="user">
      <div className={`portfolio ${dark ? 'theme-dark' : ''}`} id="top">
        <SmoothScroll />
        <CursorEffects />
        <ScrollProgressBar />
        <AmbientBackground />
        <Header dark={dark} onTheme={() => setDark(!dark)} />
        <main>
          {pathname === '/' && <HomePage selectedProject={selectedProject} onSelectProject={toggleProject} onCloseProject={() => setSelectedProject(null)} />}
          {pathname === '/about' && <AboutPage />}
          {pathname === '/projects' && <ProjectsPage activeFilter={activeFilter} onFilterChange={(filter) => { setActiveFilter(filter); setSelectedProject(null) }} visibleProjects={visibleProjects} selectedProject={selectedProject} onSelectProject={toggleProject} onCloseProject={() => setSelectedProject(null)} />}
          {pathname === '/research' && <ResearchPage />}
          {pathname === '/experience' && <ExperiencePage />}
          {pathname === '/achievements' && <AchievementsPage />}
          {pathname === '/contact' && <ContactPage onCopy={copyEmail} copied={copied} />}
          {!knownPage && <PageIntro eyebrow="Page not found" title="Let’s find our way back." description="That page is not part of this portfolio." />}
        </main>
        <footer className="site-footer"><div className="content-wrap footer-inner"><Link className="footer-brand" to="/">g<span>.</span> Gunika Sohal</Link><p>{site.education}</p><Link className="back-top" to="/">Back home <ChevronDown size={15} /></Link></div><span className="footer-bottom">Designed with care <span>✦</span></span></footer>
        <AnimatePresence>{notice && <motion.div className="copy-notice" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>{notice}</motion.div>}</AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App