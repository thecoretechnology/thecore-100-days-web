import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { articles, projects, services } from './data'

const A = `${import.meta.env.BASE_URL}assets/`
const nav = [['01','Home','/'],['02','Home 2','/home-2'],['03','About','/about'],['04','Work','/work'],['05','Services','/services'],['06','Journal','/blog'],['07','Contact','/contact']]

function Arrow(){ return <span className="arrow">↗</span> }
function Button({to='/contact',children='Get in touch',light=false}){ return <Link className={`button ${light?'button--light':''}`} to={to}><span>{children}</span><Arrow/></Link> }

function Header(){
  const [open,setOpen]=useState(false)
  const loc=useLocation()
  useEffect(()=>setOpen(false),[loc.pathname])
  return <>
    <header className="header shell">
      <Link className="logo" to="/">( NOVAK )</Link>
      <div className="header__social"><a href="https://instagram.com" target="_blank">INSTAGRAM</a><a href="https://www.behance.net" target="_blank">BEHANCE</a><a href="mailto:hello@zaranovak.com">HELLO@ZARANOVAK.COM</a></div>
      <div className="header__actions"><Button/><button className="menu-btn" onClick={()=>setOpen(true)}>MENU <span>••</span></button></div>
    </header>
    <div className={`menu ${open?'is-open':''}`} aria-hidden={!open}>
      <div className="menu__top shell"><Link className="logo" to="/">( NOVAK )</Link><button className="menu-btn menu-btn--close" onClick={()=>setOpen(false)}>CLOSE <span>×</span></button></div>
      <div className="menu__body shell">
        <nav className="menu__nav">{nav.map(([n,label,to])=><NavLink key={to} to={to}><small>{n}</small><span>{label}</span><Arrow/></NavLink>)}</nav>
        <aside className="menu__aside"><img src={`${A}avatar.avif`} alt="Zara Novak"/><div className="status"><i/> AVAILABLE FOR PROJECTS</div><p>Independent designer creating bold, editorial websites from Berlin to everywhere.</p><a href="mailto:hello@zaranovak.com">HELLO@ZARANOVAK.COM</a></aside>
      </div>
    </div>
  </>
}

function Footer(){ return <footer className="footer">
  <div className="footer__inner shell">
    <p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>LET’S CREATE<br/>SOMETHING <em>UNFORGETTABLE.</em></h2><Button light/>
    <div className="footer__grid"><div><span>NAVIGATION</span>{nav.slice(0,6).map(([,l,t])=><Link key={t} to={t}>{l}</Link>)}</div><div><span>SOCIAL</span><a href="https://instagram.com">Instagram</a><a href="https://behance.net">Behance</a><a href="https://linkedin.com">LinkedIn</a><a href="https://dribbble.com">Dribbble</a></div><div><span>CONTACT</span><a href="mailto:hello@zaranovak.com">hello@zaranovak.com</a><a href="tel:+49301234567">+49 (0) 30 123 4567</a><p>Berlin, Germany<br/>Working worldwide</p></div></div>
    <div className="footer__base"><strong>( NOVAK )</strong><span>© 2026 ZARA NOVAK</span><span>DESIGN WITH INTENTION</span></div>
  </div>
  </footer> }

function Reveal({children,className=''}){ const ref=useRef(); useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){e.target.classList.add('shown');io.disconnect()}},{threshold:.12});io.observe(ref.current);return()=>io.disconnect()},[]); return <div ref={ref} className={`reveal ${className}`}>{children}</div> }
function SectionTitle({num,title,side}){ return <div className="section-head"><p>({num})</p><h2>{title}</h2>{side&&<p className="section-head__side">{side}</p>}</div> }
function Ticker({items=['WEB DESIGN','FRAMER','UI/UX','BRANDING','MOTION','FIGMA']}){ const doubled=[...items,...items];return <div className="ticker"><div>{doubled.map((x,i)=><span key={i}>{x}<b>✦</b></span>)}</div></div> }
function PageHero({num,title,copy,stat}){ return <section className="page-hero shell"><div className="page-hero__meta">({num})</div><h1>{title}</h1><div className="page-hero__bottom"><p>{copy}</p><span>{stat}</span></div></section> }

