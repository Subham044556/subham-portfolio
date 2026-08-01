"use client";

export default function Lights() {
  return (
    <>
      {/* Ambient light */}
      <ambientLight intensity={0.35} />

      {/* Main key light */}
      <directionalLight position={[5, 6, 5]} intensity={3} color="#ffffff" />

      {/* Cool blue rim light */}
      <directionalLight
        position={[-6, 2, -4]}
        intensity={1.5}
        color="#60a5fa"
      />

      {/* Purple accent */}
      <pointLight position={[4, 2, 2]} color="#8b5cf6" intensity={18} />

      <pointLight position={[-4, -1, 3]} color="#2563eb" intensity={12} />

      <ambientLight intensity={0.15} />

      {/* Slight back light */}
      <spotLight
        position={[0, 8, -6]}
        angle={0.4}
        penumbra={1}
        intensity={1.5}
        color="#93c5fd"
      />
    </>
  );
}
