import React,{useEffect,useMemo,useRef,useState} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import {Link,NavLink,useLocation} from 'react-router-dom';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const nav=[['Our Story','/story'],['Schedule','/schedule'],['Travel','/travel'],['Gallery','/gallery'],['RSVP','/rsvp']];

export function Header(){
  const [open,setOpen]=useState(false);const {pathname}=useLocation();
  useEffect(()=>setOpen(false),[pathname]);
  return <header className="header"><Link className="brand" to="/" aria-label="Home">A & K</Link><nav className="desktop-nav" aria-label="Main">{nav.map(([label,to])=><NavLink key={to} to={to}>{label}</NavLink>)}</nav><button className="menu-button" onClick={()=>setOpen(true)} aria-expanded={open}>Menu</button>{open&&<div className="mobile-menu" role="dialog" aria-label="Menu"><Link className="brand" to="/">A & K</Link><button onClick={()=>setOpen(false)}>Close</button><nav>{[['Home','/'],...nav].map(([label,to])=><NavLink key={to} to={to}>{label}</NavLink>)}</nav></div>}</header>;
}

export function Footer(){return <footer><div><span>Aria & Kiran</span><span>12 June 2027</span></div><nav aria-label="Footer">{[['Home','/'],...nav].map(([label,to])=><Link key={to} to={to}>{label}</Link>)}</nav></footer>}

export function Page({children,className=''}){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return <><Header/><main className={className}>{children}</main><Footer/></>}

export function Eyebrow({children}){return <p className="eyebrow">{children}</p>}
export function ButtonLink({to,children,light=false}){return <Link className={`button-link ${light?'light':''}`} to={to}>{children}</Link>}
export function RSVPCallout({title='Will you be there?',copy='Kindly reply by 1 April 2027. It only takes a minute.'}){return <section className="cta-section reveal"><h2>{title}</h2><p>{copy}</p><ButtonLink to="/rsvp">RSVP NOW</ButtonLink></section>}

export function Countdown(){
  const target=useMemo(()=>new Date('2027-06-12T15:30:00'),[]);const [parts,setParts]=useState({days:0,hours:0,minutes:0,seconds:0});
  useEffect(()=>{const tick=()=>{const diff=Math.max(0,target-Date.now());setParts({days:Math.floor(diff/86400000),hours:Math.floor(diff/3600000)%24,minutes:Math.floor(diff/60000)%60,seconds:Math.floor(diff/1000)%60})};tick();const id=setInterval(tick,1000);return()=>clearInterval(id)},[target]);
  return <div className="countdown" role="timer" aria-label="Time until the wedding">{Object.entries(parts).map(([key,value])=><div key={key}><strong>{String(value).padStart(2,'0')}</strong><span>{key}</span></div>)}</div>;
}

function GoldBand({plain=false}){
  const geometry=useMemo(()=>{const shape=new THREE.Shape();shape.absarc(0,0,1.34,0,Math.PI*2,false);const hole=new THREE.Path();hole.absarc(0,0,1.18,0,Math.PI*2,true);shape.holes.push(hole);const value=new THREE.ExtrudeGeometry(shape,{depth:.15,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.032,bevelThickness:.032,curveSegments:128});value.translate(0,0,-.075);return value},[]);
  return <mesh geometry={geometry} castShadow receiveShadow><meshPhysicalMaterial color={plain?'#c99d45':'#d8aa4d'} metalness={.96} roughness={.14} envMapIntensity={1.35} clearcoat={1} clearcoatRoughness={.06}/></mesh>;
}

function Diamond(){
  const halo=Array.from({length:14},(_,i)=>{const angle=i/14*Math.PI*2;return [Math.cos(angle)*.54,-.22,Math.sin(angle)*.54]});
  const prongs=Array.from({length:6},(_,i)=>{const angle=i/6*Math.PI*2;return [Math.cos(angle)*.42,-.02,Math.sin(angle)*.42]});
  return <group position={[0,1.52,.02]}>
    <mesh castShadow position={[0,.13,0]}><cylinderGeometry args={[.32,.52,.25,12,1,false]}/><meshPhysicalMaterial color="#ffffff" metalness={0} roughness={.015} transmission={.9} thickness={1.4} ior={2.42} envMapIntensity={2.2} clearcoat={1}/></mesh>
    <mesh castShadow position={[0,-.2,0]}><cylinderGeometry args={[.52,.035,.43,12,1,false]}/><meshPhysicalMaterial color="#ffffff" metalness={0} roughness={.015} transmission={.9} thickness={1.4} ior={2.42} envMapIntensity={2.2} clearcoat={1}/></mesh>
    <mesh position={[0,.275,0]}><cylinderGeometry args={[.32,.32,.035,12]}/><meshPhysicalMaterial color="#ffffff" metalness={0} roughness={.01} transmission={.92} thickness={1} ior={2.42} envMapIntensity={2.2}/></mesh>
    <mesh position={[0,-.23,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.53,.025,12,64]}/><meshPhysicalMaterial color="#d8ad51" metalness={1} roughness={.12}/></mesh>
    {halo.map((position,i)=><mesh key={`halo-${i}`} position={position} scale={.052}><octahedronGeometry args={[1,1]}/><meshPhysicalMaterial color="#ffffff" metalness={.03} roughness={.06} transmission={.28} clearcoat={1}/></mesh>)}
    {prongs.map((position,i)=><mesh key={`prong-${i}`} position={position}><cylinderGeometry args={[.025,.035,.55,10]}/><meshPhysicalMaterial color="#d9b25a" metalness={1} roughness={.14}/></mesh>)}
  </group>;
}

