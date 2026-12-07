import React,{useEffect,useMemo,useRef}from'react';
import{Canvas,useFrame,useThree}from'@react-three/fiber';
import*as THREE from'three';
import{RoomEnvironment}from'three/addons/environments/RoomEnvironment.js';

const silver='#c8cbd0',dark='#14171c',gold='#b99a5b';
const clamp=v=>Math.max(0,Math.min(1,v));
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};

function BraceletLink({y,side,index,progress}){
  const ref=useRef();
  useFrame(()=>{if(!ref.current)return;const p=progress.current,e=smooth(.46,.64,p)*(1-smooth(.88,.98,p));ref.current.position.x=side*(index%2?.08:-.08)+side*e*(.3+index*.12);ref.current.position.y=y+side*e*(index*.22);ref.current.position.z=e*(index%2?.45:-.32);ref.current.rotation.z=side*e*(.07+index*.025);});
  return <group ref={ref} position={[0,y,0]}>
    <mesh castShadow receiveShadow><boxGeometry args={[1.42,.36,.28,4,2,2]}/><meshPhysicalMaterial color="#737980" metalness={1} roughness={.24} clearcoat={.5}/></mesh>
    <mesh position={[0,0,.17]} castShadow><boxGeometry args={[.7,.32,.1]}/><meshPhysicalMaterial color="#d5d7d7" metalness={1} roughness={.12} clearcoat={1}/></mesh>
    <mesh position={[-.57,0,.15]}><boxGeometry args={[.17,.3,.07]}/><meshPhysicalMaterial color="#aeb2b6" metalness={1} roughness={.18}/></mesh>
    <mesh position={[.57,0,.15]}><boxGeometry args={[.17,.3,.07]}/><meshPhysicalMaterial color="#aeb2b6" metalness={1} roughness={.18}/></mesh>
    <mesh position={[-.72,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.07,.07,.05,20]}/><meshStandardMaterial color="#3a3e43" metalness={1} roughness={.2}/></mesh>
    <mesh position={[.72,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.07,.07,.05,20]}/><meshStandardMaterial color="#3a3e43" metalness={1} roughness={.2}/></mesh>
  </group>;
}

function Marker({angle}){const a=angle*Math.PI/6;return <group position={[Math.sin(a)*1.43,Math.cos(a)*1.43,.39]} rotation={[0,0,-a]}><mesh castShadow><boxGeometry args={[angle%3===0?.13:.075,angle%3===0?.42:.29,.085]}/><meshPhysicalMaterial color={angle%3===0?gold:'#d7d8d7'} metalness={1} roughness={.14} clearcoat={.65}/></mesh>{angle%3===0&&<mesh position={[0,-.13,.055]}><boxGeometry args={[.045,.1,.035]}/><meshStandardMaterial color="#171a1f" metalness={.8}/></mesh>}</group>}

function Hand({length,width,angle,z,color='#d8d9da',counter=.2}){return <group rotation={[0,0,angle]} position={[0,0,z]}><mesh position={[0,length*.25-counter/2,0]} castShadow><boxGeometry args={[width,length+counter,.055]}/><meshPhysicalMaterial color={color} metalness={1} roughness={.12} clearcoat={.65}/></mesh><mesh position={[0,length*.34,.033]}><boxGeometry args={[width*.38,length*.38,.018]}/><meshBasicMaterial color="#e7e1c9"/></mesh></group>}

function Dial({texture}){return <>
  <mesh position={[0,0,.325]}><circleGeometry args={[1.66,128]}/><meshPhysicalMaterial map={texture} color="#d9d8d2" metalness={.72} roughness={.28} clearcoat={.45}/></mesh>
  {Array.from({length:60},(_,i)=>{const a=i*Math.PI/30,r=1.58;return <mesh key={i} position={[Math.sin(a)*r,Math.cos(a)*r,.39]} rotation={[0,0,-a]}><boxGeometry args={[i%5===0?.025:.012,i%5===0?.11:.055,.018]}/><meshBasicMaterial color={i%5===0?'#8f7746':'#777a7c'}/></mesh>})}
  <mesh position={[0,.77,.405]} rotation={[0,0,Math.PI/4]}><octahedronGeometry args={[.11,0]}/><meshPhysicalMaterial color={gold} metalness={1} roughness={.1}/></mesh>
  <mesh position={[0,.53,.405]}><planeGeometry args={[.66,.17]}/><meshBasicMaterial map={texture.userData.logoTexture} transparent toneMapped={false}/></mesh>
  <mesh position={[0,-.72,.405]}><planeGeometry args={[.66,.2]}/><meshBasicMaterial map={texture.userData.autoTexture} transparent toneMapped={false}/></mesh>
</>}

