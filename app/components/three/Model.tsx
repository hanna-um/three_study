"use client";

import { useGLTF } from "@react-three/drei";
import { useRef } from "react";
import { Group } from "three";

export default function Model() {
  const { scene } = useGLTF("/models/duck.glb");
  const groupRef = useRef<Group>(null!);

  return (
    <primitive ref={groupRef} object={scene} scale={2} position={[0, -1, 0]} />
  );
}
