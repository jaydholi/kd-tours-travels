import { Canvas } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';

function Vehicle() {
  return <group rotation={[0.04, -0.32, 0]} position={[0, -0.18, 0]}>
    <mesh castShadow position={[0, 0.22, 0]}><boxGeometry args={[3.3, .48, 1.35]} /><meshStandardMaterial color="#151515" metalness={.85} roughness={.22} /></mesh>
    <mesh castShadow position={[-.12, .62, 0]}><boxGeometry args={[1.85, .56, 1.2]} /><meshStandardMaterial color="#202020" metalness={.8} roughness={.2} /></mesh>
    <mesh position={[-.12, .65, .615]}><boxGeometry args={[1.45, .34, .025]} /><meshPhysicalMaterial color="#ff7a00" metalness={.4} roughness={.12} transmission={.18} /></mesh>
    <mesh position={[-.12, .65, -.615]}><boxGeometry args={[1.45, .34, .025]} /><meshPhysicalMaterial color="#ff7a00" metalness={.4} roughness={.12} transmission={.18} /></mesh>
    {[[-1.05,.02,.68],[1.03,.02,.68],[-1.05,.02,-.68],[1.03,.02,-.68]].map((p,i)=><group key={i} position={p as [number,number,number]} rotation={[Math.PI/2,0,0]}>
      <mesh castShadow><cylinderGeometry args={[.36,.36,.2,32]} /><meshStandardMaterial color="#090909" roughness={.8}/></mesh>
      <mesh><cylinderGeometry args={[.19,.19,.205,24]} /><meshStandardMaterial color="#a9a9a9" metalness={.9} roughness={.2}/></mesh>
    </group>)}
    <mesh position={[1.67,.27,.45]}><boxGeometry args={[.04,.12,.18]}/><meshBasicMaterial color="#ff7a00"/></mesh>
    <mesh position={[1.67,.27,-.45]}><boxGeometry args={[.04,.12,.18]}/><meshBasicMaterial color="#ff7a00"/></mesh>
  </group>;
}
function Orbit() {
  return <group rotation={[Math.PI/2.6, .2, -.25]}>
    <mesh><torusGeometry args={[2.45,.012,8,160]}/><meshBasicMaterial color="#ff7a00"/></mesh>
    <mesh rotation={[.5,0,.5]}><torusGeometry args={[2.72,.007,8,160]}/><meshBasicMaterial color="#ffffff" transparent opacity={.42}/></mesh>
    <mesh position={[2.45,0,0]}><sphereGeometry args={[.075,20,20]}/><meshBasicMaterial color="#ff7a00" toneMapped={false}/></mesh>
  </group>;
}
export default function Scene3D() {
  return <div className="scene3d" aria-label="Animated three-dimensional car illustration">
    <Canvas shadows camera={{position:[4,3.1,6], fov:37}} dpr={[1,1.5]}>
      <color attach="background" args={['#080808']} />
      <ambientLight intensity={1.1}/>
      <spotLight position={[5,7,5]} intensity={65} angle={.4} penumbra={1} castShadow/>
      <pointLight position={[-4,1,-3]} color="#ff7a00" intensity={18}/>
      <Suspense fallback={null}>
        <Float speed={1.25} rotationIntensity={.08} floatIntensity={.22}><Vehicle/><Orbit/></Float>
        <Environment preset="city"/>
        <ContactShadows position={[0,-.55,0]} opacity={.48} scale={9} blur={2.7} far={4}/>
      </Suspense>
    </Canvas>
    <div className="scene-caption"><span className="pulse-dot"/> YOUR JOURNEY. YOUR WAY.</div>
  </div>;
}
