import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

/* ⭐ STAR FIELD */
function StarField(props) {
  const ref = useRef();

  // 📱 Mobile performance: slightly fewer stars
  const count =
    typeof window !== "undefined" && window.innerWidth < 768
      ? 3000
      : 5000;

  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(count * 3), { radius: 1.2 })
  );

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.005}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

/* 🌌 MAIN SCENE */
export default function Scene() {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full bg-[#020617]">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 2]}                 // 📱 Mobile GPU safe
        performance={{ min: 0.5 }}   // Auto reduce load if slow
      >
        <Suspense fallback={null}>
          <StarField />
        </Suspense>

        <Preload all />
      </Canvas>
    </div>
  );
}