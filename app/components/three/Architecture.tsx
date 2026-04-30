"use client";

import { BoxProps, useBox } from "@react-three/cannon";
import { ThreeElements } from "@react-three/fiber";
import { Mesh } from "three";

interface FloorProps extends Omit<ThreeElements["mesh"], "args"> {
  args?: [width: number, height: number];
  color?: string;
}

// 바닥
export function Floor({
  args = [100, 100],
  color = "#f0f0f0",
  ...props
}: FloorProps) {
  const [ref] = useBox<Mesh>(() => ({
    type: "Static",
    rotation: [-Math.PI / 2, 0, 0],
    args: [args[0], args[1], 0.1],
    ...(props as BoxProps),
  }));

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={args} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export interface WallProps extends Omit<ThreeElements["mesh"], "args"> {
  args?: [width: number, height: number, depth?: number];
  color?: string;
}

// 벽
export function Wall({
  args = [10, 5, 0.5],
  color = "#fff",
  ...props
}: WallProps) {
  const [ref] = useBox<Mesh>(() => ({
    type: "Static",
    args: [args[0], args[1], args[2] ?? 0.5],
    ...(props as BoxProps),
  }));

  return (
    <mesh ref={ref} castShadow receiveShadow>
      <boxGeometry args={[args[0], args[1], args[2] ?? 0.5]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export interface CeilingProps extends Omit<ThreeElements["mesh"], "args"> {
  args?: [width: number, depth: number];
  color?: string;
}

export function Ceiling({
  args = [50, 50],
  color = "#e0e0e0",
  ...props
}: CeilingProps) {
  const [ref] = useBox<Mesh>(() => ({
    type: "Static",
    rotation: [-Math.PI / 2, 0, 0],
    args: [args[0], args[1], 0.1],
    ...(props as BoxProps),
  }));

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={args} />
      <meshStandardMaterial color={color} side={2} />
    </mesh>
  );
}