function ParticleField(){
  const positions=useMemo(()=>{const points=new Float32Array(420*3);for(let i=0;i<420;i++){const seed=i+1;points[i*3]=Math.sin(seed*12.9898)*5.8;points[i*3+1]=Math.sin(seed*78.233)*3.1;points[i*3+2]=-1.5-Math.abs(Math.sin(seed*37.719))*3.5}return points},[]);
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial color="#d8bd8a" size={.018} transparent opacity={.42} sizeAttenuation/></points>;
}

function Ring({progress=0,sequence=false}){
  const group=useRef(),companion=useRef();
  const shoulderStones=Array.from({length:15},(_,i)=>{const angle=-.93+i*(1.86/14);return [Math.sin(angle)*1.27,Math.cos(angle)*1.27,.12]});
  useFrame(({clock,pointer,camera},delta)=>{if(!group.current||!companion.current)return;const time=clock.getElapsedTime();const final=THREE.MathUtils.smoothstep(progress,.5,.92);const close=1-THREE.MathUtils.smoothstep(progress,.1,.42);const targetScale=sequence?THREE.MathUtils.lerp(.62,1.05,close):.8;const targetX=sequence?THREE.MathUtils.lerp(.36,.18,close):0;const targetY=sequence?THREE.MathUtils.lerp(.03,-.3,close):-.18+Math.sin(time*.52)*.025;group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x,targetScale,4.2,delta));group.current.position.x=THREE.MathUtils.damp(group.current.position.x,targetX,4.2,delta);group.current.position.y=THREE.MathUtils.damp(group.current.position.y,targetY,4.2,delta);group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,(sequence?.02:.065)+Math.sin(time*.31)*.025-pointer.y*.035,3.8,delta);group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,sequence?THREE.MathUtils.lerp(.42,.03,close)+Math.sin(time*.32)*.07:-.62+Math.sin(time*.34)*.18+pointer.x*.08,3.8,delta);group.current.rotation.z=THREE.MathUtils.damp(group.current.rotation.z,sequence?THREE.MathUtils.lerp(.02,-.025,final):.015,3.8,delta);const bandIn=sequence?THREE.MathUtils.smoothstep(progress,.38,.84):0;companion.current.scale.setScalar(THREE.MathUtils.damp(companion.current.scale.x,.82*bandIn,4.5,delta));companion.current.position.x=THREE.MathUtils.damp(companion.current.position.x,THREE.MathUtils.lerp(-1.7,-.48,bandIn),4.2,delta);companion.current.position.y=THREE.MathUtils.damp(companion.current.position.y,THREE.MathUtils.lerp(1.5,-.26,bandIn),4.2,delta);companion.current.rotation.x=THREE.MathUtils.damp(companion.current.rotation.x,1.35,4,delta);companion.current.rotation.y=THREE.MathUtils.damp(companion.current.rotation.y,-.28,4,delta);companion.current.rotation.z=THREE.MathUtils.damp(companion.current.rotation.z,.08,4,delta);camera.position.z=THREE.MathUtils.damp(camera.position.z,sequence?THREE.MathUtils.lerp(5.85,4.9,close):5.35,3.6,delta);camera.position.x=THREE.MathUtils.damp(camera.position.x,sequence?-.05:0,3.6,delta);camera.lookAt(0,0,0)});
  return <group>
    <group ref={group} position={[0,-.18,0]} scale={.8} rotation={[.065,-.62,.015]}><GoldBand/><Diamond/>{shoulderStones.map((position,i)=><mesh key={i} position={position} scale={i===7?.06:.045}><octahedronGeometry args={[1,1]}/><meshPhysicalMaterial color="#ffffff" metalness={.03} roughness={.06} transmission={.28} clearcoat={1}/></mesh>)}</group>
    <group ref={companion} position={[-1.7,1.5,-.3]} scale={.001}><GoldBand plain/></group>
  </group>;
}

export function RingScene({progress=0,className='',sequence=false}){return <div className={`ring-scene ${className}`} aria-hidden="true"><Canvas shadows dpr={[1,1.5]} camera={{position:[0,0,5.35],fov:36}} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}} onCreated={({gl,scene})=>{gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.12;gl.shadowMap.type=THREE.PCFSoftShadowMap;const generator=new THREE.PMREMGenerator(gl);scene.environment=generator.fromScene(new RoomEnvironment(),.04).texture;generator.dispose()}}><fog attach="fog" args={['#080604',5.5,10]}/><ambientLight intensity={.8}/><hemisphereLight args={['#ffe6b6','#241308',2.2]}/><spotLight position={[-4,6,5]} intensity={135} angle={.48} penumbra={.72} color="#fff0c8" castShadow/><spotLight position={[4,1,4]} intensity={105} angle={.7} penumbra={.85} color="#d68a3c"/><directionalLight position={[2,5,4]} intensity={3.2} color="#ffd890"/><pointLight position={[0,-2,3]} intensity={35} color="#7f4822"/><ParticleField/><Ring progress={progress} sequence={sequence}/></Canvas></div>}

export function Marquee(){return <div className="marquee" aria-hidden="true"><div>{Array.from({length:8},(_,i)=><span key={i}>Aria & Kiran ✦ 12 June 2027 ✦ </span>)}</div></div>}

export function WeekendCards({moments}){return <div className="moment-grid">{moments.map((item,index)=><article className="moment-card reveal" key={item.title}><div className="image-wrap"><img src={item.image} alt="" loading="lazy"/></div><p className="eyebrow">0{index+1} {item.day}</p><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>}

export function PageHero({eyebrow,title,copy,children}){return <section className="page-hero"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1>{copy&&<p>{copy}</p>}{children}</section>}
