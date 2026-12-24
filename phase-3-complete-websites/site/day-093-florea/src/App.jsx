import React,{useEffect,useMemo,useRef,useState}from'react';
import{Canvas,useFrame}from'@react-three/fiber';
import*as THREE from'three';
import gsap from'gsap';
import{ScrollTrigger}from'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const A=import.meta.env.BASE_URL+'assets/';
const categories=[['Indoor Plants','Bring life to your space','category-indoor.png'],['Outdoor Plants','For gardens & balconies','category-outdoor.png'],['Planters','Design for every space','category-planters.png'],['Accessories','Everything you need','category-accessories.png']];
const products=[['Monstera Deliciosa','Indoor Plant','€49','product-monstera.png'],['Olive Tree','Outdoor Plant','€129','product-olive.png'],['Peace Lily','Indoor Plant','€39','product-peace.png'],['Terra Planter','Handcrafted Planter','€69','product-terra.png'],['Snake Plant','Indoor Plant','€45','product-snake.png']];
const spaces=[['Living room','A corner that breathes','category-indoor.png'],['Terrace','Sea air and silver leaves','category-outdoor.png'],['Studio corner','A calm place to create','category-planters.png'],['Garden table','Slow lunches outside','category-accessories.png']];
const team=[['Elena Rossi','FOUNDER & CEO','Turns a love for plants into beautiful spaces.','space-terrace.webp',['Strategy','Plants']],['Marco Bianchi','PLANT DESIGNER','Designs plant arrangements that feel like home.','space-studio.webp',['Plant design','Care']],['Sofia Marin','CREATIVE DIRECTOR','Brings the Floréa vision to life through art and detail.','team-3.webp',['Creative','Brand']],['Luca Moretti','PLANT CARE SPECIALIST','Shares knowledge to help your plants thrive.','team-2.webp',['Plant care','Education']],['Hana Kim','PRODUCT DESIGNER','Creates functional objects that make everyday spaces feel alive.','team-1.webp',['Product','Nature']]];

function Header(){const[open,setOpen]=useState(false);return <header className="header"><button className="menu" onClick={()=>setOpen(!open)} aria-expanded={open}><i/> {open?'Close':'See more'}</button><a className="logo" href="#top">Floréa</a><nav className={open?'open':''}><a href="#categories" onClick={()=>setOpen(false)}>Shop</a><a href="#spaces" onClick={()=>setOpen(false)}>Spaces</a><a href="#process" onClick={()=>setOpen(false)}>Our process</a><a href="#customize" onClick={()=>setOpen(false)}>Customize</a><a href="#team" onClick={()=>setOpen(false)}>Team</a></nav></header>}
function Label({n,children}){return <div className="label"><span>{n}</span><i/>{children}</div>}
function Arrow(){return <span className="arrow">↗</span>}

const stageData=[
  {name:'Intro',title:'Create your own pot',copy:'Design a pot that fits your style, space, and plants perfectly. Scroll to begin.'},
  {name:'Shape',title:'Choose your shape',copy:'Scroll to see every form — or pick one.'},
  {name:'Material',title:'Feel the material',copy:'Stone, ceramic or terracotta — each finish has its own character.'},
  {name:'Color',title:'Find your color',copy:'Choose a tone that belongs in your space.'},
  {name:'Plant',title:'Bring it to life',copy:'Pair your pot with a plant and watch it grow.'},
  {name:'Delivery',title:'Delivered with care',copy:'Choose a delivery window that works for your home.'},
  {name:'Yours',title:'Made by you',copy:'Your one-of-one Floréa planter is ready.'}
];

const potProfiles={
  Flute:[[.58,0],[.73,.05],[.78,.28],[.79,1.65],[.84,2.25],[.78,2.5],[.73,2.56]],
  Bowl:[[.45,0],[.62,.05],[.86,.3],[1.02,.88],[1.03,1.42],[.92,1.65],[.82,1.72]],
  Column:[[.61,0],[.69,.05],[.71,.28],[.71,1.75],[.76,2.25],[.8,2.48],[.75,2.54]],
  Tulip:[[.42,0],[.55,.06],[.69,.52],[.6,1.2],[.76,1.95],[.96,2.38],[.9,2.48]]
};

