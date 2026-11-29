import React,{useCallback,useEffect,useRef,useState} from 'react';
import Museum from './Museum.jsx';
import {journals,projects} from './data.js';

const sections=['museum','collection','about','services','journal','contact'];
const label=value=>value.charAt(0).toUpperCase()+value.slice(1);
const readRoute=()=>location.hash.replace(/^#\/?/,'')||'museum';

function FloorPlan({active,onStep}){
  const dots=projects.map((_,i)=>({x:20+(i%6)*23,y:i<6?18+Math.sin(i)*7:51+Math.sin(i)*7}));
  return <aside className="floor-plan" aria-label="Floor plan">
    <svg viewBox="0 0 160 72" role="img" aria-label="Three connected museum halls">
      <path d="M6 11 C25 3 39 25 57 13 S91 2 107 15 S138 2 154 18 L154 53 C136 67 120 43 101 57 S68 67 50 54 S21 69 6 56 Z"/>
      {dots.map((dot,i)=><circle key={i} cx={dot.x} cy={dot.y} r={i===active?4:2} className={i===active?'visitor':''}/>) }
    </svg>
    <div><button onClick={()=>onStep(-1)}>Previous</button><button onClick={()=>onStep(1)}>Next</button></div>
  </aside>;
}

function Header({route,go,menuOpen,setMenuOpen}){
  const current=route.split('/')[0];
  return <header className="site-header">
    <button className="wordmark" onClick={()=>go('museum')}>Maren Holt</button>
    <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen?'Close':'Menu'}</button>
    <nav className={menuOpen?'open':''} aria-label="Menu">{sections.map(item=><button key={item} className={current===item||(item==='museum'&&current==='work')?'active':''} onClick={()=>{go(item);setMenuOpen(false)}}>{label(item)}</button>)}</nav>
  </header>;
}

function Intro({onEnter}){
  return <section className="intro-card"><h1>Maren Holt,<br/>object designer</h1><p>Twelve objects in three sunlit halls. Walk in and open any of them.</p><button className="dark-button" onClick={onEnter}>Enter the museum</button></section>;
}

function Collection({openProject}){
  return <><h2>Collection</h2><p className="lead">Twelve pieces, newest first. Choose one and go straight to its wall.</p><div className="collection-list">{projects.map(project=><button key={project.slug} onClick={()=>openProject(project.slug)}><img src={project.image} alt=""/><strong>{project.title}</strong><span>{project.type}</span><span>{project.year}</span></button>)}</div></>;
}

function About(){
  return <><h2>About</h2><p className="lead">I design everyday objects that are calm to use and hard to throw away.</p><p>For eleven years I have worked with small manufacturers across Europe, from glass furnaces in Murano to a family foundry outside Porto. Most projects begin in the workshop, with the people who will actually make the thing.</p><p>I draw at full size, build rough models early, and keep only what the hand notices. The result is usually simpler than the brief expected.</p><dl className="facts"><dt>Based in</dt><dd>Lisbon, Portugal</dd><dt>Practice</dt><dd>Independent since 2015</dd><dt>Works with</dt><dd>Makers and small brands</dd><dt>Languages</dt><dd>English, Portuguese, German</dd></dl><h3>How a project moves</h3><div className="steps"><article><b>Listen</b><p>A day at your workshop or office, before any sketching.</p></article><article><b>Draw</b><p>Full-size drawings and paper models we can pass around.</p></article><article><b>Make</b><p>Prototypes with your makers, in the final material.</p></article><article><b>Release</b><p>Production files, photography and a launch story.</p></article></div></>;
}

function Services({go}){
  const services=[['Product design','From €9,000','A new object from first idea to production files, made with your manufacturer.'],['Collection direction','From €14,000','Shape, material and colour rules for a whole range, so every piece belongs together.'],['Prototyping','From €3,500','Working models in the real material when you need an answer before you invest.'],['Design review','€2,400','Two focused days on an existing product, with a written list of what to change.']];
  return <><h2>Services</h2><p className="lead">Four ways to work together. Each one starts with a short call and a fixed quote.</p><div className="service-list">{services.map(([name,price,copy])=><article key={name}><div><h3>{name}</h3><span>{price}</span></div><p>{copy}</p></article>)}</div><button className="dark-button" onClick={()=>go('contact')}>Start a project</button></>;
}

function Journal({go}){
  return <><h2>Journal</h2><p className="lead">Short notes from the studio on form, light and making things.</p><div className="journal-list">{journals.map(item=><button key={item.slug} onClick={()=>go(`journal/${item.slug}`)}><img src={item.image} alt=""/><div><strong>{item.title}</strong><span>{item.date}</span><p>{item.dek}</p></div></button>)}</div></>;
}

