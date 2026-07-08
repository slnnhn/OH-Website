"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    // Fullscreen quad in clip space — ignore camera projection.
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  varying vec2 vUv;

  float blob(vec2 uv, vec2 c, float r) {
    float d = length(uv - c);
    return smoothstep(r, 0.0, d);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = uv;
    p.x *= aspect;
    vec2 m = uMouse * 0.04;

    vec3 porcelain = vec3(0.980, 0.973, 0.957);
    vec3 sageSoft  = vec3(0.847, 0.898, 0.867);
    vec3 cloud     = vec3(0.953, 0.945, 0.925);
    vec3 sage      = vec3(0.369, 0.553, 0.486);

    // Slow breathing — long, calm cycles.
    float t = uTime * 0.05;
    vec3 col = porcelain;

    vec2 c1 = vec2(0.28 * aspect + sin(t) * 0.06, 0.68 + cos(t * 0.9) * 0.05) + m;
    vec2 c2 = vec2(0.78 * aspect + cos(t * 0.8) * 0.07, 0.28 + sin(t * 1.1) * 0.06) + m * 0.6;
    vec2 c3 = vec2(0.55 * aspect + sin(t * 0.5) * 0.05, 0.88 + cos(t * 0.6) * 0.04) + m * 1.5;

    float breath = 0.5 + 0.5 * sin(uTime * 0.12);

    col = mix(col, sageSoft, blob(p, c1, 0.55) * (0.55 + breath * 0.15));
    col = mix(col, cloud,    blob(p, c2, 0.62) * 0.55);
    col = mix(col, sage,     blob(p, c3, 0.40) * 0.07);

    // Gentle window light falling from the top.
    col = mix(col, porcelain, smoothstep(0.15, 1.0, uv.y) * 0.14);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function Field() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));
  const { size, viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(1, 1) },
    }),
    [],
  );

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value += delta;
    // Ease the parallax target for calm, non-jarring motion.
    mouse.current.lerp(state.pointer, 0.03);
    mat.uniforms.uMouse.value.copy(mouse.current);
    mat.uniforms.uResolution.value.set(
      size.width * viewport.dpr,
      size.height * viewport.dpr,
    );
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function AmbientScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      style={{ width: "100%", height: "100%" }}
      frameloop="always"
    >
      <Field />
    </Canvas>
  );
}
