import React,{useEffect,useMemo,useRef,useState} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import {Link,NavLink,useLocation} from 'react-router-dom';
import * as THREE from 'three';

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

function Ring({progress=0}){
  const group=useRef();useFrame(({pointer},delta)=>{if(!group.current)return;group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,-.4+progress*Math.PI*1.7+pointer.x*.12,4,delta);group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,.08+progress*.5-pointer.y*.08,4,delta)});
  const stones=Array.from({length:11},(_,i)=>{const angle=-.82+i*.16;return [Math.sin(angle)*1.31,Math.cos(angle)*1.31,0]});
  return <group ref={group} position={[0,-.24,0]} scale={.9} rotation={[.08,-.4,.08]}>
    <mesh castShadow><torusGeometry args={[1.3,.105,40,180]}/><meshStandardMaterial color="#d2a850" metalness={1} roughness={.16}/></mesh>
    <group position={[0,1.42,0]}><mesh castShadow scale={[.62,.42,.62]}><octahedronGeometry args={[.62,2]}/><meshPhysicalMaterial color="#ffffff" metalness={.03} roughness={.04} transmission={.75} thickness={1.2} ior={2.1}/></mesh>{[-.36,.36].map(x=><mesh key={x} position={[x,-.17,0]} rotation={[0,0,x>0?-.2:.2]}><cylinderGeometry args={[.035,.055,.55,12]}/><meshStandardMaterial color="#d2a850" metalness={1} roughness={.18}/></mesh>)}</group>
    {stones.map((p,i)=><mesh key={i} position={p} scale={i===5?.16:.095}><octahedronGeometry args={[1,1]}/><meshPhysicalMaterial color="#f7fbff" metalness={.15} roughness={.05} transmission={.5}/></mesh>)}
  </group>;
}

export function RingScene({progress=0,className=''}){return <div className={`ring-scene ${className}`} aria-hidden="true"><Canvas shadows dpr={[1,1.5]} camera={{position:[0,0,5.4],fov:38}} gl={{antialias:true,alpha:true}}><ambientLight intensity={.72}/><spotLight position={[-4,5,5]} intensity={125} angle={.52} penumbra={.65} color="#fff1cf" castShadow/><pointLight position={[3,-1,3]} intensity={55} color="#c77a34"/><Ring progress={progress}/></Canvas></div>}

export function Marquee(){return <div className="marquee" aria-hidden="true"><div>{Array.from({length:8},(_,i)=><span key={i}>Aria & Kiran ✦ 12 June 2027 ✦ </span>)}</div></div>}

export function WeekendCards({moments}){return <div className="moment-grid">{moments.map((item,index)=><article className="moment-card reveal" key={item.title}><div className="image-wrap"><img src={item.image} alt="" loading="lazy"/></div><p className="eyebrow">0{index+1} {item.day}</p><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>}

export function PageHero({eyebrow,title,copy,children}){return <section className="page-hero"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1>{copy&&<p>{copy}</p>}{children}</section>}
