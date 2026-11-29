import React,{Suspense,useEffect,useMemo,useRef,useState} from 'react';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {Image as DreiImage,MeshReflectorMaterial,RoundedBox} from '@react-three/drei';
import * as THREE from 'three';
import {projects} from './data.js';

const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));

function CameraRig({moveRef,activeIndex,onIndexChange,entered}){
  const {camera}=useThree();
  const target=useRef(new THREE.Vector3(0,2.25,entered?7:10));
  const keys=useRef({});
  const lastIndex=useRef(activeIndex);
  useEffect(()=>{target.current.z=7-activeIndex*3.05},[activeIndex]);
  useEffect(()=>{
    const down=e=>{keys.current[e.key.toLowerCase()]=true};
    const up=e=>{keys.current[e.key.toLowerCase()]=false};
    const wheel=e=>{if(Math.abs(e.deltaY)>3){target.current.z=clamp(target.current.z-e.deltaY*.008,-27,8)}};
    window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('wheel',wheel,{passive:true});
    return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('wheel',wheel)};
  },[]);
  useFrame((_,delta)=>{
    const speed=delta*4.4;
    const k=keys.current,m=moveRef.current;
    if(k.w||k.arrowup||m.forward)target.current.z-=speed;
    if(k.s||k.arrowdown||m.back)target.current.z+=speed;
    if(k.a||k.arrowleft||m.left)target.current.x-=speed;
    if(k.d||k.arrowright||m.right)target.current.x+=speed;
    target.current.z=clamp(target.current.z,-27,8);target.current.x=clamp(target.current.x,-4.2,4.2);
    camera.position.lerp(target.current,1-Math.exp(-delta*3.8));
    camera.lookAt(camera.position.x*.12,1.85,camera.position.z-6);
    const index=clamp(Math.round((7-target.current.z)/3.05),0,projects.length-1);
    if(index!==lastIndex.current){lastIndex.current=index;onIndexChange(index)}
  });
  return null;
}

function Stone({position,scale=[1,1,1],rotation=[0,0,0],color='#d8ccb5',roughness=.72}){
  return <mesh position={position} scale={scale} rotation={rotation} castShadow receiveShadow><boxGeometry/><meshStandardMaterial color={color} roughness={roughness}/></mesh>;
}

function Column({x,z,scale=1}){
  return <group position={[x,0,z]} scale={scale}>
    <mesh position={[0,2.7,0]} castShadow receiveShadow><cylinderGeometry args={[.46,.62,5.4,10]}/><meshStandardMaterial color="#d5c8af" roughness={.84}/></mesh>
    <mesh position={[0,5.25,0]} castShadow><cylinderGeometry args={[.72,.52,.34,12]}/><meshStandardMaterial color="#e0d4bd" roughness={.78}/></mesh>
    <mesh position={[0,.16,0]} receiveShadow><cylinderGeometry args={[.72,.78,.32,12]}/><meshStandardMaterial color="#cdbfa5" roughness={.84}/></mesh>
  </group>;
}

function Skylight({z,wide=5.4}){
  return <group position={[0,5.92,z]} rotation={[Math.PI/2,0,0]}>
    <mesh><circleGeometry args={[wide,48]}/><meshBasicMaterial color="#e8f1f0" toneMapped={false}/></mesh>
    {[0,.34,.68,1.02,1.36].map((_,i)=><mesh key={i} position={[(i-2)*wide*.34,0,.02]}><boxGeometry args={[.035,wide*1.75,.025]}/><meshBasicMaterial color="#5c5a55"/></mesh>)}
    <mesh position={[0,0,.05]}><torusGeometry args={[wide,.12,10,64]}/><meshStandardMaterial color="#d8cbb3"/></mesh>
  </group>;
}

function Sculpture(){
  const ref=useRef();
  useFrame((_,d)=>{ref.current.rotation.y+=d*.08});
  return <group position={[0,1.5,-2]}>
    <mesh position={[0,-1.2,0]} receiveShadow><cylinderGeometry args={[2.15,2.35,.55,64]}/><meshStandardMaterial color="#d4c7ae" roughness={.62}/></mesh>
    <mesh ref={ref} castShadow rotation={[0,0,.15]} scale={[1.15,1.7,1.15]}><torusKnotGeometry args={[.72,.25,150,24,2,3]}/><meshStandardMaterial color="#eee7d8" roughness={.42}/></mesh>
  </group>;
}

