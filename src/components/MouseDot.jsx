import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

function Orb() {
  const ref = useRef();
  const glowRef = useRef();
  const [pos, setPos] = useState([0, 0]);

  useEffect(() => {
    // 🖱️ Desktop mouse
    const move = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setPos([x, y]);
    };

    // 📱 Mobile touch
    const touchMove = (e) => {
      const t = e.touches[0];
      const x = (t.clientX / window.innerWidth) * 2 - 1;
      const y = -(t.clientY / window.innerHeight) * 2 + 1;
      setPos([x, y]);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", touchMove);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchmove", touchMove);
    };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;

    // 👉 Mobile screen smaller → reduce movement
    const isMobile = window.innerWidth < 768;
    const xFactor = isMobile ? 2.2 : 4;
    const yFactor = isMobile ? 1.5 : 2.5;

    // Smooth follow
    ref.current.position.x += (pos[0] * xFactor - ref.current.position.x) * 0.12;
    ref.current.position.y += (pos[1] * yFactor - ref.current.position.y) * 0.12;

    glowRef.current.position.copy(ref.current.position);

    // Floating animation
    ref.current.position.y += Math.sin(clock.elapsedTime * 2) * 0.002;

    // Pulsing glow
    const scale = 1 + Math.sin(clock.elapsedTime * 3) * 0.15;
    glowRef.current.scale.set(scale, scale, scale);
  });

  const isMobile = window.innerWidth < 768;

  return (
    <>
      {/* Core orb */}
      <mesh ref={ref}>
        <sphereGeometry args={[isMobile ? 0.07 : 0.09, 32, 32]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>

      {/* Glow aura */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[isMobile ? 0.14 : 0.18, 32, 32]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Light */}
      <pointLight color="#22d3ee" intensity={isMobile ? 1 : 1.5} distance={2} />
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
      dpr={[1, 2]} // 📱 performance friendly
    >
      <Orb />
    </Canvas>
  );
}