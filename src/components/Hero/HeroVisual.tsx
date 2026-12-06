import { Canvas, useFrame } from '@react-three/fiber';
import { Line, Points, PointMaterial } from '@react-three/drei';
import { useMemo, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

function fib(n: number, r: number): Float32Array {
  const a = new Float32Array(n * 3); const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) { const y = 1 - (i / (n - 1)) * 2; const rad = Math.sqrt(1 - y * y); const t = g * i; a[i * 3] = Math.cos(t) * rad * r; a[i * 3 + 1] = y * r; a[i * 3 + 2] = Math.sin(t) * rad * r; }
  return a;
}

function Scene({ lite }: { lite: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null); const ringB = useRef<THREE.Mesh>(null); const ringC = useRef<THREE.Mesh>(null);
  const dots = useMemo(() => fib(lite ? 260 : 620, 1.55), [lite]);
  const nodes = useMemo(() => fib(lite ? 14 : 26, 1.9), [lite]);
  const links = useMemo(() => {
    const pts: THREE.Vector3[] = []; const v = (i: number) => new THREE.Vector3(nodes[i * 3], nodes[i * 3 + 1], nodes[i * 3 + 2]);
    const n = nodes.length / 3;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (v(i).distanceTo(v(j)) < (lite ? 1.9 : 1.55)) pts.push(v(i), v(j));
    return pts;
  }, [nodes, lite]);

  useFrame((s, dt) => {
    const g = group.current; if (!g) return;
    g.rotation.y += dt * 0.18;
    g.rotation.x += (s.pointer.y * 0.5 - g.rotation.x) * 0.05;
    g.rotation.z += (-s.pointer.x * 0.25 - g.rotation.z) * 0.05;
    if (ringA.current) ringA.current.rotation.z += dt * 0.5;
    if (ringB.current) ringB.current.rotation.x += dt * 0.35;
    if (ringC.current) ringC.current.rotation.y -= dt * 0.28;
  });

  return (
    <group ref={group}>
      <mesh><icosahedronGeometry args={[1.5, lite ? 2 : 3]} /><meshBasicMaterial color="#ff003c" wireframe transparent opacity={0.16} /></mesh>
      <mesh><sphereGeometry args={[1.42, 32, 32]} /><meshBasicMaterial color="#050505" transparent opacity={0.65} /></mesh>
      <Points positions={dots} stride={3}><PointMaterial color="#ff2a5a" size={0.03} sizeAttenuation transparent opacity={0.9} depthWrite={false} /></Points>
      <Points positions={nodes} stride={3}><PointMaterial color="#00d9ff" size={0.09} sizeAttenuation transparent depthWrite={false} /></Points>
      {links.length > 0 && <Line points={links} segments color="#ff003c" lineWidth={1} transparent opacity={0.45} />}
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}><torusGeometry args={[2.25, 0.008, 8, 140]} /><meshBasicMaterial color="#ff003c" /></mesh>
      <mesh ref={ringB} rotation={[0.4, 0.3, 0]}><torusGeometry args={[2.55, 0.006, 8, 140]} /><meshBasicMaterial color="#00d9ff" transparent opacity={0.7} /></mesh>
      <mesh ref={ringC} rotation={[1.2, 0, 0.5]}><torusGeometry args={[2.0, 0.01, 8, 120]} /><meshBasicMaterial color="#dc143c" transparent opacity={0.8} /></mesh>
    </group>
  );
}

export default function HeroVisual({ paused, lite }: { paused: boolean; lite: boolean }) {
  const [visible, setVisible] = useState(true);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    const vis = () => setVisible(!document.hidden && true);
    document.addEventListener('visibilitychange', vis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);
  return (
    <div ref={host} className="hero-canvas">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, lite ? 1.25 : 1.75]} frameloop={paused ? 'demand' : visible ? 'always' : 'never'} gl={{ antialias: !lite, alpha: true, powerPreference: 'high-performance' }}>
        <Scene lite={lite} />
      </Canvas>
    </div>
  );
}