function makePoreTexture(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=192;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#b8b8b8';ctx.fillRect(0,0,192,192);
  let seed=23;
  const random=()=>((seed=seed*48271%2147483647)/2147483647);
  for(let i=0;i<260;i++){
    const x=random()*192,y=random()*192,r=.35+random()*2.3;
    ctx.fillStyle=`rgba(30,30,30,${.08+random()*.28})`;
    ctx.beginPath();ctx.ellipse(x,y,r,r*(.25+random()*.7),random()*Math.PI,0,Math.PI*2);ctx.fill();
  }
  const texture=new THREE.CanvasTexture(canvas);
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(3,3);
  return texture;
}

function Leaf({i,type}){
  const angle=i*2.18;
  const level=i%5;
  const isOlive=type==='Olive';
  const radius=.2+level*.055;
  return <group position={[Math.cos(angle)*radius,.18+level*.26,Math.sin(angle)*radius]} rotation={[0,-angle,.28*Math.sin(angle)]}>
    <mesh rotation={[0,0,.55]} scale={isOlive?[.28,.065,.09]:[.42,.12,.16]} castShadow>
      <sphereGeometry args={[1,24,12]}/><meshStandardMaterial color={isOlive?'#77806a':'#405c3b'} roughness={.82}/>
    </mesh>
  </group>
}

