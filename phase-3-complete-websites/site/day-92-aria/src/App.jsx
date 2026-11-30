import React,{useLayoutEffect} from 'react';
import {Route,Routes,useLocation} from 'react-router-dom';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Home,Story,Schedule,Travel,Gallery,RSVP} from './pages.jsx';

gsap.registerPlugin(ScrollTrigger);

function Motion(){const {pathname}=useLocation();useLayoutEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const context=gsap.context(()=>{gsap.from('.page-hero > *',{y:34,opacity:0,duration:1.05,stagger:.08,ease:'power3.out'});gsap.utils.toArray('.reveal').forEach(element=>gsap.from(element,{y:55,opacity:0,duration:1.05,ease:'power3.out',scrollTrigger:{trigger:element,start:'top 86%',once:true}}));gsap.utils.toArray('.parallax-img img').forEach(image=>gsap.fromTo(image,{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:image,start:'top bottom',end:'bottom top',scrub:true}}))});return()=>context.revert()},[pathname]);return null}

export default function App(){return <><Motion/><Routes><Route path="/" element={<Home/>}/><Route path="/story" element={<Story/>}/><Route path="/schedule" element={<Schedule/>}/><Route path="/travel" element={<Travel/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/rsvp" element={<RSVP/>}/><Route path="*" element={<Home/>}/></Routes></>}