function Crown(){return <group position={[2.2,0,0]} rotation={[0,0,Math.PI/2]}>
  <mesh castShadow><cylinderGeometry args={[.34,.34,.5,48]}/><meshPhysicalMaterial color="#b4b7ba" metalness={1} roughness={.16} clearcoat={.8}/></mesh>
  {Array.from({length:20},(_,i)=>{const a=i*Math.PI/10;return <mesh key={i} position={[Math.cos(a)*.34,.27,Math.sin(a)*.34]}><boxGeometry args={[.035,.07,.035]}/><meshStandardMaterial color="#5d6268" metalness={1} roughness={.22}/></mesh>})}
  <mesh position={[0,.3,0]}><cylinderGeometry args={[.29,.29,.09,48]}/><meshPhysicalMaterial color={gold} metalness={1} roughness={.12} clearcoat={.8}/></mesh>
  <mesh position={[0,.351,0]} rotation={[Math.PI/2,0,0]}><octahedronGeometry args={[.1,0]}/><meshStandardMaterial color="#24272c" metalness={.7}/></mesh>
</group>}

function Watch({progress}){
  const root=useRef(),caseGroup=useRef(),crown=useRef(),hands=useRef();
  const dialTexture=useMemo(()=>{const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=1024;const c=canvas.getContext('2d'),g=c.createRadialGradient(512,470,40,512,512,510);g.addColorStop(0,'#f3f2ec');g.addColorStop(.5,'#d2d2ce');g.addColorStop(1,'#9fa2a4');c.fillStyle=g;c.fillRect(0,0,1024,1024);c.translate(512,512);for(let i=0;i<720;i++){c.rotate(Math.PI/360);c.strokeStyle=`rgba(255,255,255,${i%7===0?.06:.018})`;c.beginPath();c.moveTo(0,0);c.lineTo(510,0);c.stroke()}const makeText=(text,size,spacing)=>{const cv=document.createElement('canvas');cv.width=700;cv.height=180;const x=cv.getContext('2d');x.fillStyle='#292b2e';x.font=`500 ${size}px Arial`;x.textAlign='center';x.textBaseline='middle';let start=350-(text.length-1)*spacing/2;for(const ch of text){x.fillText(ch,start,90);start+=spacing}const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return t};const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.userData.logoTexture=makeText('MERIDIAN',47,48);t.userData.autoTexture=makeText('AUTOMATIC · 8 BEATS',29,29);return t},[]);
  const dateTexture=useMemo(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.fillStyle='#eeeae0';x.fillRect(0,0,256,128);x.fillStyle='#181a1e';x.font='500 72px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('26',128,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t},[]);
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
      <mesh rotation={[Math.PI/2,0,0]} castShadow receiveShadow><cylinderGeometry args={[2.08,2.03,.58,128]}/><meshPhysicalMaterial color="#23272c" metalness={1} roughness={.17} clearcoat={.7}/></mesh>
      {[[-1.43,1.8,-.13],[1.43,1.8,.13],[-1.43,-1.8,.13],[1.43,-1.8,-.13]].map((p,i)=><mesh key={i} position={[p[0],p[1],-.02]} rotation={[0,0,p[2]]} castShadow><boxGeometry args={[.52,.52,.4]}/><meshPhysicalMaterial color="#343940" metalness={1} roughness={.2} clearcoat={.6}/></mesh>)}
      <mesh position={[0,0,.27]}><torusGeometry args={[1.86,.19,32,128]}/><meshPhysicalMaterial color="#c8cbce" metalness={1} roughness={.09} clearcoat={1}/></mesh>
      <mesh position={[0,0,.29]}><torusGeometry args={[1.66,.035,16,128]}/><meshStandardMaterial color="#111317" metalness={1} roughness={.14}/></mesh>
      <Dial texture={dialTexture}/>
      {Array.from({length:12},(_,i)=><Marker key={i} angle={i}/>) }
      <group ref={hands}>
        <Hand length={1.18} width={.075} angle={-.45} z={.43}/><Hand length={.88} width={.12} angle={1.72} z={.445}/><Hand length={1.38} width={.025} angle={-2.4} z={.46} color={gold} counter={.34}/>
        <mesh position={[0,0,.49]}><sphereGeometry args={[.12,28,28]}/><meshPhysicalMaterial color={gold} metalness={1} roughness={.12}/></mesh>
      </group>
      <mesh position={[.93,.12,.42]}><boxGeometry args={[.58,.38,.085]}/><meshPhysicalMaterial color={gold} metalness={1} roughness={.16}/></mesh>
      <mesh position={[.93,.12,.468]}><planeGeometry args={[.47,.27]}/><meshBasicMaterial map={dateTexture} toneMapped={false}/></mesh>
      <mesh position={[0,0,.53]} scale={[1,1,.13]}><sphereGeometry args={[1.78,128,64]}/><meshPhysicalMaterial color="#ffffff" metalness={0} roughness={.035} transmission={1} transparent opacity={.7} ior={1.52} thickness={.45} clearcoat={1} clearcoatRoughness={.02}/></mesh>
      <mesh position={[0,0,-.32]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[1.72,1.72,.08,96]}/><meshPhysicalMaterial color="#171a1f" metalness={1} roughness={.2}/></mesh>
      <mesh position={[0,0,-.38]}><torusGeometry args={[1.25,.12,20,96]}/><meshPhysicalMaterial color={gold} metalness={1} roughness={.18}/></mesh>
      {[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return <mesh key={i} position={[Math.sin(a)*.78,Math.cos(a)*.78,-.46]}><cylinderGeometry args={[.24,.24,.08,32]}/><meshStandardMaterial color={i%2?gold:'#bfc2c5'} metalness={1} roughness={.2}/></mesh>})}
      <mesh position={[0,0,-.5]} rotation={[0,0,-.65]}><ringGeometry args={[.3,1.42,64,1,0,Math.PI]}/><meshPhysicalMaterial color="#b5b8bb" metalness={1} roughness={.14}/></mesh>
    </group>
    <group ref={crown}><Crown/></group>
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

function StudioEnvironment(){const{gl,scene}=useThree();useEffect(()=>{const generator=new THREE.PMREMGenerator(gl);generator.compileEquirectangularShader();const environment=generator.fromScene(new RoomEnvironment(),.04).texture;scene.environment=environment;scene.environmentIntensity=1.15;return()=>{environment.dispose();generator.dispose();scene.environment=null}},[gl,scene]);return null}

function Scene({progress}){const key=useRef(),rim=useRef();useFrame(({camera,clock})=>{const p=progress.current;camera.position.x=Math.sin(p*Math.PI*2.7)*1.15;camera.position.y=Math.cos(p*Math.PI*2.1)*.45;camera.position.z=8.3-1.7*Math.sin(p*Math.PI);camera.lookAt(0,0,0);key.current.position.x=4+Math.sin(p*Math.PI*2)*2;key.current.intensity=48+Math.sin(p*Math.PI)*16;rim.current.position.y=-1+Math.cos(p*Math.PI*3)*2;});return <><color attach="background" args={['#050608']}/><StudioEnvironment/><ambientLight intensity={.16}/><rectAreaLight ref={key} position={[4,5,6]} width={5} height={7} intensity={50} color="#fff6df"/><rectAreaLight ref={rim} position={[-4,-1,4]} rotation={[0,.5,0]} width={3} height={6} intensity={34} color="#7997bc"/><spotLight position={[0,6,7]} intensity={95} distance={18} angle={.3} penumbra={.85} color="#d7b875" castShadow shadow-mapSize={[1024,1024]}/><Watch progress={progress}/><ParticleWatch progress={progress}/></>}

export default function WatchScene({progress}){return <Canvas shadows dpr={[1,1.6]} camera={{position:[0,0,8.3],fov:42}} gl={{antialias:true,alpha:false,powerPreference:'high-performance'}} onCreated={({gl})=>{gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.08;gl.outputColorSpace=THREE.SRGBColorSpace}}><Scene progress={progress}/></Canvas>}