function Planter({config,progress,reducedMotion}){
  const group=useRef(),body=useRef(),ribs=useRef(),plant=useRef(),material=useRef();
  const texture=useMemo(makePoreTexture,[]);
  const geometry=useMemo(()=>{
    const names=Object.keys(potProfiles);
    const geometries=names.map(name=>new THREE.LatheGeometry(potProfiles[name].map(([x,y])=>new THREE.Vector2(x,y-1.25)),96));
    const base=geometries[0];
    base.morphAttributes.position=geometries.slice(1).map(g=>g.attributes.position);
    return base;
  },[]);
  useEffect(()=>{body.current?.updateMorphTargets()},[geometry]);
  useEffect(()=>()=>{texture.dispose();geometry.dispose()},[texture,geometry]);
  useFrame(({clock,pointer,camera},delta)=>{
    if(!group.current||!body.current)return;
    const stage=Math.min(5,progress*5);
    const macro=Math.max(0,1-Math.abs(stage-2)*1.45);
    const final=Math.max(0,stage-4);
    const shapeIndex=Math.max(0,['Flute','Bowl','Column','Tulip'].indexOf(config.shape));
    body.current.morphTargetInfluences?.forEach((_,i)=>body.current.morphTargetInfluences[i]=THREE.MathUtils.damp(body.current.morphTargetInfluences[i],shapeIndex===i+1?1:0,4,delta));
    const colors={Cream:'#d8c6aa',Sand:'#b69b77',Moss:'#68715a',Terracotta:'#a75d43',Charcoal:'#3d3b34'};
    const targetColor=new THREE.Color(stage<3?'#d8c6aa':colors[config.color]);
    material.current?.color.lerp(targetColor,1-Math.exp(-4*delta));
    if(material.current){
      const rough={Travertine:.78,Ceramic:.2,Concrete:.96}[config.material];
      material.current.roughness=THREE.MathUtils.damp(material.current.roughness,stage<2?.78:rough,4,delta);
      material.current.clearcoat=THREE.MathUtils.damp(material.current.clearcoat,config.material==='Ceramic'&&stage>=2?.72:.08,4,delta);
      material.current.bumpScale=THREE.MathUtils.damp(material.current.bumpScale,config.material==='Ceramic'?.018:.06,4,delta);
    }
    const idle=reducedMotion?0:Math.sin(clock.elapsedTime*.62)*.055;
    group.current.position.y=THREE.MathUtils.damp(group.current.position.y,idle+(final*.08),3,delta);
    group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,(reducedMotion?-.2:clock.elapsedTime*.09)+pointer.x*.12+stage*.12,3,delta);
    group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,-.08+pointer.y*-.045,3,delta);
    group.current.rotation.z=THREE.MathUtils.damp(group.current.rotation.z,stage<1?-.1:0,3,delta);
    const scale=.72+Math.min(1,stage)*.18-final*.08;
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x,scale,3,delta));
    if(ribs.current)ribs.current.visible=config.shape!=='Bowl';
    if(plant.current){
      const grow=Math.max(0,Math.min(1,(stage-3.35)/.55));
      plant.current.scale.setScalar(THREE.MathUtils.damp(plant.current.scale.x,grow,3,delta));
    }
    camera.position.z=THREE.MathUtils.damp(camera.position.z,5.65-macro*3.7+final*.25,3.5,delta);
    camera.position.x=THREE.MathUtils.damp(camera.position.x,macro*-.12,3,delta);
    camera.position.y=THREE.MathUtils.damp(camera.position.y,macro*.2,3,delta);
    camera.lookAt(0,0,0);
  });
  const rimRadius=potProfiles[config.shape].at(-1)[0];
  const potColor={Cream:'#d8c6aa',Sand:'#b69b77',Moss:'#68715a',Terracotta:'#a75d43',Charcoal:'#3d3b34'}[config.color];
  return <group ref={group} scale={1.18}>
    <mesh ref={body} geometry={geometry} castShadow receiveShadow>
      <meshPhysicalMaterial ref={material} color={potColor} roughness={.78} metalness={0} clearcoat={.08} clearcoatRoughness={.28} bumpMap={texture} bumpScale={.06}/>
    </mesh>
    <group ref={ribs}>{Array.from({length:32},(_,i)=>{const a=i/32*Math.PI*2;return <mesh key={i} position={[Math.cos(a)*.805,0,Math.sin(a)*.805]} rotation={[0,-a,0]} castShadow>
      <capsuleGeometry args={[.022,2.18,5,8]}/><meshStandardMaterial color={potColor} roughness={.74} bumpMap={texture} bumpScale={.035}/>
    </mesh>})}</group>
    <mesh position={[0,1.31,0]} rotation={[Math.PI/2,0,0]} castShadow>
      <torusGeometry args={[rimRadius-.02,.075,18,96]}/><meshPhysicalMaterial color={potColor} roughness={.62} bumpMap={texture} bumpScale={.035}/>
    </mesh>
    <mesh position={[0,1.16,0]} rotation={[0,0,0]}>
      <cylinderGeometry args={[Math.max(.34,rimRadius-.11),Math.max(.31,rimRadius-.15),.28,64,1,true]}/><meshStandardMaterial color="#564c3d" roughness={1} side={THREE.BackSide}/>
    </mesh>
    <mesh position={[0,1.03,0]} rotation={[-Math.PI/2,0,0]}>
      <circleGeometry args={[Math.max(.3,rimRadius-.15),64]}/><meshStandardMaterial color="#41392f" roughness={1}/>
    </mesh>
    <group ref={plant} position={[0,1.25,0]} scale={0}>
      {Array.from({length:config.plant==='Olive'?20:15},(_,i)=><Leaf key={i} i={i} type={config.plant}/>) }
      {Array.from({length:5},(_,i)=><mesh key={'stem'+i} position={[(i-2)*.08,.65,0]} rotation={[0,0,(i-2)*-.09]} castShadow><cylinderGeometry args={[.018,.028,1.35,10]}/><meshStandardMaterial color="#536047" roughness={.9}/></mesh>)}
    </group>
  </group>
}

