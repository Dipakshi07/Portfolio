import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";

function Particles() {
  const ref = useRef();

  const particlesCount = 6000;

  // Create particles only once (important for performance)
  const positions = useMemo(() => {
    const arr = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 20; // more depth
    }
    return arr;
  }, []);

  // Space-like slow movement
  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.0003;
    ref.current.rotation.x += 0.00015;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#ffffff"     // ⭐ white stars
        size={0.03}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

export default function ParticlesBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5] }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: -1,
      }}
    >
      {/* 🖤 Black space background */}
      <color attach="background" args={["#000000"]} />

      <Particles />
    </Canvas>
  );
}
