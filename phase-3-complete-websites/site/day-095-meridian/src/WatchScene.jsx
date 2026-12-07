import React,{useMemo,useRef}from'react';
import{Canvas,useFrame}from'@react-three/fiber';
import*as THREE from'three';

const silver='#c8cbd0',dark='#14171c',gold='#b99a5b';
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};

function BraceletLink({y,side,index,progress}){
  const ref=useRef();
  useFrame(()=>{if(!ref.current)return;const p=progress.current,e=smooth(.46,.64,p)*(1-smooth(.88,.98,p));ref.current.position.x=side*(index%2?.08:-.08)+side*e*(.3+index*.12);ref.current.position.y=y+side*e*(index*.22);ref.current.position.z=e*(index%2?.45:-.32);ref.current.rotation.z=side*e*(.07+index*.025);});
  return <group ref={ref} position={[0,y,0]}><mesh><boxGeometry args={[1.35,.38,.26]}/><meshPhysicalMaterial color={silver} metalness={.92} roughness={.18}/></mesh><mesh position={[0,0,.15]}><boxGeometry args={[.56,.31,.09]}/><meshPhysicalMaterial color="#eeeeeb" metalness={.9} roughness={.15}/></mesh></group>;
}

function Marker({angle}){const a=angle*Math.PI/6;return <mesh position={[Math.sin(a)*1.48,Math.cos(a)*1.48,.3]} rotation={[0,0,-a]}><boxGeometry args={[angle%3===0?.12:.07,angle%3===0?.42:.3,.07]}/><meshPhysicalMaterial color={angle===0?gold:'#d7d8d7'} metalness={.85} roughness={.2}/></mesh>}

function Hand({length,width,angle,z,color='#d8d9da'}){return <group rotation={[0,0,angle]} position={[0,0,z]}><mesh position={[0,length*.25,0]}><boxGeometry args={[width,length,.06]}/><meshPhysicalMaterial color={color} metalness={.85} roughness={.18}/></mesh></group>}

function Watch({progress}){
  const root=useRef(),caseGroup=useRef(),crown=useRef(),hands=useRef();
  useFrame(({clock})=>{
    const p=progress.current,e=smooth(.44,.64,p)*(1-smooth(.88,.98,p)),solid=1-smooth(.6,.69,p)+smooth(.91,.99,p);
    root.current.scale.setScalar(.82*Math.max(.015,solid));
    root.current.position.x=THREE.MathUtils.lerp(1.55,0,smooth(.03,.28,p));
    root.current.position.y=Math.sin(p*Math.PI*5)*.12;
    root.current.rotation.y=p*Math.PI*3.1;
    root.current.rotation.x=-.08+Math.sin(p*Math.PI*2)*.28;
    caseGroup.current.position.z=e*1.5;crown.current.position.x=2.08+e*1.4;
    hands.current.rotation.z=-p*Math.PI*22-clock.elapsedTime*.015;
  });
  return <group ref={root}>
    {[1,2,3,4,5,6,7].map(i=><BraceletLink key={'t'+i} y={2.02+i*.4} side={1} index={i} progress={progress}/>) }
    {[1,2,3,4,5,6,7].map(i=><BraceletLink key={'b'+i} y={-2.02-i*.4} side={-1} index={i} progress={progress}/>) }
    <group ref={caseGroup}>
      <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[2.08,2.08,.52,96]}/><meshPhysicalMaterial color="#8f949b" metalness={1} roughness={.16}/></mesh>
      <mesh position={[0,0,.28]}><torusGeometry args={[1.82,.18,24,96]}/><meshPhysicalMaterial color={silver} metalness={1} roughness={.12}/></mesh>
      <mesh position={[0,0,.25]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[1.67,1.67,.14,96]}/><meshPhysicalMaterial color="#c4c3bd" metalness={.62} roughness={.28}/></mesh>
      <mesh position={[0,0,.38]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[1.77,1.77,.09,96]}/><meshPhysicalMaterial color="#eef2f5" metalness={.05} roughness={.04} transmission={.42} transparent opacity={.5} thickness={.25}/></mesh>
      {Array.from({length:12},(_,i)=><Marker key={i} angle={i}/>) }
      <mesh position={[0,.83,.34]}><octahedronGeometry args={[.12,0]}/><meshPhysicalMaterial color={gold} metalness={1} roughness={.12}/></mesh>
      <group ref={hands}>
        <Hand length={1.17} width={.09} angle={-.45} z={.39}/><Hand length={.92} width={.13} angle={1.72} z={.41}/><Hand length={1.35} width={.028} angle={-2.4} z={.44} color={gold}/>
        <mesh position={[0,0,.46]}><sphereGeometry args={[.12,20,20]}/><meshPhysicalMaterial color={silver} metalness={1}/></mesh>
      </group>
      <mesh position={[.94,.12,.39]}><boxGeometry args={[.54,.35,.06]}/><meshStandardMaterial color="#e5e2da"/></mesh>
      <mesh position={[.94,.12,.43]}><planeGeometry args={[.44,.24]}/><meshBasicMaterial color="#c9c6be"/></mesh>
      <mesh position={[.94,.12,.45]}><boxGeometry args={[.04,.13,.01]}/><meshBasicMaterial color="#4d4e4f"/></mesh>
    </group>
    <group ref={crown} position={[2.08,0,0]} rotation={[0,0,Math.PI/2]}><mesh><cylinderGeometry args={[.36,.36,.5,40]}/><meshPhysicalMaterial color={silver} metalness={1} roughness={.15}/></mesh><mesh position={[0,.28,0]}><cylinderGeometry args={[.28,.28,.08,40]}/><meshPhysicalMaterial color={gold} metalness={1}/></mesh></group>
  </group>;
}