function PotCanvas({config,progress,reducedMotion}){
  return <Canvas camera={{position:[0,0,5.65],fov:34}} dpr={[1,1.7]} shadows gl={{antialias:true,alpha:true,powerPreference:'high-performance'}} onCreated={({gl})=>{gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.05}}>
    <ambientLight intensity={.65}/><hemisphereLight args={['#fff8e9','#655d50',1.55]}/>
    <spotLight position={[-4,6,5]} intensity={55} angle={.42} penumbra={.85} castShadow shadow-mapSize={[1024,1024]}/>
    <spotLight position={[4,2,4]} intensity={24} angle={.5} penumbra={1} color="#d5a477"/>
    <pointLight position={[-2,-1,2]} intensity={6} color="#f2d6ae"/>
    <Planter config={config} progress={progress} reducedMotion={reducedMotion}/>
    <mesh position={[0,-1.68,0]} rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[2.1,64]}/><shadowMaterial transparent opacity={.2}/></mesh>
  </Canvas>
}

class CanvasBoundary extends React.Component{
  constructor(props){super(props);this.state={failed:false}}
  static getDerivedStateFromError(){return{failed:true}}
  render(){return this.state.failed?this.props.fallback:this.props.children}
}
function PotPreview({config,progress,reducedMotion}){
  return <CanvasBoundary fallback={<img className="pot-fallback" src={A+'space-living.webp'} alt="Ceramic pot preview"/>}><PotCanvas config={config} progress={progress} reducedMotion={reducedMotion}/></CanvasBoundary>
}

