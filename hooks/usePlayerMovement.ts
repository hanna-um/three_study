"use client";

import { PublicApi } from "@react-three/cannon";
import { useKeyboardControls } from "@react-three/drei";
import { MutableRefObject } from "react";
import { Vector3 } from "three";

const SPEED = 15;

export function usePlayerMovement(
  api: PublicApi,
  velocity: MutableRefObject<number[]>,
  yaw: MutableRefObject<number>,
) {
  const [, getKeys] = useKeyboardControls();

  const update = () => {
    const { forward, backward, left, right } = getKeys();

    const direction = new Vector3(
      (right ? 1 : 0) - (left ? 1 : 0),
      0,
      (backward ? 1 : 0) - (forward ? 1 : 0),
    )
      .normalize()
      .multiplyScalar(SPEED)
      .applyAxisAngle(new Vector3(0, 1, 0), yaw.current);

    api.velocity.set(direction.x, velocity.current[1], direction.z);
  };

  return { update };
}