function ProjectCard({p,index=0}){ return <Link className="project-card" to={`/work/${p.slug}`}><div className="project-card__image"><img src={`${A}${p.image}`} alt={p.title}/><span>VIEW PROJECT <Arrow/></span></div><div className="project-card__text"><h3>{p.title}</h3><p>{p.type}</p><b>{p.year}</b></div></Link> }

function Home(){ return <>
  <main>
    <section className="hero shell">
      <div className="hero__meta"><span>(PORTFOLIO) ©2026</span><span>WEB DESIGN · FRAMER · MOTION</span><span className="status"><i/> OPEN FOR PROJECTS</span></div>
      <div className="hero__title">NOVAK</div>
      <div className="fan" aria-label="Selected portraits">{['portrait-1.avif','portrait-2.avif','portrait-3.avif','portrait-4.avif','studio-1.avif'].map((src,i)=><img key={src} src={`${A}${src}`} alt=""/>)}</div>
      <div className="hero__foot"><div><strong>HI, I’M ZARA — AN INDEPENDENT<br/>WEB DESIGNER BASED IN BERLIN.</strong><Button to="/work">Selected work</Button></div><div><p>I CREATE BOLD, EDITORIAL WEBSITES THAT BLEND STRATEGY, TYPOGRAPHY, AND PURPOSEFUL MOTION.</p><div className="hero__stat"><strong>8+</strong><span>YEARS OF<br/>EXPERIENCE</span></div></div></div>
    </section>
    <Ticker/>
    <section className="intro shell"><SectionTitle num="01" title="ABOUT"/><Reveal><h2>I DESIGN BOLD, EDITORIAL WEBSITES WITH PURPOSEFUL MOTION, SO YOUR BRAND FEELS UNFORGETTABLE FROM THE VERY FIRST SCROLL.</h2></Reveal><div className="intro__grid"><img src={`${A}about-1.avif`} alt="Zara Novak at work"/><div><p>My work lives at the intersection of sharp strategy and expressive visual design. I shape digital identities that feel clear, characterful and built to last.</p><Button to="/about">More about me</Button></div></div><Stats/></section>
    <section className="work-section shell"><SectionTitle num="02" title="FEATURED WORK" side="SELECTED PROJECTS · 2024—2026"/><div className="project-grid">{projects.slice(0,4).map((p,i)=><Reveal key={p.slug}><ProjectCard p={p} index={i}/></Reveal>)}</div><Button to="/work">View all work</Button></section>
    <ServicePreview/>
    <section className="testimonials shell"><SectionTitle num="04" title="KIND WORDS"/><div className="quotes"><blockquote>“Zara brought a level of clarity and confidence to our brand that we didn’t know was possible. The website feels completely, unmistakably us.”<footer><b>AMELIA HART</b><span>Founder, Aurora Beauty</span></footer></blockquote><blockquote>“She understands both the big idea and the tiniest interaction. Every detail feels intentional—and the whole process was genuinely collaborative.”<footer><b>SOFIA MARÍN</b><span>Creative Director, Solene</span></footer></blockquote><blockquote>“The result is elegant, surprising and incredibly easy to use. Zara turned a complex story into something people immediately understand.”<footer><b>LEILA HADDAD</b><span>Founder, Velvet Bloom</span></footer></blockquote></div></section>
    <JournalPreview/>
  </main><Footer/>
  </> }

function Stats(){ return <div className="stats">{[['8+','YEARS EXPERIENCE'],['120+','PROJECTS DELIVERED'],['40+','HAPPY CLIENTS'],['12','DESIGN AWARDS']].map(([n,l])=><div key={l}><strong>{n}</strong><span>{l}</span></div>)}</div> }
function ServicePreview(){ return <section className="services-preview"><div className="shell"><SectionTitle num="03" title="SERVICES"/><div className="service-list">{services.slice(0,4).map(([n,t,d],i)=><Link to="/services" key={t}><span>{n}</span><h3>{t}</h3><p>{d}</p><Arrow/></Link>)}</div></div></section> }
function JournalPreview(){ return <section className="journal-preview shell"><SectionTitle num="05" title="JOURNAL" side="THOUGHTS ON DESIGN, PROCESS & MOTION"/><div className="article-grid">{articles.slice(0,3).map((a,i)=><Link to="/blog" key={a[0]}><img src={`${A}${a[3]}`} alt=""/><span>{a[2]}</span><h3>{a[0]}</h3><p>{a[1]}</p></Link>)}</div><Button to="/blog">Read all notes</Button></section> }

