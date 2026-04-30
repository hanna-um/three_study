"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Mesh, MathUtils } from "three";

interface BoxProps {
  color: string;
}

export default function Box({ color }: BoxProps) {
  const meshRef = useRef<Mesh>(null!);
  //   const [hovered, setHovered] = useState(false);
  //   const [active, setActive] = useState(false);

  useFrame((state, delta) => {
    // 기본 회전
    // meshRef.current.rotation.x += delta;
    meshRef.current.rotation.y += delta; // * 0.5;

    // 클릭 상태에 y축 위치 변경
    // const targetY = active ? 1 : 0;
    // meshRef.current.position.y = MathUtils.lerp(
    //   meshRef.current.position.y,
    //   targetY,
    //   0.1,
    // );
  });

  return (
    <mesh
      ref={meshRef}
      //   onClick={() => setActive(!active)}
      //   onPointerOver={() => setHovered(true)}
      //   onPointerOut={() => setHovered(false)}
      //   scale={hovered ? 1.5 : 1}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={color}
        // color={active ? "hotpink" : hovered ? "aquamarine" : "orange"}
      />
    </mesh>
  );
}
