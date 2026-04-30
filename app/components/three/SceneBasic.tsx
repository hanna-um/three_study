"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Suspense, useState } from "react";
import Model from "./Model";

export default function SceneBasic() {
  const [boxColor, setBoxColor] = useState<string>("red");

  return (
    <div className="w-full h-full relative">
      <div className="absolute top-5 left-5 z-10 flex gap-2.5">
        <button onClick={() => setBoxColor("red")} style={buttonStyle}>
          red
        </button>
        <button onClick={() => setBoxColor("blue")} style={buttonStyle}>
          blue
        </button>
        <button onClick={() => setBoxColor("yellow")} style={buttonStyle}>
          yellow
        </button>
      </div>
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }} shadows>
        <ambientLight intensity={0.5} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          castShadow
        />
        <pointLight position={[-10, -10, -10]} />
        {/* <Box color={boxColor} /> */}
        <Suspense fallback={null}>
          <Model />
        </Suspense>
        <OrbitControls />
        <Environment preset="forest" />
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.6}
          scale={10}
          blur={2}
          far={10}
          resolution={256}
          color="#000"
        />
      </Canvas>
    </div>
  );
}
const buttonStyle = {
  padding: "10px 20px",
  cursor: "pointer",
  background: "white",
  border: "none",
  borderRadius: "5px",
  fontWeight: "bold",
};