function HomeTwo(){ return <><main>
  <section className="home2 shell"><div className="home2__top"><span>© ZARA NOVAK</span><span>AVAILABLE FOR FREELANCE — 2026</span></div><Reveal><h1>I’M A CREATIVE WEB DESIGNER FOCUSED ON BUILDING REFINED, PURPOSEFUL, AND VISUALLY ENGAGING DIGITAL EXPERIENCES.</h1></Reveal><div className="home2__images"><img src={`${A}studio-1.avif`} alt="Designer portrait"/><img src={`${A}studio-2.avif`} alt="Creative studio"/><img src={`${A}studio-3.avif`} alt="Editorial details"/></div></section>
  <Ticker items={['WEB DESIGN','UI/UX','RESPONSIVE','FIGMA','PROTOTYPE','VISUAL DIRECTION']}/>
  <section className="shell about-columns"><SectionTitle num="01" title="ABOUT ME"/>{[['WHO I AM','I’m Zara, a Berlin-based independent designer creating thoughtful digital experiences for ambitious people and brands.'],['MY JOURNEY','Over eight years, I’ve moved from editorial design into digital direction—keeping the same love for typography, image and story.'],['MY APPROACH','Clear thinking first, expressive design second, and close collaboration throughout. Every choice should have a reason.']].map(x=><div key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></div>)}<Stats/></section>
  <section className="work-section shell"><SectionTitle num="02" title="SELECTED PROJECTS"/><div className="project-grid">{projects.slice(0,4).map(p=><ProjectCard key={p.slug} p={p}/>)}</div></section>
  <ServicePreview/>
  <section className="journey shell"><SectionTitle num="04" title="THE JOURNEY"/>{[['2016','Junior Designer · Studio North'],['2018','Digital Designer · Monolith Creative'],['2022','Lead Designer · Solene Media'],['2026','Independent Designer · Worldwide']].map(x=><div key={x[0]}><strong>{x[0]}</strong><span>{x[1]}</span></div>)}</section>
  <ContactStrip/>
  </main><Footer/></> }

