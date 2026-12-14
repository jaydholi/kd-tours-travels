import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// The SUV is sculpted in code (no licensed model asset exists in the project).
// Front faces +X, ground is y = 0.
const WHEEL_X = [-1.38, 1.36];
const WHEEL_Y = 0.46;
const HALF_W = 0.86;

function extrude(shape: THREE.Shape, depth: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 6, curveSegments: 40,
  });
  g.translate(0, 0, -(depth - bevel * 2) / 2);
  g.computeVertexNormals();
  return g;
}

function lowerBody() {
  const s = new THREE.Shape();
  s.moveTo(-2.14, 0.46);
  s.lineTo(-1.91, 0.42);
  s.absarc(WHEEL_X[0], WHEEL_Y, 0.53, Math.PI, 0, true);
  s.lineTo(0.83, 0.42);
  s.absarc(WHEEL_X[1], WHEEL_Y, 0.53, Math.PI, 0, true);
  s.lineTo(2.08, 0.46);
  s.quadraticCurveTo(2.22, 0.52, 2.21, 0.72);
  s.lineTo(2.17, 0.98);
  s.quadraticCurveTo(2.13, 1.1, 1.9, 1.13);
  s.lineTo(0.95, 1.23);
  s.lineTo(-2.08, 1.26);
  s.quadraticCurveTo(-2.2, 1.24, -2.21, 1.08);
  s.lineTo(-2.2, 0.6);
  s.quadraticCurveTo(-2.19, 0.48, -2.14, 0.46);
  return extrude(s, HALF_W * 2, 0.1);
}

function polygon(points: [number, number][]) {
  const s = new THREE.Shape();
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}

function Wheel({ x, side }: { x: number; side: 1 | -1 }) {
  return (
    <group position={[x, WHEEL_Y, side * (HALF_W - 0.1)]} scale={[1, 1, side]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.28, 48]} />
        <meshStandardMaterial color="#0b0b0c" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0, 0.09]}>
        <torusGeometry args={[0.36, 0.055, 20, 56]} />
        <meshStandardMaterial color="#101011" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0, 0.146]}>
        <circleGeometry args={[0.29, 48]} />
        <meshStandardMaterial color="#17181a" metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.16]}>
        <torusGeometry args={[0.27, 0.022, 12, 56]} />
        <meshStandardMaterial color="#e6e8ea" metalness={1} roughness={0.18} />
      </mesh>
      {Array.from({ length: 6 }, (_, i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
          <mesh position={[0, 0.14, 0.165]}>
            <boxGeometry args={[0.055, 0.25, 0.03]} />
            <meshStandardMaterial color="#cfd2d5" metalness={1} roughness={0.22} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0, 0.175]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.04, 24]} />
        <meshStandardMaterial color="#f47721" metalness={0.5} roughness={0.35} />
      </mesh>
    </group>
  );
}

