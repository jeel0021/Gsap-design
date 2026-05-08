"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function ShaderPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(viewport.width, viewport.height) },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.getElapsedTime();
      material.uniforms.uResolution.value.set(viewport.width, viewport.height);
    }
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        transparent
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          precision highp float;
          uniform float uTime;
          uniform vec2 uResolution;
          varying vec2 vUv;

          float line(vec2 p, float offset, float width) {
            return smoothstep(width, 0.0, abs(p.y + sin(p.x * 2.2 + uTime * 0.45) * 0.05 - offset));
          }

          void main() {
            vec2 ratio = vec2(uResolution.x / uResolution.y, 1.0);
            vec2 p = (vUv - 0.5) * ratio;
            float sweep = line(p, -0.28, 0.018) + line(p, 0.05, 0.014) + line(p, 0.34, 0.012);
            float vignette = smoothstep(0.9, 0.1, length(p));
            vec3 rust = vec3(0.79, 0.28, 0.17);
            vec3 teal = vec3(0.16, 0.37, 0.34);
            vec3 gold = vec3(0.84, 0.60, 0.18);
            vec3 color = mix(teal, rust, vUv.x);
            color = mix(color, gold, sweep * 0.45);
            gl_FragColor = vec4(color, (0.04 + sweep * 0.09) * vignette);
          }
        `}
      />
    </mesh>
  );
}

export function GlobalStageShader() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ShaderPlane />
      </Canvas>
    </div>
  );
}