function About(){ return <><main><PageHero num="06" title="ABOUT ME" copy="THE PERSON BEHIND THE PIXELS—CURIOUS, DETAIL-OBSESSED, AND ALWAYS LOOKING FOR THE CLEAREST IDEA." stat="8+ YEARS"/>
  <section className="about-story shell"><img src={`${A}about-1.avif`} alt="Zara Novak"/><div><p className="eyebrow">HI, I’M ZARA</p><h2>I TURN COMPLEX IDEAS INTO DIGITAL EXPERIENCES THAT FEEL SIMPLE, DISTINCTIVE AND ALIVE.</h2><p>I’m an independent designer based in Berlin, working with founders, creative studios and growing brands worldwide. My background in editorial design still shapes everything I make: a strong hierarchy, a careful eye for type, and a belief that pacing changes how a story feels.</p><p>When I’m not designing, I’m collecting magazines, photographing quiet corners of cities, or perfecting an unnecessarily elaborate playlist.</p></div></section>
  <Ticker items={['FIGMA','FRAMER','WEBFLOW','PHOTOSHOP','ILLUSTRATOR','AFTER EFFECTS','SPLINE','NOTION']}/>
  <section className="principles shell"><SectionTitle num="01" title="PRINCIPLES"/>{[['01','CLARITY FIRST','A strong concept and clear hierarchy make expressive design feel effortless.'],['02','CRAFTED DETAIL','The smallest typographic and interaction choices shape the whole experience.'],['03','MOTION WITH PURPOSE','Movement should guide, reveal and reward—not distract.'],['04','TRUE PARTNERSHIP','The best work comes from honest conversation and shared ambition.']].map(x=><div key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</section>
  <section className="experience shell"><SectionTitle num="02" title="EXPERIENCE"/>{[['2024—NOW','INDEPENDENT DESIGNER','Berlin · Worldwide'],['2021—2024','LEAD DESIGNER · SOLENE MEDIA','Berlin, Germany'],['2018—2021','DIGITAL DESIGNER · MONOLITH CREATIVE','Amsterdam, NL'],['2016—2018','DESIGNER · ROUGE ATELIER','Paris, France']].map(x=><div key={x[0]}><strong>{x[0]}</strong><h3>{x[1]}</h3><span>{x[2]}</span></div>)}</section>
  <section className="awards shell"><SectionTitle num="03" title="RECOGNITION"/><div><span>AWWWARDS</span><b>3× HONORABLE MENTION</b></div><div><span>CSS DESIGN AWARDS</span><b>2× SPECIAL KUDOS</b></div><div><span>FRAMER</span><b>SITE OF THE DAY</b></div><div><span>BEHANCE</span><b>4× FEATURED</b></div></section>
  </main><Footer/></> }

function Work(){ return <><main><PageHero num="01" title="SELECTED WORK" copy="A COLLECTION OF DIGITAL EXPERIENCES MADE FOR BRANDS WITH SOMETHING DISTINCT TO SAY." stat="06 PROJECTS · 2024—2026"/><section className="work-page shell"><div className="project-grid">{projects.map(p=><ProjectCard key={p.slug} p={p}/>)}</div></section></main><Footer/></> }

function Services(){ return <><main><PageHero num="02" title="WHAT I DO" copy="FROM FIRST IDEA TO FINAL INTERACTION—I CREATE COMPLETE DIGITAL EXPERIENCES WITH CLARITY AND CHARACTER." stat="DESIGN · BUILD · MOTION"/>
  <section className="services-page shell"><img className="services-page__image" src={`${A}services.avif`} alt="Editorial creative direction"/>{services.map(([n,t,d,tags])=><div className="services-page__row" key={n}><span>{n}</span><h2>{t}</h2><div><p>{d}</p><b>{tags}</b></div></div>)}</section>
  <section className="manifesto shell"><h2>DESIGN THAT FEELS<br/>AS GOOD AS IT <em>LOOKS.</em></h2></section>
  <section className="process shell"><SectionTitle num="03" title="PROCESS"/>{[['01','DISCOVER','Goals, audience, references and the one clear idea that should drive everything.'],['02','DESIGN','Direction, layouts and systems come together through fast, focused iteration.'],['03','BUILD','Responsive development, motion and careful quality control across devices.'],['04','LAUNCH','Final polish, handover and support so the work keeps performing after release.']].map(x=><div key={x[0]}><strong>{x[0]}</strong><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</section>
  <section className="pricing shell"><SectionTitle num="04" title="STARTING POINTS"/>{[['STARTER','$1,500','A focused landing page for a new offer, launch or campaign.'],['PROFESSIONAL','$3,500','A strategic multi-page website with a distinctive visual system.'],['PREMIUM','$6,000+','A complete, custom digital experience with advanced motion and CMS.']].map(x=><div key={x[0]}><span>{x[0]}</span><strong>{x[1]}</strong><p>{x[2]}</p><Button/></div>)}</section>
  </main><Footer/></> }

function Journal(){ return <><main><PageHero num="04" title="NOTES & IDEAS" copy="THOUGHTS ON DESIGN, PROCESS, TYPOGRAPHY, MOTION, AND BUILDING DIGITAL THINGS THAT FEEL HUMAN." stat="JOURNAL · 2026"/>
  <section className="journal-page shell"><article className="featured-article"><img src={`${A}${articles[0][3]}`} alt="Typography study"/><div><span>FEATURED · {articles[0][2]}</span><h2>{articles[0][0]}</h2><p>{articles[0][1]}</p><Button to="/blog">Read article</Button></div></article><div className="article-list">{articles.slice(1).map(a=><article key={a[0]}><img src={`${A}${a[3]}`} alt=""/><div><span>{a[2]}</span><h3>{a[0]}</h3><p>{a[1]}</p></div><Arrow/></article>)}</div></section>
  </main><Footer/></> }

function ContactForm(){ const [sent,setSent]=useState(false); return <form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}}><div><label>FULL NAME</label><input required placeholder="Your name"/></div><div><label>EMAIL</label><input required type="email" placeholder="you@company.com"/></div><div><label>COMPANY</label><input placeholder="Company name"/></div><div><label>WEBSITE</label><input placeholder="www.example.com"/></div><div><label>SERVICE</label><select><option>Web Design</option><option>Framer Development</option><option>UI/UX Design</option><option>Creative Direction</option></select></div><div><label>BUDGET</label><select><option>$1,500 — $3,500</option><option>$3,500 — $6,000</option><option>$6,000+</option></select></div><div className="full"><label>PROJECT DETAILS</label><textarea required placeholder="Tell me about the project, goals and timeline." rows="5"/></div><button className="button" type="submit"><span>{sent?'MESSAGE SENT — THANK YOU':'SEND INQUIRY'}</span><Arrow/></button></form> }
function ContactStrip(){ return <section className="contact-strip shell"><SectionTitle num="05" title="LET’S WORK TOGETHER"/><div><h2>HAVE A PROJECT IN MIND?<br/>I’D LOVE TO HEAR ABOUT IT.</h2><ContactForm/></div></section> }
function Contact(){ return <><main><PageHero num="05" title="LET’S TALK" copy="TELL ME WHAT YOU’RE BUILDING, WHERE YOU’RE STUCK, AND WHAT A GREAT OUTCOME LOOKS LIKE." stat="AVAILABLE · 2026"/><section className="contact-page shell"><div className="contact-page__intro"><img src={`${A}contact.avif`} alt="Zara Novak portrait"/><div><h2>LET’S MAKE SOMETHING<br/>THAT PEOPLE REMEMBER.</h2><p>Whether you have a clear brief or just the beginning of an idea, send a note. I usually reply within two working days.</p><ul><li><span>EMAIL</span><a href="mailto:hello@zaranovak.com">hello@zaranovak.com</a></li><li><span>PHONE</span><a href="tel:+49301234567">+49 (0) 30 123 4567</a></li><li><span>LOCATION</span><b>Berlin · Working worldwide</b></li><li><span>INSTAGRAM</span><a href="https://instagram.com">@zaranovak</a></li></ul></div></div><ContactForm/></section></main><Footer/></> }

function CaseStudy(){ const {slug}=useParams(); const p=projects.find(x=>x.slug===slug)||projects[0]; return <><main><section className="case shell"><div className="case__meta"><span>{p.type}</span><span>{p.year}</span></div><h1>{p.title}</h1><img src={`${A}${p.image}`} alt={p.title}/><div className="case__copy"><h2>A DISTINCT DIGITAL WORLD, BUILT WITH CLARITY AND CHARACTER.</h2><p>{p.text}</p><p>The project combined strategy, art direction, responsive design and purposeful motion into one cohesive experience. Every detail—from type scale to transition timing—was tuned to make the brand feel unmistakably itself.</p></div><Button to="/work">Back to work</Button></section></main><Footer/></> }
function NotFound(){ return <main className="not-found shell"><span>404</span><h1>PAGE NOT FOUND</h1><p>The page may have moved, but the good work is still here.</p><Button to="/">Back home</Button></main> }

function App(){ const loc=useLocation(); useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]); useEffect(()=>{document.body.classList.add('loaded')},[]); return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/home-2" element={<HomeTwo/>}/><Route path="/about" element={<About/>}/><Route path="/work" element={<Work/>}/><Route path="/services" element={<Services/>}/><Route path="/blog" element={<Journal/>}/><Route path="/contact" element={<Contact/>}/><Route path="/work/:slug" element={<CaseStudy/>}/><Route path="*" element={<NotFound/>}/></Routes></> }

export default App