function Vehicle() {
  const geo = useMemo(
    () => ({
      body: lowerBody(),
      cabin: extrude(polygon([[-2.1, 1.2], [1.04, 1.18], [0.42, 1.87], [-1.92, 1.91]]), 1.6, 0.08),
      front: extrude(polygon([[0.04, 1.29], [0.88, 1.28], [0.4, 1.8], [0.04, 1.81]]), 1.63, 0.012),
      rear: extrude(polygon([[-1.04, 1.29], [-0.08, 1.29], [-0.08, 1.81], [-1.04, 1.83]]), 1.63, 0.012),
      quarter: extrude(polygon([[-1.9, 1.33], [-1.16, 1.29], [-1.16, 1.83], [-1.81, 1.82]]), 1.63, 0.012),
    }),
    [],
  );
  useEffect(() => () => Object.values(geo).forEach((g) => g.dispose()), [geo]);

  const paint = <meshPhysicalMaterial color="#e4e7eb" metalness={0.7} roughness={0.24} clearcoat={1} clearcoatRoughness={0.08} />;
  const gloss = <meshPhysicalMaterial color="#05070a" metalness={0.6} roughness={0.06} clearcoat={1} />;
  const trim = <meshStandardMaterial color="#0d0e0f" roughness={0.55} metalness={0.3} />;

  return (
    <group>
      <mesh geometry={geo.body} castShadow>{paint}</mesh>
      <mesh geometry={geo.cabin} castShadow>{paint}</mesh>
      {[geo.front, geo.rear, geo.quarter].map((g, i) => (
        <mesh key={i} geometry={g}>{gloss}</mesh>
      ))}
      {/* Windscreen and tailgate glass, laid on the raked faces */}
      <mesh position={[0.776, 1.55, 0]} rotation={[0, 0, 0.73]}>
        <boxGeometry args={[0.02, 0.76, 1.4]} />{gloss}
      </mesh>
      <mesh position={[-2.07, 1.6, 0]} rotation={[0, 0, -0.25]}>
        <boxGeometry args={[0.02, 0.46, 1.36]} />{gloss}
      </mesh>
      {/* Floating black roof and rails */}
      <RoundedBox args={[2.4, 0.09, 1.5]} radius={0.04} position={[-0.75, 1.93, 0]}>{gloss}</RoundedBox>
      {[-0.62, 0.62].map((z) => (
        <RoundedBox key={z} args={[1.9, 0.05, 0.06]} radius={0.02} position={[-0.8, 2.02, z]} castShadow>
          <meshStandardMaterial color="#d9d9d9" metalness={1} roughness={0.25} />
        </RoundedBox>
      ))}
      {/* Underbody, sill cladding and arches */}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[3.9, 0.28, 1.3]} />{trim}
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <RoundedBox args={[1.68, 0.17, 0.08]} radius={0.035} position={[-0.01, 0.48, side * HALF_W]}>{trim}</RoundedBox>
          {WHEEL_X.map((x) => (
            <mesh key={x} position={[x, WHEEL_Y, side * (HALF_W - 0.005)]}>
              <torusGeometry args={[0.53, 0.05, 12, 48, Math.PI]} />{trim}
            </mesh>
          ))}
          {/* Shoulder crease, door gaps, handles */}
          <mesh position={[-0.05, 1.04, side * (HALF_W + 0.003)]}>
            <boxGeometry args={[3.5, 0.012, 0.006]} />
            <meshStandardMaterial color="#f47721" emissive="#f47721" emissiveIntensity={0.5} />
          </mesh>
          {[-1.1, -0.06, 0.93].map((x) => (
            <mesh key={x} position={[x, 0.9, side * (HALF_W + 0.002)]}>
              <boxGeometry args={[0.01, 0.62, 0.004]} />{trim}
            </mesh>
          ))}
          {[-0.82, 0.22].map((x) => (
            <RoundedBox key={x} args={[0.22, 0.045, 0.035]} radius={0.015} position={[x, 1.13, side * (HALF_W + 0.012)]}>{trim}</RoundedBox>
          ))}
          <RoundedBox args={[0.18, 0.17, 0.3]} radius={0.06} position={[0.8, 1.34, side * 0.98]} castShadow>{paint}</RoundedBox>
        </group>
      ))}
      {/* Nose: grille, intake, lamps */}
      <RoundedBox args={[0.08, 0.34, 0.92]} radius={0.035} position={[2.28, 0.86, 0]}>{gloss}</RoundedBox>
      {[0.76, 0.85, 0.94].map((y) => (
        <mesh key={y} position={[2.325, y, 0]}>
          <boxGeometry args={[0.012, 0.018, 0.82]} />
          <meshStandardMaterial color="#e0e3e6" metalness={1} roughness={0.2} />
        </mesh>
      ))}
      <RoundedBox args={[0.1, 0.19, 1.3]} radius={0.04} position={[2.24, 0.57, 0]}>{trim}</RoundedBox>
      {[-0.63, 0.63].map((z) => (
        <group key={z}>
          <RoundedBox args={[0.08, 0.1, 0.34]} radius={0.03} position={[2.27, 0.98, z]}>
            <meshBasicMaterial color="#fff8ea" toneMapped={false} />
          </RoundedBox>
          <mesh position={[-2.29, 1.08, z]}>
            <boxGeometry args={[0.03, 0.24, 0.2]} />
            <meshBasicMaterial color="#d92b14" toneMapped={false} />
          </mesh>
        </group>
      ))}
      {WHEEL_X.map((x) => [
        <Wheel key={`${x}l`} x={x} side={1} />,
        <Wheel key={`${x}r`} x={x} side={-1} />,
      ])}
    </group>
  );
}

const YAW = -0.66; // three-quarter front view

function Rig({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  const { camera, size } = useThree();

  // Pull the camera back on narrow canvases so the whole vehicle stays in frame.
  useEffect(() => {
    const aspect = size.width / size.height;
    const dist = Math.max(7.6, 10.8 / aspect);
    camera.position.set(0, 0.24 * dist, dist);
    camera.lookAt(0, 0.85, 0);
  }, [camera, size]);

  useFrame(({ clock }) => {
    if (!ref.current || !animate) return;
    start.current ??= clock.elapsedTime;
    const t = clock.elapsedTime - start.current;
    const k = 1 - Math.pow(1 - Math.min(t / 1.6, 1), 3);
    ref.current.position.x = (1 - k) * 1.4;
    ref.current.rotation.y = YAW - (1 - k) * 0.55 + Math.sin(t * 0.32) * 0.14 * k;
  });

  return (
    <group ref={ref} rotation={[0, YAW, 0]}>
      <Vehicle />
    </group>
  );
}

export default function Scene3D({ animate, onLost }: { animate: boolean; onLost: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!host.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(host.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} className="scene3d" role="img" aria-label="Three-dimensional silver SUV, three-quarter front view">
      <Canvas
        shadows
        dpr={[1, 1.6]}
        frameloop={!visible ? 'never' : animate ? 'always' : 'demand'}
        camera={{ position: [0, 2, 8.2], fov: 30 }}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 6, 5]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-4, 2.2, -2.5]} color="#f47721" intensity={45} />
        <pointLight position={[3.5, 0.6, -2]} color="#f47721" intensity={18} />
        {/* Studio softboxes rendered locally, so no HDR download is needed */}
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2.6} position={[0, 5, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[9, 3, 1]} />
          <Lightformer intensity={2.2} position={[0, 2.2, 6]} scale={[10, 3, 1]} />
          <Lightformer intensity={1.8} position={[6, 2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[5, 2, 1]} />
          <Lightformer intensity={2.2} color="#f47721" position={[-6, 1.5, -1]} rotation={[0, Math.PI / 2, 0]} scale={[6, 1.5, 1]} />
        </Environment>
        <Rig animate={animate} />
        <ContactShadows position={[0, 0.005, 0]} opacity={0.45} scale={9} blur={2.2} far={2.4} color="#000000" />
      </Canvas>
    </div>
  );
}
