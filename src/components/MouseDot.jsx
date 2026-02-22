import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

function Orb() {
  const ref = useRef();
  const glowRef = useRef();
  const [mouse, setMouse] = useState([0, 0]);

  useEffect(() => {
    const move = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMouse([x, y]);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;

    // Smooth follow
    ref.current.position.x += (mouse[0] * 4 - ref.current.position.x) * 0.1;
    ref.current.position.y += (mouse[1] * 2.5 - ref.current.position.y) * 0.1;

    glowRef.current.position.copy(ref.current.position);

    // Floating animation
    ref.current.position.y += Math.sin(clock.elapsedTime * 2) * 0.002;

    // Pulsing glow
    const scale = 1 + Math.sin(clock.elapsedTime * 3) * 0.15;
    glowRef.current.scale.set(scale, scale, scale);
  });

  return (
    <>
      {/* Core orb */}
      <mesh ref={ref}>
        <sphereGeometry args={[0.09, 32, 32]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>

      {/* Glow aura */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Light */}
      <pointLight color="#22d3ee" intensity={1.5} distance={2} />
    </>
  );
}

export default function MouseDot() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5] }}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      <Orb />
    </Canvas>
  );
}