"use client";

import { useCallback, useEffect, useRef } from "react";
import * as THREE from "three";

export interface HolographicTerrainProps {
  lineColor?: string;
  bgColor?: string;
  waveAmplitude?: number;
  waveFrequency?: number;
  waveSpeed?: number;
  bumpRadius?: number;
  bumpStrength?: number;
  planeWidth?: number;
  planeDepth?: number;
  cameraHeight?: number;
  gridSegments?: number;
  fog?: boolean;
  opacity?: number;
  className?: string;
}

export function HolographicTerrain({
  lineColor = "#00ffff",
  bgColor = "#020a0a",
  waveAmplitude = 0.8,
  waveFrequency = 1.5,
  waveSpeed = 1,
  bumpRadius = 3.5,
  bumpStrength = 2.5,
  planeWidth = 24,
  planeDepth = 24,
  cameraHeight = 10,
  gridSegments = 60,
  fog = true,
  opacity = 100,
  className,
}: HolographicTerrainProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef({
    lineColor,
    bgColor,
    waveAmplitude,
    waveFrequency,
    waveSpeed,
    bumpRadius,
    bumpStrength,
    opacity,
  });
  const mouseRef = useRef({ nx: -2, ny: -2 });

  useEffect(() => {
    liveRef.current = {
      lineColor,
      bgColor,
      waveAmplitude,
      waveFrequency,
      waveSpeed,
      bumpRadius,
      bumpStrength,
      opacity,
    };
  }, [
    lineColor,
    bgColor,
    waveAmplitude,
    waveFrequency,
    waveSpeed,
    bumpRadius,
    bumpStrength,
    opacity,
  ]);

  const onMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      nx: (event.clientX - rect.left) / rect.width,
      ny: (event.clientY - rect.top) / rect.height,
    };
  }, []);

  const onMouseLeave = useCallback(() => {
    mouseRef.current = { nx: -2, ny: -2 };
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    const width = mount.clientWidth || 800;
    const height = mount.clientHeight || 600;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.pointerEvents = "none";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const cachedBgColor = new THREE.Color(liveRef.current.bgColor);
    renderer.setClearColor(cachedBgColor, 1);

    if (fog) {
      scene.fog = new THREE.FogExp2(cachedBgColor.clone(), 0.045);
    }

    const cameraZ = cameraHeight * 1.4;
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, cameraHeight, cameraZ);
    camera.lookAt(0, 0, 0);

    const segments = Math.max(8, Math.min(gridSegments, 200));
    const geometry = new THREE.PlaneGeometry(
      planeWidth,
      planeDepth,
      segments,
      segments,
    );
    geometry.rotateX(-Math.PI / 2);

    const vertexShader = /* glsl */ `
      uniform float uTime;
      uniform float uAmplitude;
      uniform float uFrequency;
      uniform float uBumpStrength;
      uniform float uBumpRadius;
      uniform vec2  uCursorWorld;
      uniform float uCursorActive;

      #include <fog_pars_vertex>

      void main() {
        vec3 pos = position;
        float x = pos.x;
        float z = pos.z;

        float wave =
            uAmplitude        * sin(uFrequency * x * 0.35  + uTime)
          + uAmplitude * 0.60 * sin(uFrequency * z * 0.35  + uTime * 0.73)
          + uAmplitude * 0.35 * sin(uFrequency * (x + z) * 0.20 + uTime * 1.31)
          + uAmplitude * 0.20 * sin(uFrequency * (x - z) * 0.18 + uTime * 0.97);

        if (uCursorActive > 0.5) {
          vec2 d = vec2(x, z) - uCursorWorld;
          float br2 = uBumpRadius * uBumpRadius;
          wave += uBumpStrength * exp(-dot(d, d) / br2);
        }

        pos.y = wave;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        #include <fog_vertex>
      }
    `;

    const fragmentShader = /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;

      #include <fog_pars_fragment>

      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
        #include <fog_fragment>
      }
    `;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        ...THREE.UniformsLib.fog,
        uTime: { value: 0 },
        uAmplitude: { value: liveRef.current.waveAmplitude },
        uFrequency: { value: liveRef.current.waveFrequency },
        uBumpStrength: { value: liveRef.current.bumpStrength },
        uBumpRadius: { value: liveRef.current.bumpRadius },
        uCursorWorld: { value: new THREE.Vector2(0, 0) },
        uCursorActive: { value: 0 },
        uColor: { value: new THREE.Color(liveRef.current.lineColor) },
        uOpacity: { value: liveRef.current.opacity / 100 },
      },
      vertexShader,
      fragmentShader,
      wireframe: true,
      transparent: true,
      fog: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const raycaster = new THREE.Raycaster();
    const horizontalPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hitPoint = new THREE.Vector3();
    const ndc = new THREE.Vector2();
    const startTime = performance.now();
    let animationId: number;

    const tick = () => {
      animationId = requestAnimationFrame(tick);

      const live = liveRef.current;
      const elapsed = ((performance.now() - startTime) / 1000) * live.waveSpeed;

      material.uniforms.uTime.value = elapsed;
      material.uniforms.uAmplitude.value = live.waveAmplitude;
      material.uniforms.uFrequency.value = live.waveFrequency;
      material.uniforms.uBumpStrength.value = live.bumpStrength;
      material.uniforms.uBumpRadius.value = live.bumpRadius;
      material.uniforms.uColor.value.set(live.lineColor);
      material.uniforms.uOpacity.value = live.opacity / 100;

      cachedBgColor.set(live.bgColor);
      renderer.setClearColor(cachedBgColor, 1);
      if (fog && scene.fog) {
        (scene.fog as THREE.FogExp2).color.set(live.bgColor);
      }

      const { nx, ny } = mouseRef.current;
      if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        ndc.set(nx * 2 - 1, -(ny * 2 - 1));
        raycaster.setFromCamera(ndc, camera);
        if (raycaster.ray.intersectPlane(horizontalPlane, hitPoint)) {
          material.uniforms.uCursorWorld.value.set(hitPoint.x, hitPoint.z);
          material.uniforms.uCursorActive.value = 1;
        }
      } else {
        material.uniforms.uCursorActive.value = 0;
      }

      renderer.render(scene, camera);
    };

    tick();

    const onResize = () => {
      const nextWidth = mount.clientWidth;
      const nextHeight = mount.clientHeight;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [cameraHeight, fog, gridSegments, planeDepth, planeWidth]);

  return (
    <div
      ref={mountRef}
      className={`absolute inset-0 z-0 overflow-hidden${className ? ` ${className}` : ""}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    />
  );
}
