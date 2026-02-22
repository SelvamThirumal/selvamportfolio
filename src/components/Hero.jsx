import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import { Suspense } from "react";

 

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center px-6 relative"
    >
      {/* ⭐ 3D Robot Background */}
      <div className="absolute inset-0 -z-10">
        <Canvas camera={{ position: [0, 1, 4], fov: 50 }}>
          <ambientLight intensity={1} />
          <directionalLight position={[3, 3, 3]} intensity={2} />

          <Suspense fallback={null}>
            
            <Environment preset="city" />
          </Suspense>

          {/* Allow small rotate */}
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>

      {/* TEXT CONTENT */}
      <h2 className="text-brand-blue font-mono tracking-widest mb-4">
        MERN STACK DEVELOPER
      </h2>

      <h1 className="text-6xl md:text-8xl font-black mb-6 uppercase">
        Selvam T
      </h1>

      <p className="text-gray-400 max-w-2xl text-center text-lg">
        Highly motivated MCA student and MERN Stack Developer skilled in building responsive full-stack applications.
      </p>

      <a
        href="#projects"
        className="mt-10 px-8 py-4 bg-brand-blue rounded-full font-bold uppercase tracking-widest hover:scale-105 transition"
      >
        Check My Projects
      </a>
    </section>
  );
}