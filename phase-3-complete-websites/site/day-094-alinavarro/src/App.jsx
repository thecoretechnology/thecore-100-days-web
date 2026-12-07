import React,{useEffect,useLayoutEffect,useMemo,useRef}from'react';
import{Canvas,useFrame}from'@react-three/fiber';
import{Link,Navigate,Route,Routes,useLocation,useNavigate}from'react-router-dom';
import*as THREE from'three';
import gsap from'gsap';
import{ScrollTrigger}from'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const A=import.meta.env.BASE_URL+'assets/';
const projects=[
  ['Black Slate','Product film','work-01.avif'],
  ['Harbour Tower','Real estate','work-02.avif'],
  ['First Light','Documentary','work-03.webp'],
  ['Two Chairs','Podcast','work-07.webp'],
  ['Dune Coat','Fashion','work-05.webp'],
  ['Wet Neon','Automotive','work-08.webp'],
  ['The Pass','Food','work-04.webp'],
  ['Splash','Social ad','work-06.avif']
];

const vertexShader=`
attribute vec3 aScatter;
attribute float aSize;
attribute float aSeed;
uniform float uTime;
uniform float uScatter;
uniform vec2 uMouse;
uniform float uPixelRatio;
varying float vAlpha;
void main(){
  float t=smoothstep(0.0,1.0,uScatter);
  vec3 p=mix(position,aScatter,t);
  float drift=sin(uTime*.32+aSeed*18.0+p.y*.6)*(.035+.13*t);
  p.x+=drift;
  p.y+=cos(uTime*.27+aSeed*11.0+p.x*.45)*(.025+.09*t);
  float d=distance(p.xy,uMouse*3.6);
  float repel=smoothstep(1.25,0.0,d)*(.3+.55*t);
  p.xy+=normalize(p.xy-uMouse*3.6+.0001)*repel;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=aSize*uPixelRatio*(18.0/max(1.0,-mv.z));
  vAlpha=mix(.95,.22+.7*smoothstep(-6.0,3.0,p.z),t);
}`;

const fragmentShader=`
uniform float uOpacity;
varying float vAlpha;
void main(){
  vec2 q=gl_PointCoord-.5;
  float d=length(q);
  if(d>.5)discard;
  float core=1.0-smoothstep(.08,.5,d);
  float glow=(1.0-smoothstep(.18,.5,d))*.42;
  gl_FragColor=vec4(vec3(.96),uOpacity*vAlpha*(core+glow));
}`;

function ParticleField({page}){
  const material=useRef(),points=useRef(),mouse=useRef(new THREE.Vector2());
  const count=useMemo(()=>window.innerWidth<700?7000:16000,[]);
  const geometry=useMemo(()=>{
    const clustered=new Float32Array(count*3),scattered=new Float32Array(count*3),sizes=new Float32Array(count),seeds=new Float32Array(count);
    for(let i=0;i<count;i++){
      const k=i*3,seed=Math.random();
      let x,y,inside=false;
      while(!inside){
        x=(Math.random()-.5)*4.6;y=(Math.random()-.5)*3.1;
        const camera=x<.05&&x>-1.95&&Math.abs(y)<.68;
        const lens=((x+.05)/.8)**2+(y/.92)**2<1;
        const body=((x-.85)/1.25)**2+((y-.05)/1.55)**2<1;
        inside=camera||lens||body;
      }
      clustered[k]=x+.55;clustered[k+1]=y;clustered[k+2]=(Math.random()-.5)*.55;
      const radius=3+Math.pow(Math.random(),.56)*8;
      const theta=Math.random()*Math.PI*2,phi=Math.acos(2*Math.random()-1);
      scattered[k]=Math.sin(phi)*Math.cos(theta)*radius;
      scattered[k+1]=Math.sin(phi)*Math.sin(theta)*radius*.72;
      scattered[k+2]=Math.cos(phi)*radius-2;
      sizes[i]=.7+Math.pow(Math.random(),3)*5.5;seeds[i]=seed;
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.BufferAttribute(clustered,3));
    g.setAttribute('aScatter',new THREE.BufferAttribute(scattered,3));
    g.setAttribute('aSize',new THREE.BufferAttribute(sizes,1));
    g.setAttribute('aSeed',new THREE.BufferAttribute(seeds,1));
    return g;
  },[count]);
  const uniforms=useMemo(()=>({uTime:{value:0},uScatter:{value:0},uMouse:{value:new THREE.Vector2()},uOpacity:{value:0},uPixelRatio:{value:Math.min(devicePixelRatio,1.6)}}),[]);
  useEffect(()=>{
    const move=e=>mouse.current.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight*2-1));
    window.addEventListener('pointermove',move,{passive:true});return()=>window.removeEventListener('pointermove',move);
  },[]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  useFrame(({clock},delta)=>{
    if(!material.current)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pageOffset=page==='work'?.28:page==='contact'?1:0;
    const target=Math.min(1,pageOffset+scrollY/(innerHeight*2.65));
    material.current.uniforms.uScatter.value=THREE.MathUtils.damp(material.current.uniforms.uScatter.value,target,reduced?20:2.1,delta);
    const opacity=page==='home'?Math.min(1,scrollY/(innerHeight*.42)):1;
    material.current.uniforms.uOpacity.value=THREE.MathUtils.damp(material.current.uniforms.uOpacity.value,opacity,reduced?20:3.2,delta);
    material.current.uniforms.uMouse.value.lerp(mouse.current,.055);
    material.current.uniforms.uTime.value=reduced?0:clock.elapsedTime;
    points.current.rotation.y=Math.sin(clock.elapsedTime*.08)*.045;
  });
  return <points ref={points} geometry={geometry} frustumCulled={false}><shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} transparent depthWrite={false} blending={THREE.AdditiveBlending}/></points>;
}

