"use client";

import { useMouseLook } from "@/hooks/useMouseLook";
import { usePlayerMovement } from "@/hooks/usePlayerMovement";
import { useSphere } from "@react-three/cannon";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

const PLAYER_HEIGHT = 1.5;

export default function Player() {
  const { camera } = useThree();
  const { yaw, pitch } = useMouseLook();

  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: "Dynamic",
    position: [0, 1, 5],
    args: [0.5],
    fixedRotation: true,
  }));

  const velocity = useRef([0, 0, 0]);
  const position = useRef([0, 1, 5]);

  useEffect(() => {
    const unsubVel = api.velocity.subscribe((v) => (velocity.current = v));
    const unsubPos = api.position.subscribe((p) => (position.current = p));
    return () => {
      unsubVel();
      unsubPos();
    };
  }, [api]);

  const { update: updateMovement } = usePlayerMovement(api, velocity, yaw);

  useFrame(() => {
    camera.rotation.set(pitch.current, yaw.current, 0, "YXZ");
    updateMovement();
    camera.position.set(
      position.current[0],
      position.current[1] + PLAYER_HEIGHT,
      position.current[2],
    );
  });

  return (
    <mesh ref={ref} visible={false}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshBasicMaterial color="red" />
    </mesh>
  );
}
