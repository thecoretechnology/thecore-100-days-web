import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { faqs, projects, services } from './data.js'

gsap.registerPlugin(ScrollTrigger)
const A = `${import.meta.env.BASE_URL}assets/`

function usePageMotion() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const context = gsap.context(() => {
      gsap.fromTo('.page-in', { opacity: 0 }, { opacity: 1, duration: .55, ease: 'power2.out' })
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } })
      })
    })
    ScrollTrigger.refresh()
    return () => context.revert()
  }, [location.pathname])
}

function Logo() {
  return <Link to="/" className="logo" aria-label="Fuzz home">Fuzz</Link>
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  return <header className="site-header">
    <Logo />
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"><span></span><span></span><span></span></button>
    <nav className={open ? 'nav-open' : ''}>
      <NavLink to="/work">WORK</NavLink><NavLink to="/studio">STUDIO</NavLink><NavLink to="/contact">CONTACT</NavLink>
      <Link className="pill pill--light nav-cta" to="/contact">LET’S TALK <b>↗</b></Link>
    </nav>
  </header>
}

function Footer() {
  return <>
    <section className="footer-cta" data-reveal><h2>GOT A BRAND THAT<br/>NEEDS A FACE?</h2><Link className="pill pill--light" to="/contact">START A PROJECT <b>↗</b></Link></section>
    <footer className="site-footer">
      <div className="footer-logo">Fuzz</div>
      <div className="footer-links"><div><b>PAGES</b><Link to="/">Home</Link><Link to="/work">Work</Link><Link to="/studio">Studio</Link><Link to="/contact">Contact</Link></div><div><b>FOLLOW</b><a href="https://instagram.com/">Instagram</a><a href="https://dribbble.com/">Dribbble</a><a href="https://linkedin.com/">LinkedIn</a></div><div><b>SAY HELLO</b><a href="mailto:hello@yourstudio.com">hello@yourstudio.com</a><span>Lisbon &amp; remote</span></div></div>
      <div className="footer-bottom"><span>© 2026 Fuzz Studio. All rights reserved.</span><span>Designed and built in Framer</span></div>
    </footer>
  </>
}

function FuzzyCursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    const cursor = ref.current
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf
    const move = (e) => { tx = e.clientX; ty = e.clientY; cursor.classList.remove('idle') }
    const down = () => cursor.classList.add('squash')
    const up = () => cursor.classList.remove('squash')
    const over = (e) => {
      const card = e.target.closest('[data-project]')
      const interactive = e.target.closest('a,button,input,select,textarea')
      cursor.classList.toggle('view', !!card)
      cursor.classList.toggle('smile', !!interactive && !card)
      cursor.dataset.label = card ? 'VIEW' : ''
    }
    const animate = () => { x += (tx - x) * .16; y += (ty - y) * .16; cursor.style.transform = `translate3d(${x}px,${y}px,0)`; raf = requestAnimationFrame(animate) }
    let idle = setInterval(() => cursor.classList.toggle('blink'), 2800)
    addEventListener('pointermove', move); addEventListener('pointerdown', down); addEventListener('pointerup', up); document.addEventListener('pointerover', over); animate()
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerdown', down); removeEventListener('pointerup', up); document.removeEventListener('pointerover', over); cancelAnimationFrame(raf); clearInterval(idle) }
  }, [])
  return <div ref={ref} className="fuzzy-cursor" aria-hidden="true"><img className="cursor-normal" src={`${A}cursor-default.avif`}/><img className="cursor-happy" src={`${A}cursor-smile.avif`}/><span>VIEW</span></div>
}

function Layout({ children }) {
  usePageMotion()
  return <div className="page-in"><Header />{children}<Footer/><FuzzyCursor/></div>
}