function ParticleCanvas({page}){return <div className="particle-layer" aria-hidden="true"><Canvas camera={{position:[0,0,7],fov:56}} dpr={[1,1.6]} gl={{antialias:false,alpha:true,powerPreference:'high-performance'}}><ParticleField page={page}/></Canvas></div>}

function Header(){return <header><Link to="/" className="mark">AN</Link><span className="rec"><i/>REC</span><Link to="/contact/">CONTACT</Link></header>}

function Project({project,index}){return <article className={'project p'+(index+1)}>
  <div className="project-frame"><img src={A+project[2]} alt={project[0]}/><span className="project-index">0{index+1}</span></div>
  <div className="project-meta"><h3>{project[0]}</h3><p>{project[1]}</p></div>
</article>}

function HomePage(){
  const root=useRef();
  const navigate=useNavigate(),leaving=useRef(false),touchStart=useRef(0);
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.from('.hero-name span',{yPercent:110,duration:1.2,stagger:.09,ease:'power4.out',delay:.15});
      gsap.from('.hero-service span',{y:18,opacity:0,duration:.8,stagger:.08,ease:'power3.out',delay:.65});
    },root);
    return()=>ctx.revert();
  },[]);
  useEffect(()=>{
    const openWork=()=>{if(!leaving.current){leaving.current=true;navigate('/work/');}};
    const wheel=e=>{if(e.deltaY>18)openWork();};
    const key=e=>{if(['ArrowDown','PageDown','End',' '].includes(e.key))openWork();};
    const touchstart=e=>{touchStart.current=e.touches[0]?.clientY||0;};
    const touchend=e=>{if(touchStart.current-(e.changedTouches[0]?.clientY||0)>45)openWork();};
    window.addEventListener('wheel',wheel,{passive:true});window.addEventListener('keydown',key);window.addEventListener('touchstart',touchstart,{passive:true});window.addEventListener('touchend',touchend,{passive:true});
    return()=>{window.removeEventListener('wheel',wheel);window.removeEventListener('keydown',key);window.removeEventListener('touchstart',touchstart);window.removeEventListener('touchend',touchend);};
  },[navigate]);
  return <main id="top" ref={root}><section className="hero">
      <picture><source media="(max-width:650px)" srcSet={A+'hero-mobile.avif'}/><img src={A+'hero-desktop.avif'} alt="Ali Navarro filming with a stabilized camera"/></picture>
      <div className="hero-shade"/>
      <h1 className="hero-name"><span>ALI</span><span>NAVARRO</span></h1>
      <div className="hero-service"><span>PHOTOGRAPHY</span><span>VIDEO</span><span>EDIT</span></div>
      <Link className="scroll-label" to="/work/">SCROLL</Link>
    </section></main>;
}

function WorkPage(){
  const root=useRef();
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.utils.toArray('.project').forEach((card,i)=>gsap.fromTo(card,{y:150,opacity:0,scale:.94},{y:0,opacity:1,scale:1,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 91%',end:'top 44%',scrub:.8},delay:i*.01}));
    },root);
    ScrollTrigger.refresh();return()=>ctx.revert();
  },[]);
  return <main id="top" ref={root}><section id="work" className="work">
      <div className="work-heading"><h2>SELECTED WORK</h2><span>08 PROJECTS</span></div>
      <div className="project-list">{projects.map((p,i)=><Project key={p[0]} project={p} index={i}/>)}</div>
    </section></main>;
}

function ContactPage(){
  const root=useRef();
  useEffect(()=>{
    const ctx=gsap.context(()=>gsap.from('.contact-inner>*',{opacity:0,y:50,duration:.8,stagger:.1,ease:'power3.out'}),root);
    return()=>ctx.revert();
  },[]);
  return <main id="top" ref={root}><section id="contact" className="contact">
      <div className="contact-inner"><h2>LET’S ROLL.</h2><div className="contact-actions"><a className="primary" href="mailto:hello@alinavarro.com">Email</a><a href="https://wa.me/15550100199">WhatsApp</a><a href="tel:+15550100199">Call</a></div><a className="email" href="mailto:hello@alinavarro.com">hello@alinavarro.com</a></div>
      <footer><span>© ALI NAVARRO</span><span>PHOTO &amp; VIDEO</span></footer>
    </section></main>;
}

function RouteEffects(){
  const{pathname}=useLocation();
  useLayoutEffect(()=>{window.scrollTo(0,0);requestAnimationFrame(()=>ScrollTrigger.refresh());},[pathname]);
  useEffect(()=>{document.title=pathname.startsWith('/work')?'Selected Work — Ali Navarro':pathname.startsWith('/contact')?'Contact — Ali Navarro':'Ali Navarro — Photo & Video';},[pathname]);
  return null;
}

function App(){
  const{pathname}=useLocation();
  const page=pathname.startsWith('/work')?'work':pathname.startsWith('/contact')?'contact':'home';
  return <><RouteEffects/><Header/><ParticleCanvas page={page}/><Routes><Route path="/" element={<HomePage/>}/><Route path="/work/" element={<WorkPage/>}/><Route path="/contact/" element={<ContactPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></>;
}
export default App;
