import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense } from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        min-h-screen
        flex flex-col justify-center items-center
        px-4 sm:px-6
        relative
        text-center
      "
    >
      {/* ⭐ 3D Background */}
      <div className="absolute inset-0 -z-10">
        <Canvas
          camera={{ position: [0, 1, 4], fov: 50 }}
          dpr={[1, 2]}                // 📱 Mobile performance
        >
          <ambientLight intensity={1} />
          <directionalLight position={[3, 3, 3]} intensity={2} />

          <Suspense fallback={null}>
            <Environment preset="city" />
          </Suspense>

          {/* Small rotate only */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
          />
        </Canvas>
      </div>

      {/* TEXT CONTENT */}

      <h2 className="
        text-brand-blue
        font-mono
        tracking-widest
        mb-4
        text-xs sm:text-sm md:text-base
      ">
        MERN STACK DEVELOPER
      </h2>

      <h1 className="
        font-black mb-6 uppercase
        text-4xl sm:text-6xl md:text-8xl
      ">
        Selvam T
      </h1>

      <p className="
        text-gray-400
        max-w-xl sm:max-w-2xl
        text-sm sm:text-lg
      ">
        Highly motivated MCA student and MERN Stack Developer skilled in
        building responsive full-stack applications.
      </p>

      <a
        href="#projects"
        className="
          mt-8 sm:mt-10
          px-6 sm:px-8
          py-3 sm:py-4
          bg-brand-blue
          rounded-full
          font-bold uppercase tracking-widest
          hover:scale-105 transition
          text-xs sm:text-sm
        "
      >
        Check My Projects
      </a>
    </section>
  );
}