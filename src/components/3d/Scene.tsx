import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, Environment } from '@react-three/drei';
import * as THREE from 'three';

function CyberFigure() {
  const g = useRef<THREE.Group>(null);
  const visor = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (g.current) {
      g.current.position.y = Math.sin(t * 0.85) * 0.04;
      g.current.rotation.y = Math.sin(t * 0.4) * 0.1 + state.pointer.x * 0.1;
    }
    if (visor.current) {
      const m = visor.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 0.7 + Math.sin(t * 2.5) * 0.2;
    }
  });
  return (
    <group ref={g} position={[0, -0.4, 0]}>
      {/* torso */}
      <mesh position={[0,0,0]}><boxGeometry args={[0.68,1,0.3]}/><meshStandardMaterial color="#0c0c14" metalness={0.95} roughness={0.1}/></mesh>
      {/* chest plate */}
      <mesh position={[0,0.1,0.16]}><boxGeometry args={[0.4,0.3,0.04]}/><meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.4} metalness={0.8} roughness={0.1}/></mesh>
      {/* chest line */}
      <mesh position={[0,0,0.17]}><boxGeometry args={[0.06,0.4,0.02]}/><meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.8}/></mesh>
      {/* neck */}
      <mesh position={[0,0.56,0]}><cylinderGeometry args={[0.08,0.1,0.18,12]}/><meshStandardMaterial color="#0c0c14" metalness={0.95} roughness={0.1}/></mesh>
      {/* head */}
      <mesh position={[0,0.82,0]}><boxGeometry args={[0.44,0.5,0.36]}/><meshStandardMaterial color="#0d0d1a" metalness={0.9} roughness={0.1}/></mesh>
      {/* visor */}
      <mesh ref={visor} position={[0,0.85,0.19]}><boxGeometry args={[0.32,0.09,0.03]}/><meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.8} metalness={0.5} roughness={0.05}/></mesh>
      {/* side details */}
      <mesh position={[0.2,0.82,0.14]}><boxGeometry args={[0.02,0.08,0.02]}/><meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.6}/></mesh>
      <mesh position={[-0.2,0.82,0.14]}><boxGeometry args={[0.02,0.08,0.02]}/><meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.6}/></mesh>
      {/* hood */}
      <mesh position={[0,1.0,-0.05]}><sphereGeometry args={[0.29,20,20,0,Math.PI*2,0,Math.PI*0.6]}/><meshStandardMaterial color="#05050a" metalness={0.7} roughness={0.3} side={THREE.DoubleSide}/></mesh>
      {/* shoulders */}
      {([-1,1] as const).map(s=>(
        <group key={s}>
          <mesh position={[s*0.42,0.2,0]}><boxGeometry args={[0.2,0.25,0.28]}/><meshStandardMaterial color="#0c0c14" metalness={0.95} roughness={0.1}/></mesh>
          <mesh position={[s*0.42,0.2,0.15]}><boxGeometry args={[0.16,0.07,0.04]}/><meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.5}/></mesh>
          <mesh position={[s*0.44,-0.18,0]}><boxGeometry args={[0.16,0.58,0.18]}/><meshStandardMaterial color="#0c0c14" metalness={0.9} roughness={0.15}/></mesh>
          <mesh position={[s*0.44,-0.54,0]}><boxGeometry args={[0.16,0.2,0.18]}/><meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.2} metalness={0.7} roughness={0.1}/></mesh>
        </group>
      ))}
      {/* hips */}
      <mesh position={[0,-0.63,0]}><boxGeometry args={[0.58,0.44,0.26]}/><meshStandardMaterial color="#090912" metalness={0.85} roughness={0.2}/></mesh>
      {/* legs */}
      {([-1,1] as const).map(s=>(
        <group key={s}>
          <mesh position={[s*0.17,-1.02,0]}><boxGeometry args={[0.2,0.54,0.24]}/><meshStandardMaterial color="#0c0c14" metalness={0.85} roughness={0.2}/></mesh>
          <mesh position={[s*0.17,-0.82,0.13]}><boxGeometry args={[0.04,0.18,0.02]}/><meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.4}/></mesh>
        </group>
      ))}
    </group>
  );
}

