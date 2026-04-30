"use client";

import { Physics } from "@react-three/cannon";
import { Environment, KeyboardControls, Sky } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Player from "./Player";
import { Ceiling, Floor, Wall, WallProps } from "./Architecture";
import { Painting, PaintingProps } from "./Painting";

const keyboardMap = [
  { name: "forward", keys: ["ArrowUp", "w", "W"] },
  { name: "backward", keys: ["ArrowDown", "s", "S"] },
  { name: "left", keys: ["ArrowLeft", "a", "A"] },
  { name: "right", keys: ["ArrowRight", "d", "D"] },
];

export default function Scene() {
  const WALL_HEIGHT = 7;
  const WALL_Y = WALL_HEIGHT / 2;

  const wallData: WallProps[] = [
    // 외벽 (뒤, 앞, 왼쪽, 오른쪽)
    { position: [0, WALL_Y, -25], args: [50, WALL_HEIGHT, 0.5] },
    { position: [0, WALL_Y, 25], args: [50, WALL_HEIGHT, 0.5] },
    { position: [-25, WALL_Y, 0], args: [0.5, WALL_HEIGHT, 50] },
    { position: [25, WALL_Y, 0], args: [0.5, WALL_HEIGHT, 50] },

    // 내부 칸막이 (미로처럼 만들거나 전시 공간 분리)
    // { position: [-10, WALL_Y, -5], args: [15, WALL_HEIGHT, 0.5] },
    // { position: [10, WALL_Y, 10], args: [0.5, WALL_HEIGHT, 20] },
  ];

  const paintingData: PaintingProps[] = [
    {
      imageUrl: "/paintings/painting1.avif",
      position: [0, 3, -24.7],
      size: [3, 2],
    },
    {
      imageUrl: "/paintings/painting2.jpg",
      position: [-8, 3, -24.7],
      size: [3, 2],
      // rotation: [0, Math.PI, 0],
    },
    {
      imageUrl: "/paintings/painting3.jpg",
      position: [8, 3, -24.7],
      size: [3, 2],
      // rotation: [0, Math.PI / 2, 0],
    },
  ];

  return (
    <KeyboardControls map={keyboardMap}>
      <Canvas shadows camera={{ position: [0, 2, 10], fov: 70 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={1.2} />
          <directionalLight
            position={[10, 15, 10]}
            intensity={1.5}
            color="#fff5e6"
            castShadow
          />
          <directionalLight
            position={[-10, 10, -10]}
            intensity={0.8}
            color="#e6f0ff"
          />

          <pointLight
            position={[-8, 7, -10]}
            intensity={30}
            color="#fff8f0"
            distance={20}
          />
          <pointLight
            position={[8, 7, -10]}
            intensity={30}
            color="#fff8f0"
            distance={20}
          />
          <pointLight
            position={[-8, 7, 10]}
            intensity={30}
            color="#fff8f0"
            distance={20}
          />
          <pointLight
            position={[8, 7, 10]}
            intensity={30}
            color="#fff8f0"
            distance={20}
          />

          <Environment preset="apartment" />
          <Sky sunPosition={[100, 20, 100]} />

          <Physics>
            <Player />
            <Ceiling
              args={[50, 50]}
              position={[0, WALL_HEIGHT, 0]}
              color="#ffffa7"
            />
            {wallData.map((wall, i) => (
              <Wall key={i} {...wall} color="#FFF8F0" />
            ))}
            {/* paintings */}
            {paintingData.map((paintings, i) => (
              <Painting key={i} {...paintings} />
            ))}
            <Floor args={[100, 100]} position={[0, 0, 0]} color="#F5E6D3" />
          </Physics>
        </Suspense>
      </Canvas>
    </KeyboardControls>
  );
}