const vertex=`attribute vec3 aExplode;attribute vec3 aWord;attribute float aSize;attribute float aSeed;uniform float uPhase;uniform float uTime;uniform float uPixel;varying float vA;void main(){vec3 p;if(uPhase<1.)p=mix(position,aExplode,smoothstep(0.,1.,uPhase));else if(uPhase<2.)p=mix(aExplode,aWord,smoothstep(1.,2.,uPhase));else p=mix(aWord,position,smoothstep(2.,3.,uPhase));p.z+=sin(uTime*.35+aSeed*20.)*.035;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aSize*uPixel*(13./max(1.,-mv.z));vA=.46+.54*smoothstep(-3.,3.,p.z);}`;
const fragment=`varying float vA;uniform float uOpacity;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=1.-smoothstep(.08,.5,d);gl_FragColor=vec4(vec3(.92,.91,.88),a*vA*uOpacity);}`;

function ParticleWatch({progress}){
  const mat=useRef(),pts=useRef();
  const data=useMemo(()=>{
    const count=innerWidth<700?12000:28000,pos=new Float32Array(count*3),exp=new Float32Array(count*3),word=new Float32Array(count*3),size=new Float32Array(count),seed=new Float32Array(count);
    const canvas=document.createElement('canvas');canvas.width=1000;canvas.height=240;const c=canvas.getContext('2d');c.fillStyle='#fff';c.font='700 150px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText('MERIDIAN',500,120);const pix=c.getImageData(0,0,1000,240).data,spots=[];for(let y=0;y<240;y+=3)for(let x=0;x<1000;x+=3)if(pix[(y*1000+x)*4+3]>100)spots.push([x,y]);
    for(let i=0;i<count;i++){
      const k=i*3,r=Math.random();let x,y,z;
      if(r<.62){const a=Math.random()*Math.PI*2,rr=1.2+Math.random()*.95;x=Math.cos(a)*rr;y=Math.sin(a)*rr;z=(Math.random()-.5)*.5;}else{const top=Math.random()>.5?1:-1;x=(Math.random()-.5)*1.55;y=top*(2+Math.random()*3.3);z=(Math.random()-.5)*.35;}
      pos[k]=x;pos[k+1]=y;pos[k+2]=z;const rad=2+Math.random()*7,a=Math.random()*Math.PI*2;exp[k]=x+Math.cos(a)*rad;exp[k+1]=y+Math.sin(a)*rad;exp[k+2]=(Math.random()-.5)*8;const s=spots[i%spots.length];word[k]=(s[0]-500)/95;word[k+1]=(120-s[1])/95;word[k+2]=(Math.random()-.5)*.18;size[i]=.7+Math.pow(Math.random(),4)*4;seed[i]=Math.random();
    }return{count,pos,exp,word,size,seed};
  },[]);
  const geo=useMemo(()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(data.pos,3));g.setAttribute('aExplode',new THREE.BufferAttribute(data.exp,3));g.setAttribute('aWord',new THREE.BufferAttribute(data.word,3));g.setAttribute('aSize',new THREE.BufferAttribute(data.size,1));g.setAttribute('aSeed',new THREE.BufferAttribute(data.seed,1));return g;},[data]);
  const uniforms=useMemo(()=>({uPhase:{value:0},uTime:{value:0},uPixel:{value:Math.min(devicePixelRatio,1.6)},uOpacity:{value:0}}),[]);
  useFrame(({clock})=>{const p=progress.current;mat.current.uniforms.uPhase.value=clamp((p-.58)/.38)*3;mat.current.uniforms.uOpacity.value=smooth(.56,.64,p)*(1-smooth(.98,1,p));mat.current.uniforms.uTime.value=clock.elapsedTime;pts.current.rotation.y=Math.sin(clock.elapsedTime*.08)*.08;});
  return <points ref={pts} geometry={geo} frustumCulled={false}><shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending}/></points>;
}

function Scene({progress}){useFrame(({camera,clock})=>{const p=progress.current;camera.position.x=Math.sin(p*Math.PI*2.7)*1.15;camera.position.y=Math.cos(p*Math.PI*2.1)*.45;camera.position.z=8.3-1.7*Math.sin(p*Math.PI);camera.lookAt(0,0,0);});return <><color attach="background" args={['#050608']}/><ambientLight intensity={.9}/><directionalLight position={[4,6,7]} intensity={4.2} color="#fff7e8"/><pointLight position={[-5,-2,5]} intensity={2.7} color="#8ea8c8"/><spotLight position={[0,5,6]} intensity={3} angle={.4} penumbra={1} color="#d7b875"/><Watch progress={progress}/><ParticleWatch progress={progress}/></>}

export default function WatchScene({progress}){return <Canvas dpr={[1,1.6]} camera={{position:[0,0,8.3],fov:42}} gl={{antialias:true,alpha:false,powerPreference:'high-performance'}}><Scene progress={progress}/></Canvas>}
