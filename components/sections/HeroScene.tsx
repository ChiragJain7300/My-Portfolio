"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ACCENT_LIME = "#9ef01a";
const MESH_SAGE = "#cbe3b3";

function generateSpireData() {
  const points: [number, number, number][] = [];
  const rings = 32;
  const ptsPerRing = 11;
  const heightSpan = 6.8;
  const minY = -3.4;

  for (let r = 0; r < rings; r++) {
    const t = r / (rings - 1);
    const y = minY + t * heightSpan;
    const envelope = Math.sin(t * Math.PI) * 1.55;
    const twist = y * 0.48;

    for (let p = 0; p < ptsPerRing; p++) {
      const angle = (p / ptsPerRing) * Math.PI * 2 + twist;
      const radiusPerturb =
        1.0 +
        0.24 * Math.sin(angle * 3 + y * 1.5) +
        0.14 * Math.cos(angle * 2 - y * 1.1);
      const rad = Math.max(0.18, envelope * radiusPerturb);

      points.push([Math.cos(angle) * rad, y, Math.sin(angle) * rad]);
    }

    if (r % 2 === 0 && t > 0.15 && t < 0.85) {
      points.push([
        Math.sin(y * 1.8) * 0.24,
        y,
        Math.cos(y * 1.8) * 0.24,
      ]);
    }
  }

  const edgePositions: number[] = [];
  const edgeColors: number[] = [];
  const maxConnDist = 1.18;

  for (let i = 0; i < points.length; i++) {
    const p1 = points[i];
    for (let j = i + 1; j < points.length; j++) {
      const p2 = points[j];
      const dx = p1[0] - p2[0];
      const dy = p1[1] - p2[1];
      const dz = p1[2] - p2[2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist < maxConnDist) {
        edgePositions.push(p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);

        [p1, p2].forEach((p) => {
          const absY = Math.abs(p[1]);
          // Attenuate behind the central headline & action zone for crisp typography legibility
          const intensity = absY > 1.55 ? 0.68 : 0.16;
          edgeColors.push(intensity * 0.72, intensity * 0.88, intensity * 0.72);
        });
      }
    }
  }

  // Deterministic orbital focal nodes around the perimeter
  const focalNodes: [number, number, number][] = [];
  for (const p of points) {
    if (
      focalNodes.length < 4 &&
      Math.abs(p[1]) > 1.15 &&
      Math.hypot(p[0], p[2]) > 0.7
    ) {
      const tooClose = focalNodes.some(
        (fn) => Math.hypot(fn[0] - p[0], fn[1] - p[1], fn[2] - p[2]) < 1.6
      );
      if (!tooClose) focalNodes.push(p);
    }
  }

  return { edgePositions, edgeColors, focalNodes };
}

function buildOrbitRing(radius: number, segments = 96): THREE.BufferGeometry {
  const pts: number[] = [];
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    pts.push(Math.cos(theta) * radius, 0, Math.sin(theta) * radius);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  return geo;
}