// ── Holographic rings ───────────────────────────────────────────────
function HoloRings() {
  const r1=useRef<THREE.Mesh>(null);
  const r2=useRef<THREE.Mesh>(null);
  const r3=useRef<THREE.Mesh>(null);
  useFrame((_,dt)=>{
    if(r1.current) r1.current.rotation.z+=dt*0.45;
    if(r2.current) r2.current.rotation.x+=dt*0.28;
    if(r3.current) r3.current.rotation.y+=dt*0.6;
  });
  return (
    <group>
      <mesh ref={r1} rotation={[Math.PI/2,0,0]}><torusGeometry args={[1.9,0.007,8,120]}/><meshBasicMaterial color="#22D3EE" transparent opacity={0.45}/></mesh>
      <mesh ref={r2} rotation={[0.45,0.25,0]}><torusGeometry args={[2.3,0.005,8,120]}/><meshBasicMaterial color="#8B5CF6" transparent opacity={0.3}/></mesh>
      <mesh ref={r3} rotation={[0.7,0,0.35]}><torusGeometry args={[2.7,0.004,8,100]}/><meshBasicMaterial color="#A78BFA" transparent opacity={0.2}/></mesh>
    </group>
  );
}

// ── Network nodes ────────────────────────────────────────────────────
function NetworkNodes() {
  const grp=useRef<THREE.Group>(null);
  const { nodes, lines } = useMemo(()=>{
    const ns: THREE.Vector3[] = [];
    for(let i=0;i<22;i++){
      const r=2.4+Math.random()*1.4, th=Math.random()*Math.PI*2, ph=Math.acos(2*Math.random()-1);
      ns.push(new THREE.Vector3(r*Math.sin(ph)*Math.cos(th), r*Math.sin(ph)*Math.sin(th)*0.5, r*Math.cos(ph)));
    }
    const ls: [THREE.Vector3,THREE.Vector3][] = [];
    for(let i=0;i<ns.length;i++){
      ls.push([ns[i],ns[(i+1)%ns.length]]);
      if(i%3===0) ls.push([ns[i],ns[(i+6)%ns.length]]);
    }
    return {nodes:ns,lines:ls};
  },[]);
  useFrame((_,dt)=>{ if(grp.current) grp.current.rotation.y-=dt*0.05; });
  return (
    <group ref={grp}>
      {nodes.map((p,i)=>(
        <mesh key={i} position={p}><sphereGeometry args={[0.04,12,12]}/><meshBasicMaterial color="#A78BFA"/></mesh>
      ))}
      {lines.map((l,i)=>{
        const geo=new THREE.BufferGeometry().setFromPoints(l);
        return <primitive key={i} object={new THREE.Line(geo,new THREE.LineBasicMaterial({color:'#8B5CF6',transparent:true,opacity:0.2}))}/>;
      })}
    </group>
  );
}

// ── Particles ────────────────────────────────────────────────────────
function Particles() {
  const pts=useRef<THREE.Points>(null);
  const pos=useMemo(()=>{
    const a=new Float32Array(800*3);
    for(let i=0;i<800;i++){
      const r=3+Math.random()*5,th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1);
      a[i*3]=r*Math.sin(ph)*Math.cos(th); a[i*3+1]=r*Math.sin(ph)*Math.sin(th)*0.5; a[i*3+2]=r*Math.cos(ph);
    }
    return a;
  },[]);
  useFrame((_,dt)=>{
    if(pts.current){ pts.current.rotation.y+=dt*0.025; pts.current.rotation.x+=dt*0.006; }
  });
  return (
    <points ref={pts}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos,3]}/></bufferGeometry>
      <pointsMaterial size={0.025} color="#22D3EE" transparent opacity={0.5} sizeAttenuation depthWrite={false}/>
    </points>
  );
}

// ── Main export ──────────────────────────────────────────────────────
export default function Scene() {
  return (
    <>
      <color attach="background" args={['#060608']}/>
      <ambientLight intensity={0.25}/>
      <pointLight position={[3,4,3]}  intensity={2.5} color="#22D3EE"/>
      <pointLight position={[-3,2,-2]} intensity={2}   color="#8B5CF6"/>
      <pointLight position={[0,-2,4]}  intensity={1}   color="#A78BFA"/>
      <Sparkles count={60} scale={6} size={1.2} speed={0.3} color="#8B5CF6"/>
      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.15}>
  <CyberFigure />
</Float>
      <HoloRings/>
      <NetworkNodes/>
      <Particles/>
      <Environment preset="city"/>
    </>
  );
}