function JournalArticle({article,go}){
  return <article className="article"><button className="back-link" onClick={()=>go('journal')}>Back to Journal</button><h2>{article.title}</h2><p className="date">{article.date}</p><img src={article.image} alt={article.title}/>{article.body.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</article>;
}

function Contact(){
  const [sent,setSent]=useState(false);
  const submit=e=>{e.preventDefault();if(!e.currentTarget.checkValidity()){e.currentTarget.reportValidity();return}setSent(true);e.currentTarget.reset()};
  return <><h2>Contact</h2><p className="lead">Tell me what you are making. I reply within two working days.</p><form className="contact-form" onSubmit={submit}><label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required name="email" type="email" autoComplete="email"/></label><label>Project<textarea required name="project" rows="5"/></label><button className="dark-button" type="submit">Send message</button><p role="status">{sent?'Thank you. Your note is ready for the studio.':''}</p></form><dl className="contact-details"><dt>Email</dt><dd><a href="mailto:hello@example.com">hello@example.com</a></dd><dt>Studio</dt><dd>Rua das Flores 28, Lisbon</dd><dt>Visiting hours</dt><dd>Tue to Sat, 10:00 to 18:00</dd></dl><div className="socials"><a href="https://instagram.com/">Instagram</a><a href="https://behance.net/">Behance</a><a href="https://linkedin.com/">LinkedIn</a></div></>;
}

function Project({project,go}){
  const index=projects.indexOf(project),previous=projects[(index-1+projects.length)%projects.length],next=projects[(index+1)%projects.length];
  return <article className="project-detail"><h2>{project.title}</h2><p className="lead">{project.tagline}</p><div className="project-copy"><div><h3>The brief</h3><p>{project.brief}</p><h3>The idea</h3><p>{project.idea}</p><h3>The result</h3><p>{project.result}</p></div><dl><dt>Client</dt><dd>{project.client}</dd><dt>Discipline</dt><dd>{project.type}</dd><dt>Year</dt><dd>{project.year}</dd><dt>Role</dt><dd>{project.role}</dd><dt>Materials</dt><dd>{project.materials}</dd><dt>Size</dt><dd>{project.size}</dd><dt>Made in</dt><dd>{project.made}</dd></dl></div><div className="project-gallery">{project.gallery.map((image,i)=><img key={`${image}-${i}`} src={image} alt={`${project.title} ${i+1}`}/>)}</div><div className="project-nav"><button onClick={()=>go(`work/${previous.slug}`)}><span>Previous</span><b>{previous.title}</b></button><button onClick={()=>go(`work/${next.slug}`)}><span>Next</span><b>{next.title}</b></button></div></article>;
}

function Panel({route,go,openProject}){
  const [root,slug]=route.split('/');
  let content=null;
  if(root==='collection')content=<Collection openProject={openProject}/>;
  if(root==='about')content=<About/>;
  if(root==='services')content=<Services go={go}/>;
  if(root==='journal')content=slug?<JournalArticle article={journals.find(j=>j.slug===slug)||journals[0]} go={go}/>:<Journal go={go}/>;
  if(root==='contact')content=<Contact/>;
  if(root==='work')content=<Project project={projects.find(p=>p.slug===slug)||projects[0]} go={go}/>;
  if(!content)return null;
  return <section className="content-panel" aria-label={label(root)}><button className="panel-close" onClick={()=>go('museum')} aria-label="Close">×</button><div className="panel-inner">{content}</div></section>;
}

function TouchControls({moveRef}){
  const bind=direction=>({onPointerDown:()=>{moveRef.current[direction]=true},onPointerUp:()=>{moveRef.current[direction]=false},onPointerCancel:()=>{moveRef.current[direction]=false},onPointerLeave:()=>{moveRef.current[direction]=false}});
  return <div className="touch-controls" aria-label="Museum movement controls"><button {...bind('forward')}>↑</button><button {...bind('left')}>←</button><button {...bind('back')}>↓</button><button {...bind('right')}>→</button></div>;
}

export default function App(){
  const [route,setRoute]=useState(readRoute);const [activeIndex,setActiveIndex]=useState(0);const [entered,setEntered]=useState(false);const [menuOpen,setMenuOpen]=useState(false);const [sceneReady,setSceneReady]=useState(false);const moveRef=useRef({forward:false,back:false,left:false,right:false});
  const go=useCallback(next=>{const url=next==='museum'?location.pathname:`#${next}`;history.pushState({},'',url);setRoute(next);setMenuOpen(false);if(next.startsWith('work/')){const index=projects.findIndex(p=>p.slug===next.split('/')[1]);if(index>=0){setActiveIndex(index);setEntered(true)}}},[]);
  useEffect(()=>{const sync=()=>setRoute(readRoute());window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync);return()=>{window.removeEventListener('popstate',sync);window.removeEventListener('hashchange',sync)}},[]);
  const step=direction=>{const index=(activeIndex+direction+projects.length)%projects.length;setActiveIndex(index);setEntered(true)};
  const openProject=slug=>go(`work/${slug}`);
  return <div className="app-shell">
    <Museum activeIndex={activeIndex} onIndexChange={setActiveIndex} onOpen={openProject} moveRef={moveRef} entered={entered} onReady={()=>setSceneReady(true)}/>
    {!sceneReady&&<div className="loader"><span></span><p>Preparing the museum</p></div>}
    <Header route={route} go={go} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    {!menuOpen&&<FloorPlan active={activeIndex} onStep={step}/>} 
    {route==='museum'&&!entered&&!menuOpen&&<Intro onEnter={()=>setEntered(true)}/>} 
    {route==='museum'&&entered&&!menuOpen&&<><div className="museum-caption"><span>{String(activeIndex+1).padStart(2,'0')} / 12</span><strong>{projects[activeIndex].title}</strong><button onClick={()=>openProject(projects[activeIndex].slug)}>Open project</button></div><TouchControls moveRef={moveRef}/></>}
    <Panel route={route} go={go} openProject={openProject}/>
  </div>;
}