function SpatialArchitecture({
  reducedMotion,
  scrollRef,
}: {
  reducedMotion: boolean;
  scrollRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  const ringARef = useRef<THREE.Line>(null!);
  const ringBRef = useRef<THREE.Line>(null!);
  const pulseGroupRef = useRef<THREE.Group>(null!);
  const mouseNorm = useRef(new THREE.Vector2(0, 0));
  const currentRot = useRef({ x: 0, y: 0 });

  const { edgePositions, edgeColors, focalNodes } = useMemo(
    () => generateSpireData(),
    []
  );

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: MouseEvent) => {
      mouseNorm.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  const spireLines = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(edgePositions, 3)
    );
    geo.setAttribute("color", new THREE.Float32BufferAttribute(edgeColors, 3));
    const mat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return new THREE.LineSegments(geo, mat);
  }, [edgePositions, edgeColors]);

  const outerOrbitLine = useMemo(() => {
    const geo = buildOrbitRing(2.95, 112);
    const mat = new THREE.LineBasicMaterial({
      color: new THREE.Color(MESH_SAGE),
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    return new THREE.Line(geo, mat);
  }, []);

  const innerOrbitLine = useMemo(() => {
    const geo = buildOrbitRing(2.15, 96);
    const mat = new THREE.LineBasicMaterial({
      color: new THREE.Color(ACCENT_LIME),
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    });
    return new THREE.Line(geo, mat);
  }, []);

  // Deterministic ambient field particles kept outside the central headline box
  const dustData = useMemo(() => {
    const positions: number[] = [];
    const count = 48;
    for (let i = 0; i < count; i++) {
      const angle = i * 2.39996; // Golden angle distribution
      const rad = 2.6 + (i % 5) * 0.42;
      const x = Math.cos(angle) * rad * 1.4;
      const y = ((i / count) - 0.5) * 6.4;
      const z = Math.sin(angle) * rad * 0.85;
      if (Math.abs(x) < 2.9 && Math.abs(y) < 1.15) continue;
      positions.push(x, y, z);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    const mat = new THREE.PointsMaterial({
      color: new THREE.Color(ACCENT_LIME),
      size: 0.028,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
    });
    return { geo, mat };
  }, []);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;

    const scroll = scrollRef.current;

    if (reducedMotion) {
      g.rotation.set(0, 0.35, 0);
      return;
    }

    const t = state.clock.elapsedTime;
    const targetY = mouseNorm.current.x * 0.18 + t * 0.045 + scroll * 0.9;
    const targetX = -mouseNorm.current.y * 0.09 + scroll * 0.18;

    const damp = Math.min(delta * 3.0, 0.08);
    currentRot.current.y += (targetY - currentRot.current.y) * damp;
    currentRot.current.x += (targetX - currentRot.current.x) * damp;

    g.rotation.y = currentRot.current.y;
    g.rotation.x = currentRot.current.x;
    g.position.y = Math.sin(t * 0.55) * 0.06 - scroll * 0.35;

    // Subtle camera push-in on scroll
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      7.6 - scroll * 1.4,
      0.08
    );

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.06;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.09;
    }
    if (pulseGroupRef.current) {
      pulseGroupRef.current.rotation.y = t * 0.22;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -0.35]}>
      <primitive object={spireLines} />

      <group rotation={[0.42, 0.15, 0.32]}>
        <primitive ref={ringARef} object={outerOrbitLine} />
      </group>

      <group rotation={[-0.55, -0.2, -0.28]}>
        <primitive ref={ringBRef} object={innerOrbitLine} />
        <group ref={pulseGroupRef}>
          {[0, Math.PI * 0.66, Math.PI * 1.33].map((ang, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(ang) * 2.15, 0, Math.sin(ang) * 2.15]}
            >
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshBasicMaterial color={ACCENT_LIME} />
            </mesh>
          ))}
        </group>
      </group>

      <points geometry={dustData.geo} material={dustData.mat} />

      {focalNodes.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh>
            <sphereGeometry args={[idx === 0 ? 0.048 : 0.032, 14, 14]} />
            <meshBasicMaterial color={ACCENT_LIME} />
          </mesh>
          <mesh>
            <sphereGeometry args={[idx === 0 ? 0.14 : 0.09, 14, 14]} />
            <meshBasicMaterial
              color={ACCENT_LIME}
              transparent
              opacity={idx === 0 ? 0.24 : 0.15}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      scrollRef.current = Math.min(Math.max(window.scrollY / vh, 0), 1.2);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el) {
      observer = new IntersectionObserver(
        ([entry]) => setIsVisible(entry.isIntersecting),
        { threshold: 0.01 }
      );
      observer.observe(el);
    }

    return () => {
      mq.removeEventListener("change", updateMotion);
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_85%,transparent_100%)]"
    >
      <Canvas
        frameloop={isVisible ? "always" : "never"}
        camera={{ position: [0, 0, 7.6], fov: 46 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.6} />
        <SpatialArchitecture
          reducedMotion={reducedMotion}
          scrollRef={scrollRef}
        />
      </Canvas>
    </div>
  );
}

export default HeroScene;