function Configurator(){
  const sectionRef=useRef();
  const[step,setStep]=useState(0),[progress,setProgress]=useState(0),[added,setAdded]=useState(false);
  const[config,setConfig]=useState({shape:'Flute',material:'Travertine',color:'Cream',plant:'Monstera'});
  const reducedMotion=useMemo(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  const options={Shape:['Flute','Bowl','Column','Tulip'],Material:['Travertine','Ceramic','Concrete'],Color:['Cream','Sand','Moss','Terracotta','Charcoal'],Plant:['Monstera','Olive']};
  useEffect(()=>{
    if(reducedMotion)return;
    const trigger=ScrollTrigger.create({trigger:sectionRef.current,start:'top top',end:'bottom bottom',scrub:.45,onUpdate:self=>{
      setProgress(self.progress);setStep(Math.min(6,Math.round(self.progress*6)));
    }});
    return()=>trigger.kill();
  },[reducedMotion]);
  const goTo=i=>{
    setStep(i);setProgress(i/6);
    if(reducedMotion)return;
    const section=sectionRef.current;
    window.scrollTo({top:section.offsetTop+(section.scrollHeight-window.innerHeight)*(i/6),behavior:'smooth'});
  };
  const key=stageData[step].name;
  const selected=key==='Shape'?config.shape:key==='Material'?config.material:key==='Color'?config.color:key==='Plant'?config.plant:null;
  const choose=value=>setConfig(current=>({...current,[key.toLowerCase()]:value}));
  const price=59+({Travertine:0,Ceramic:8,Concrete:4}[config.material])+({Monstera:38,Olive:62}[config.plant]);
  return <section id="customize" ref={sectionRef} className="configurator" data-step={step}>
    <div className="config-sticky">
      <div className="config-blob blob-one"/><div className="config-blob blob-two"/>
      <div className="studio-meta"><span>HAND-FINISHED · NATURAL MATERIALS · SHIPS IN 7–10 DAYS</span><b>FLORÉA STUDIO<br/><small>POT CONFIGURATOR — MADE TO ORDER</small></b></div>
      <div className="config-copy" key={step}>
        <Label n={String(step).padStart(2,'0')}>{key.toUpperCase()}</Label>
        <h2>{stageData[step].title}</h2><p>{stageData[step].copy}</p>
        {options[key]&&<div className="choices" aria-label={key+' choices'}>{options[key].map(value=><button key={value} className={selected===value?'active':''} onClick={()=>choose(value)}>{value}</button>)}</div>}
        <div className="step-actions"><button disabled={step===0} onClick={()=>goTo(step-1)}>Previous</button>{step<6?<button onClick={()=>goTo(step+1)}>Continue</button>:<button onClick={()=>setAdded(true)}>{added?'Added ✓':'Add to basket'}</button>}</div>
        <div className="stage-number">{String(step).padStart(2,'0')}<small>/06 &nbsp; {key.toUpperCase()}</small></div>
      </div>
      <div className="pot-view" aria-label="Interactive 3D preview of your ceramic pot"><PotPreview config={config} progress={progress} reducedMotion={reducedMotion}/></div>
      {step===2&&<div className="material-study" aria-hidden="true"><span>MACRO ×12</span><strong>{config.material}</strong><span>NATURAL PORES · 1–3 MM</span></div>}
      <aside className="summary"><b>YOUR POT</b><dl><div><dt>Shape</dt><dd>{config.shape}</dd></div><div><dt>Material</dt><dd>{config.material}</dd></div><div><dt>Color</dt><dd>{config.color}</dd></div><div><dt>Plant</dt><dd>{config.plant}</dd></div><div><dt>Size</dt><dd>Ø 26 × 46 cm</dd></div></dl><span>ESTIMATED <strong>€{price}</strong></span></aside>
      <div className="progress" aria-label="Configurator progress">{stageData.map((stage,i)=><button key={stage.name} className={i===step?'active':''} onClick={()=>goTo(i)}>{String(i).padStart(2,'0')} {stage.name}</button>)}</div>
      <div className="scroll-cue">◯ &nbsp; SCROLL TO CONTINUE</div><div className="config-ticker">HAND-FINISHED STONE · MADE TO ORDER · NATURAL MATERIALS · PAIRED WITH THE RIGHT PLANT · DELIVERED WITH CARE</div>
    </div>
  </section>
}

function App(){const[space,setSpace]=useState(0);const[processStep,setProcessStep]=useState(1);const[teamStart,setTeamStart]=useState(0);const[email,setEmail]=useState('');const[msg,setMsg]=useState('');useEffect(()=>{const ctx=gsap.context(()=>{gsap.from('.hero-copy>*',{y:32,opacity:0,duration:1.1,stagger:.12,ease:'power3.out'});gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:55,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 87%',once:true}}));gsap.utils.toArray('.parallax').forEach(img=>gsap.fromTo(img,{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:img,start:'top bottom',end:'bottom top',scrub:.7}}))});return()=>ctx.revert()},[]);const submit=e=>{e.preventDefault();if(!/^\S+@\S+\.\S+$/.test(email)){setMsg('Please enter a valid email address.');return}setMsg('Welcome to the Floréa community.');setEmail('')};return <><Header/><main id="top"><section className="hero"><img src={A+'hero.webp'} alt="Sunlit Mediterranean room with plants"/><div className="hero-copy"><h1>Bring nature<br/>closer to home.</h1><p>Beautiful plants for a happier,<br/>healthier you.</p><div><a className="button dark" href="#customize">Design your pot <Arrow/></a><a className="button" href="#bestsellers">Shop Plants</a></div><ul><li>⌁ <span>Healthy<br/><b>& Fresh Plants</b></span></li><li>▣ <span>Fast & Reliable<br/><b>Delivery</b></span></li><li>♧ <span>Expert Care<br/><b>Guides</b></span></li></ul></div></section>
<section id="categories" className="section categories"><div className="section-head reveal"><Label n="02">SHOP BY CATEGORY</Label><a href="#bestsellers">View All</a></div><div className="category-grid">{categories.map((c,i)=><a href="#bestsellers" className="category reveal" key={c[0]}><span>0{i+1}</span><img src={A+c[2]} alt=""/><div><h3>{c[0]}</h3><p>{c[1]}</p></div><Arrow/></a>)}</div></section>
<section id="bestsellers" className="section bestsellers"><div className="section-head reveal"><Label n="03">OUR BEST SELLERS</Label></div><div className="product-row">{products.map(p=><article className="product reveal" key={p[0]}><div><img src={A+p[3]} alt={p[0]}/><button aria-label={'Add '+p[0]}>+</button></div><h3>{p[0]}</h3><p>{p[1]}</p><b>{p[2]}</b></article>)}</div></section>
<section id="spaces" className="spaces section"><div className="spaces-title reveal"><Label n="04">A MORE BEAUTIFUL EVERYDAY</Label><h2>Made for <em>Living.</em></h2><p>Plants transform spaces — they create calm, purify the air and make a house feel like home. Step into a room and tap a plant to shop it.</p><div className="benefits"><span>✦ Cleaner air</span><span>✦ Calmer mind</span><span>✦ Softer light</span></div></div><div className="space-browser reveal"><div className="space-tabs">{spaces.map((s,i)=><button className={space===i?'active':''} onClick={()=>setSpace(i)} key={s[0]}><small>0{i+1}</small><span>{s[0]}<i>{s[1]}</i></span></button>)}</div><div className="space-image"><img key={spaces[space][2]} src={A+spaces[space][2]} alt={spaces[space][0]}/><button className="hotspot one" title="Monstera Deliciosa">+</button><button className="hotspot two" title="Terra Planter">+</button><a className="button" href="#bestsellers">Shop this space</a></div></div></section>
<section id="process" className="process section"><div className="process-intro reveal"><div><Label n="05">OUR PROCESS</Label><h2>Grown with<br/><em>intention.</em></h2></div><div><p>From responsible sourcing to careful delivery, every plant and planter is chosen with purpose.</p><div className="stats"><span><b>40+</b>Partner growers</span><span><b>1 in 8</b>Plants make the cut</span><span><b>7–10</b>Days to your door</span></div></div></div><div className="process-cards">{[['01','Grown responsibly','We work with trusted growers who raise every plant slowly, in natural light, without shortcuts.','process.jpg'],['02','Selected by hand','Every leaf, stem and root is checked before leaving the nursery.','category-planters.png'],['03','Paired with the right planter','Form, material and drainage are matched for a healthy life.','category-indoor.png'],['04','Delivered with care','Protective, low-waste packaging brings every piece home safely.','space-garden.webp']].map((x,i)=><article className={'process-card '+(processStep===i?'active':'')} onClick={()=>setProcessStep(i)} key={x[0]}><img src={A+x[3]} alt=""/><div className="process-card-copy"><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div></article>)}</div></section>
<Configurator/>
<section id="team" className="team section"><div className="team-head reveal"><div><Label n="07">OUR TEAM</Label><h2>The People Behind Floréa</h2></div><p>Designers, plant lovers and creatives working together to bring nature closer to your home.</p><div><button onClick={()=>setTeamStart((teamStart+team.length-1)%team.length)}>←</button><button onClick={()=>setTeamStart((teamStart+1)%team.length)}>→</button></div></div><div className="team-row">{team.map((_,i)=>team[(teamStart+i)%team.length]).map(t=><article key={t[0]}><img src={A+t[3]} alt={t[0]}/><h3>{t[0]}</h3><small>{t[1]}</small><p>{t[2]}</p><div className="team-tags">{t[4].map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div></section>
<section className="newsletter"><Label n="08">JOIN OUR PLANT LOVERS</Label><div className="newsletter-panel"><img src={A+'newsletter.webp'} alt="Soft botanical shadows"/><div className="newsletter-copy"><h2>A little more green.</h2><p>Be the first to know about new plants, planters and exclusive offers.</p></div><form onSubmit={submit}><div><input aria-label="Email address" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address"/><button>Subscribe <Arrow/></button></div><label><input type="checkbox"/> I agree to receive plant news and offers.</label><p className="form-msg" role="status">{msg}</p></form></div></section></main>
<footer><img src={A+'footer.webp'} alt="Stone garden with creeping plants"/><div className="footer-content"><div className="footer-brand"><h2>Floréa</h2><h3>Better spaces.<br/>Greener tomorrows.</h3></div>{[['SHOP',['All Plants','Planters','Accessories','Create Your Own Pot']],['COMPANY',['About','Our Story','Our Team','Inspiration']],['EXPLORE',['Plant Care Guide','Shoppable Spaces','The Journey','Best Sellers']]].map(c=><div className="footer-col" key={c[0]}><b>{c[0]}</b>{c[1].map(x=><a href="#top" key={x}>{x}</a>)}</div>)}</div><div className="copyright"><span>© 2026 Floréa. All rights reserved.</span><span>⌁ A more green and mindful home.</span></div></footer></>}
export default App;