function CharacterHero() {
  const stage = useRef(null)
  const video = useRef(null)
  const [sound, setSound] = useState(false)
  const [hello, setHello] = useState(false)
  useEffect(() => {
    const el = stage.current
    let px = 0, py = 0, tx = 0, ty = 0, raf
    const move = (e) => { const r = el.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 18; ty = ((e.clientY - r.top) / r.height - .5) * 12 }
    const animate = () => { px += (tx - px) * .08; py += (ty - py) * .08; el.style.setProperty('--rx', `${-py}deg`); el.style.setProperty('--ry', `${px}deg`); raf = requestAnimationFrame(animate) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', () => { tx = 0; ty = 0 }); animate()
    const timer = setTimeout(() => setHello(true), 4000)
    return () => { el.removeEventListener('pointermove', move); cancelAnimationFrame(raf); clearTimeout(timer) }
  }, [])
  useEffect(() => { if (!video.current) return; video.current.src = `${A}${hello ? 'fuzz-hello.mp4' : 'fuzz-idle.mp4'}`; video.current.muted = !sound; video.current.play().catch(()=>{}) }, [hello, sound])
  return <section className="hero">
    <div ref={stage} className="character-stage"><video ref={video} playsInline autoPlay loop={!hello} muted={!sound} poster={`${A}fuzz-hero.avif`} onEnded={() => setHello(false)}/></div>
    <div className="hero-left"><div className="eyebrow"><span></span>SAY HI. HE’S WATCHING. <button onClick={() => setSound(!sound)}>{sound ? '◉ SOUND ON' : '⌁ SOUND OFF'}</button></div><h1>BRANDS THAT<br/>TURN HEADS.</h1></div>
    <div className="hero-copy"><p>Fuzz is a small creative studio making brand identities, websites and characters with a little too much personality.</p><Link className="pill pill--light" to="/contact">START A PROJECT <b>↗</b></Link></div>
  </section>
}

function ProjectCard({ project, index }) {
  return <Link to={`/work/${project.slug}`} className={`project-card project-card--${index % 4}`} data-project data-reveal><div className="project-image"><img src={`${A}${project.image}`} alt={`${project.name} project`}/></div><div className="project-meta"><h3>{project.name}</h3><span>{project.type}</span><span>{project.year}</span></div><p>{project.blurb}</p></Link>
}

function Home() {
  const [faq, setFaq] = useState(null)
  return <Layout><main>
    <CharacterHero/>
    <section className="statement cream"><div className="section-tag" data-reveal><i/>THE STUDIO</div><h2 data-reveal>WE’RE A SMALL STUDIO FOR BRANDS THAT WOULD RATHER BE REMEMBERED THAN RECOGNISED.</h2><div className="statement-copy" data-reveal><p>Identity, packaging, websites and characters, made by a team small enough that you’ll always talk to the people doing the work.</p><Link className="text-link" to="/studio">ABOUT THE STUDIO ↗</Link></div></section>
    <section className="work-section red"><div className="section-head" data-reveal><h2>SELECTED WORK</h2><Link className="text-link" to="/work">ALL PROJECTS ↗</Link></div><div className="project-grid">{projects.slice(0,4).map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div></section>
    <section className="services cream"><div className="section-tag" data-reveal><i/>WHAT WE DO</div><h2 data-reveal>FOUR THINGS WE’RE<br/>VERY GOOD AT.</h2><div className="service-list">{services.map(s=><article key={s[0]} data-reveal><b>{s[0]}</b><h3>{s[1]}</h3><p>{s[2]}</p></article>)}</div></section>
    <div className="marquee"><div>{['BRAND IDENTITY','PACKAGING','WEBSITES','CHARACTERS','MOTION','3D','BRAND IDENTITY','PACKAGING'].map((x,i)=><span key={i}>{x}<i>✦</i></span>)}</div></div>
    <section className="stats brown"><div className="section-tag" data-reveal><i/>IN NUMBERS</div><div className="stats-grid"><article data-reveal><strong>12+</strong><p>Years making brands people remember</p></article><article data-reveal><strong>140</strong><p>Brands launched, from bakeries to banks</p></article><article data-reveal><strong>1</strong><p>Very curly mascot keeping an eye on things</p></article></div></section>
    <section className="quote red"><blockquote data-reveal>THEY GAVE OUR BAKERY A FACE PEOPLE ACTUALLY SMILE AT. OUR BOXES LEAVE THE SHOP AND COME BACK AS PHOTOS.</blockquote><p data-reveal>LENA ORTIZ — FOUNDER, MOONBAKE</p></section>
    <section className="faq cream"><div className="faq-intro"><div className="section-tag" data-reveal><i/>GOOD TO KNOW</div><h2 data-reveal>QUESTIONS,<br/>ANSWERED.</h2><p>Still curious? Send us a note and a real person will reply within two working days.</p></div><div className="faq-list">{faqs.map((item,i)=><article className={faq===i?'open':''} key={item[0]}><button onClick={()=>setFaq(faq===i?null:i)}><span>{item[0]}</span><b>{faq===i?'−':'+'}</b></button><div><p>{item[1]}</p></div></article>)}</div></section>
  </main></Layout>
}

function Work() { return <Layout><main><section className="page-hero"><div className="section-tag"><i/>WORK</div><h1>WORK WE’RE<br/>PROUD OF.</h1><p>A few of the bakeries, banks, bike shops and bands we’ve helped look the part. Tap any project for the full story.</p></section><section className="work-section work-page"><div className="project-grid">{projects.map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div></section></main></Layout> }

function Studio() {
  return <Layout><main><section className="page-hero studio-hero"><div><div className="section-tag"><i/>STUDIO</div><h1>A TINY STUDIO WITH A BIG CRUSH ON BRANDS.</h1><p>Fuzz started at a kitchen table with one laptop and a very curly mascot. Today we’re a small team of designers, illustrators and makers helping independent brands feel human, friendly and impossible to forget.</p></div><img src={`${A}studio.avif`} alt="Fuzz sketching at a studio desk"/></section>
  <section className="values cream"><h2 data-reveal>HOW WE LIKE TO WORK</h2><div>{[['CURIOUS FIRST','We ask a lot of questions before we draw anything, so the work is built on what makes you different.'],['CHARACTERS, NOT CLIP ART','Mascots, illustrations and motion made for you, so nobody else can show up looking like your brand.'],['SMALL TEAM, DIRECT LINE','No account managers or hand-offs. You talk to the designers and makers doing the work every day.']].map(x=><article data-reveal key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></section>
  <section className="services studio-services red"><div className="section-tag"><i/>SERVICES</div><h2>WHAT WE MAKE</h2><div className="service-list">{services.map(s=><article key={s[0]} data-reveal><b>{s[0]}</b><h3>{s[1]}</h3><p>{s[2]}</p></article>)}</div></section>
  <section className="process cream"><h2 data-reveal>FROM HELLO TO LAUNCH</h2><div>{[['01','DISCOVER','A kickoff call, a workshop and a lot of looking around, so we understand your brand and your people.'],['02','DEFINE','We agree on the idea, the tone and a clear plan, with a fixed timeline and price.'],['03','DESIGN','Concepts, refinements and real-world tests on packaging, screens and signs, with you at every step.'],['04','DELIVER','Final files, a brand guide and a launch kit, plus a check-in a month later to see how it’s going.']].map(x=><article data-reveal key={x[0]}><b>{x[0]}</b><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div></section></main></Layout>
}

function Contact() {
  const [sent,setSent]=useState(false)
  return <Layout><main><section className="contact-page"><div className="contact-copy"><div className="section-tag"><i/>CONTACT</div><h1>LET’S TALK.</h1><p>Tell us a little about your brand and what you’re hoping to make. We reply to every message within two working days.</p><a href="mailto:hello@yourstudio.com">hello@yourstudio.com</a><b>LISBON &amp; REMOTE, MONDAY TO FRIDAY</b></div><form onSubmit={e=>{e.preventDefault();setSent(true);e.currentTarget.reset()}}><div className="section-tag"><i/>START A PROJECT</div><label>Your name<input required name="name" placeholder="Jane Smith"/></label><label>Email<input required type="email" name="email" placeholder="jane@company.com"/></label><label>Company<input name="company" placeholder="Moonbake Bakery"/></label><label>Budget<select required defaultValue=""><option value="" disabled>Choose a range</option><option>Under $10k</option><option>$10k to $25k</option><option>$25k and up</option></select></label><label>Message<textarea required name="message" placeholder="Tell us about your brand and what you need"/></label><button className="pill pill--dark">SEND MESSAGE ↗</button>{sent&&<p className="success">Thanks — your message is ready. We’ll be in touch within two working days.</p>}</form></section></main></Layout>
}

function ProjectPage() {
  const { slug } = useParams(); const project = projects.find(p=>p.slug===slug); const index=projects.findIndex(p=>p.slug===slug); const next=projects[index+1]
  if(!project) return <NotFound/>
  return <Layout><main><section className="case-hero"><Link to="/work">← &nbsp; ALL WORK</Link><div className="case-type"><span>{project.type}</span><span>{project.year}</span></div><h1>{project.name}</h1><p>{project.blurb}</p><div className="case-facts"><div><b>CLIENT</b><span>{project.client}</span></div><div><b>SERVICES</b><span>{project.services}</span></div><div><b>YEAR</b><span>{project.year}</span></div></div></section><section className="case-image"><img src={`${A}${project.image}`} alt={`${project.name} project`}/></section><section className="case-story cream">{[['THE BRIEF',project.brief],['WHAT WE MADE',project.made],['THE RESULT',project.result]].map(x=><article data-reveal key={x[0]}><h2>{x[0]}</h2><p>{x[1]}</p></article>)}</section><section className="next-project">{next?<><span>NEXT PROJECT</span><Link to={`/work/${next.slug}`}>{next.name} ↗</Link></>:null}<Link className="text-link" to="/work">SEE ALL WORK</Link></section></main></Layout>
}

function NotFound() { return <Layout><main><section className="not-found"><span>404</span><h1>THIS PAGE<br/>WANDERED OFF.</h1><p>Even our mascot can’t find it, and he’s usually good at looking around. Let’s get you back somewhere familiar.</p><Link className="pill pill--light" to="/">BACK HOME</Link></section></main></Layout> }

export default function App() {
  return <Routes><Route path="/" element={<Home/>}/><Route path="/work" element={<Work/>}/><Route path="/work/:slug" element={<ProjectPage/>}/><Route path="/studio" element={<Studio/>}/><Route path="/contact" element={<Contact/>}/><Route path="/404" element={<NotFound/>}/><Route path="*" element={<NotFound/>}/></Routes>
}
