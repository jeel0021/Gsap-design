"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type GridDistortionProps = {
  grid?: number;
  mouse?: number;
  strength?: number;
  relaxation?: number;
  imageSrc?: string;
  className?: string;
};

const fallbackImage =
  "data:image/svg+xml,%3Csvg width='1600' height='1000' viewBox='0 0 1600 1000' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%2315130f'/%3E%3Cstop offset='.45' stop-color='%23285f58'/%3E%3Cstop offset='1' stop-color='%23c9472c'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='1000' fill='url(%23g)'/%3E%3Ccircle cx='1180' cy='280' r='260' fill='%23d69a2d' opacity='.55'/%3E%3Ccircle cx='420' cy='720' r='310' fill='%23f4efe6' opacity='.22'/%3E%3Cg fill='none' stroke='%23f4efe6' stroke-opacity='.32' stroke-width='3'%3E%3Cpath d='M0 700 C260 580 360 820 690 670 S1210 520 1600 620'/%3E%3Cpath d='M0 240 C330 340 470 80 820 210 S1270 420 1600 260'/%3E%3C/g%3E%3C/svg%3E";

function DistortionPlane({
  grid,
  mouseSize,
  strength,
  relaxation,
  imageSrc,
}: {
  grid: number;
  mouseSize: number;
  strength: number;
  relaxation: number;
  imageSrc: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport, size } = useThree();
  
  const mouseState = useRef({
    x: 0.5,
    y: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    velocityX: 0,
    velocityY: 0,
    prevX: 0.5,
    prevY: 0.5,
  });

  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return loader.load(imageSrc);
  }, [imageSrc]);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uVelocity: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uGrid: { value: grid },
      uMouseSize: { value: mouseSize },
      uStrength: { value: strength },
      uImageAspect: { value: 1.6 },
      uTime: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = 1 - e.clientY / window.innerHeight;
      mouseState.current.velocityX = x - mouseState.current.prevX;
      mouseState.current.velocityY = y - mouseState.current.prevY;
      mouseState.current.targetX = x;
      mouseState.current.targetY = y;
      mouseState.current.prevX = x;
      mouseState.current.prevY = y;
    };
    
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      
      mouseState.current.x += (mouseState.current.targetX - mouseState.current.x) * (1 - relaxation);
      mouseState.current.y += (mouseState.current.targetY - mouseState.current.y) * (1 - relaxation);
      mouseState.current.velocityX *= relaxation;
      mouseState.current.velocityY *= relaxation;

      material.uniforms.uTime.value = state.clock.getElapsedTime();
      material.uniforms.uMouse.value.set(mouseState.current.x, mouseState.current.y);
      material.uniforms.uVelocity.value.set(mouseState.current.velocityX, mouseState.current.velocityY);
      material.uniforms.uResolution.value.set(size.width, size.height);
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
          uniform sampler2D uTexture;
          uniform vec2 uMouse;
          uniform vec2 uVelocity;
          uniform vec2 uResolution;
          uniform float uGrid;
          uniform float uMouseSize;
          uniform float uStrength;
          uniform float uImageAspect;
          uniform float uTime;
          varying vec2 vUv;

          vec2 coverUv(vec2 uv, vec2 resolution, float imageAspect) {
            float screenAspect = resolution.x / resolution.y;
            vec2 scale = vec2(1.0);
            if (screenAspect > imageAspect) {
              scale.y = imageAspect / screenAspect;
            } else {
              scale.x = screenAspect / imageAspect;
            }
            return (uv - 0.5) * scale + 0.5;
          }

          float random(vec2 st) {
            return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
          }

          void main() {
            vec2 uv = vUv;
            vec2 cell = floor(uv * uGrid) / uGrid;
            vec2 cellCenter = cell + 0.5 / uGrid;
            float dist = distance(cellCenter, uMouse);
            float influence = smoothstep(uMouseSize, 0.0, dist);
            float jitter = random(cell + floor(uTime * 8.0) * 0.01) - 0.5;
            vec2 direction = normalize(cellCenter - uMouse + vec2(0.0001));
            vec2 offset = (direction * 0.35 + uVelocity * 5.0) * influence * uStrength;
            offset += jitter * influence * uStrength * 0.08;

            vec2 sampleUv = coverUv(uv - offset, uResolution, uImageAspect);
            vec4 color = texture2D(uTexture, sampleUv);
            float gridLine = step(0.985, max(fract(uv.x * uGrid), fract(uv.y * uGrid)));
            color.rgb += gridLine * influence * 0.18;
            gl_FragColor = color;
          }
        `}
      />
    </mesh>
  );
}

export default function GridDistortion({
  grid = 15,
  mouse = 0.1,
  strength = 0.15,
  relaxation = 0.9,
  imageSrc = fallbackImage,
  className = "",
}: GridDistortionProps) {
  return (
    <div className={`absolute inset-0 h-full w-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <DistortionPlane
          grid={grid}
          mouseSize={mouse}
          strength={strength}
          relaxation={relaxation}
          imageSrc={imageSrc}
        />
      </Canvas>
    </div>
  );
}