function Artwork({project,index,onOpen}){
  const [hover,setHover]=useState(false);
  const side=index%2===0?1:-1;
  const z=4-index*3.05;
  const y=2.6+(index%3===0?.18:0);
  const width=index%4===0?2.15:1.72;
  const height=index%4===0?1.55:2.05;
  return <group position={[side*7.72,y,z]} rotation={[0,side===1?-Math.PI/2:Math.PI/2,0]} scale={hover?1.055:1}>
    <RoundedBox args={[width+.25,height+.25,.15]} radius={.03} smoothness={2} castShadow><meshStandardMaterial color="#1b1915" roughness={.55}/></RoundedBox>
    <mesh position={[0,0,.09]}><planeGeometry args={[width,height]}/><meshStandardMaterial color="#f2eee5"/></mesh>
    <DreiImage url={project.image} position={[0,0,.101]} scale={[width-.18,height-.18]} transparent toneMapped={false} onPointerOver={e=>{e.stopPropagation();setHover(true);document.body.style.cursor='pointer'}} onPointerOut={()=>{setHover(false);document.body.style.cursor='default'}} onClick={e=>{e.stopPropagation();onOpen(project.slug)}}/>
    {hover&&<mesh position={[0,-height/2-.24,.05]}><planeGeometry args={[width,.28]}/><meshBasicMaterial color="#f5f1e8"/></mesh>}
  </group>;
}

function MuseumArchitecture({onOpen}){
  return <>
    <color attach="background" args={['#ddd2be']}/>
    <fog attach="fog" args={['#e1d6c2',18,49]}/>
    <ambientLight intensity={.65}/><hemisphereLight args={['#f4fbff','#9d8d71',1.1]}/>
    <directionalLight position={[-7,11,9]} intensity={3.2} castShadow shadow-mapSize={[2048,2048]} shadow-camera-left={-15} shadow-camera-right={15} shadow-camera-top={18} shadow-camera-bottom={-28}/>
    <spotLight position={[7,8,-8]} intensity={140} angle={.42} penumbra={.7} color="#fff3cd" castShadow/>
    <mesh rotation={[-Math.PI/2,0,0]} receiveShadow>
      <planeGeometry args={[18,45]}/>
      <MeshReflectorMaterial color="#d9cdb6" roughness={.24} metalness={.04} blur={[320,90]} resolution={1024} mixBlur={1.1} mixStrength={.55} depthScale={.4} minDepthThreshold={.35} maxDepthThreshold={1.4}/>
    </mesh>
    <Stone position={[-8.35,3,-11]} scale={[.5,6,45]} color="#d2c5ae"/><Stone position={[8.35,3,-11]} scale={[.5,6,45]} color="#d2c5ae"/>
    <Stone position={[0,6.35,-11]} scale={[17,1,45]} color="#ddd1ba"/>
    <Stone position={[0,2.8,-33]} scale={[17,5.6,.6]} color="#cfc1a8"/>
    {[-7.1,7.1].map(x=><React.Fragment key={x}>{[3,-7,-17,-27].map(z=><Column key={`${x}-${z}`} x={x} z={z} scale={z%2?1:.92}/>)}</React.Fragment>)}
    {[1,-11,-23].map((z,i)=><Skylight key={z} z={z} wide={i===1?4.8:5.35}/>)}
    <Sculpture/>
    {projects.map((p,i)=><Artwork key={p.slug} project={p} index={i} onOpen={onOpen}/>)}
    <group position={[5.8,1.35,5.5]}>{Array.from({length:7},(_,i)=><mesh key={i} position={[i*.4,1.1-i*.11,0]} castShadow><boxGeometry args={[.28,2.2+i*.2,.22]}/><meshStandardMaterial color="#b6872f" roughness={.6}/></mesh>)}</group>
  </>;
}

export default function Museum({activeIndex,onIndexChange,onOpen,moveRef,entered,onReady}){
  return <div className="museum-canvas" aria-label="Interactive three dimensional museum">
    <Canvas shadows dpr={[1,1.65]} camera={{position:[0,2.25,10],fov:53,near:.1,far:80}} gl={{antialias:true,powerPreference:'high-performance'}} onCreated={({gl})=>{gl.outputColorSpace=THREE.SRGBColorSpace;gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.12;onReady()}}>
      <Suspense fallback={null}><MuseumArchitecture onOpen={onOpen}/><CameraRig moveRef={moveRef} activeIndex={activeIndex} onIndexChange={onIndexChange} entered={entered}/></Suspense>
    </Canvas>
  </div>;
}
