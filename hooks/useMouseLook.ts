"use client";

import { useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

const SENSITIVITY = 0.003;
const MAX_PITCH = Math.PI / 2 - 0.1;

export function useMouseLook() {
  const { gl } = useThree();
  const yaw = useRef(0);
  const pitch = useRef(0);
  const isDragging = useRef(false);
  const prevMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = gl.domElement;

    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      prevMouse.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      yaw.current -= (e.clientX - prevMouse.current.x) * SENSITIVITY;
      pitch.current = Math.max(
        -MAX_PITCH,
        Math.min(
          MAX_PITCH,
          pitch.current - (e.clientY - prevMouse.current.y) * SENSITIVITY,
        ),
      );
      prevMouse.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging.current = false;
    };

    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [gl.domElement]);

  return { yaw, pitch };
}
