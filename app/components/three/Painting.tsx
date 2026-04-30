"use client";

import { useLoader } from "@react-three/fiber";
import { DoubleSide, TextureLoader } from "three";

export interface PaintingProps {
  imageUrl: string;
  position: [number, number, number];
  size?: [number, number];
  rotation?: [number, number, number];
  frameColor?: string;
}

export function Painting({
  imageUrl,
  position,
  size = [3, 2],
  rotation = [0, 0, 0],
  frameColor = "#2c2c2a",
}: PaintingProps) {
  const texture = useLoader(TextureLoader, imageUrl);

  const frameThickness = 0.1;
  const frameDepth = 0.05;

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -frameDepth / 2]} castShadow>
        <boxGeometry
          args={[
            size[0] + frameThickness * 2,
            size[1] + frameThickness * 2,
            frameDepth,
          ]}
        />
        <meshStandardMaterial color={frameColor} />
      </mesh>
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={size} />
        <meshStandardMaterial map={texture} side={DoubleSide} />
      </mesh>
    </group>
  );
}
