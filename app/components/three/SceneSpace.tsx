"use client";

import { ContactShadows, OrbitControls, Sky, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import DracoModel from "./DracoModel";

export default function SceneSpace() {
  return (
    <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
      <Sky sunPosition={[100, 20, 100]} />
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      <color attach="background" args={["#ececec"]} />
      <fog attach="fog" args={["#ececec", 10, 20]} />

      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} castShadow />

      <DracoModel />

      <OrbitControls maxPolarAngle={Math.PI / 2.1} makeDefault />
      <ContactShadows
        position={[0, -0.01, 0]}
        opacity={0.5}
        scale={20}
        blur={2}
        far={4.5}
      />
    </Canvas>
  );
}
