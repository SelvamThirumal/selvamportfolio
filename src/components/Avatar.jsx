import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense, useRef } from "react";

/* 🔥 MODEL */
function AvatarModel({ small }) {
  const { scene } = useGLTF("/avatar.glb");
  const ref = useRef();

  // smooth rotation
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.003;
    }
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={small ? 1.2 : 2}
      position={[0, -1.5, 0]}
    />
  );
}

/* 🔥 CANVAS WRAPPER */
export default function CanvasAvatar({ small }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 45 }}
      dpr={[1, 2]}
      style={{ background: "transparent" }}
    >
      {/* LIGHTING */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 3, 3]} intensity={1.5} />

      <Suspense fallback={null}>
        <AvatarModel small={small} />
      </Suspense>

      {/* CONTROLS (only big avatar) */}
      {!small && <OrbitControls enableZoom={false} />}
    </Canvas>
  );
}