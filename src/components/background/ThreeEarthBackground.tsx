"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface OrbitConfig {
  radius: number;
  tiltX: number;
  tiltZ: number;
  speed: number;
  color: number;
  opacity: number;
  initialAngle: number;
}

const ORBIT_CONFIGS: OrbitConfig[] = [
  {
    radius: 3.05,
    tiltX: 0.42,
    tiltZ: 0.18,
    speed: 0.32,
    color: 0x38bdf8,
    opacity: 0.24,
    initialAngle: 0.4,
  },
  {
    radius: 3.55,
    tiltX: -0.58,
    tiltZ: 0.34,
    speed: -0.22,
    color: 0x818cf8,
    opacity: 0.18,
    initialAngle: 2.3,
  },
  {
    radius: 4.1,
    tiltX: 0.15,
    tiltZ: -0.46,
    speed: 0.16,
    color: 0x94a3b8,
    opacity: 0.14,
    initialAngle: 4.1,
  },
];

/**
 * Deterministic pseudo-noise for subtle land-cluster density on the dot-matrix globe.
 */
function surfaceClusterWeight(nx: number, ny: number, nz: number): number {
  const waveA = Math.sin(nx * 3.8 + ny * 2.1) * Math.cos(nz * 3.4 - nx * 1.4);
  const waveB = Math.sin(nz * 5.2 + ny * 3.7) * 0.5;
  return waveA + waveB;
}

export function ThreeEarthBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.2, 9.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Master group positioned slightly to the right on wider viewports so hero typography stays clean
    const masterGroup = new THREE.Group();
    let baseX = 2.1;
    let baseY = -0.15;
    let baseScale = 1;

    const updateGroupOffset = () => {
      const isWide = window.innerWidth >= 1024;
      baseX = isWide ? 2.1 : 0;
      baseY = isWide ? -0.15 : 0.4;
      baseScale = isWide ? 1 : 0.82;
    };
    updateGroupOffset();
    masterGroup.position.set(baseX, baseY, 0);
    masterGroup.scale.setScalar(baseScale);
    scene.add(masterGroup);

    // Tilted Earth group (23.4 deg axial tilt)
    const earthTiltGroup = new THREE.Group();
    earthTiltGroup.rotation.z = THREE.MathUtils.degToRad(23.4);
    masterGroup.add(earthTiltGroup);

    const earthSpinGroup = new THREE.Group();
    earthTiltGroup.add(earthSpinGroup);

    const EARTH_RADIUS = 2.25;
    const disposables: Array<{ dispose: () => void }> = [];

    // Subtle 3D lighting in the same cool slate/sky/indigo palette for crisp spherical depth
    const ambientLight = new THREE.AmbientLight(0x1e293b, 0.9);
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 0.8);
    keyLight.position.set(5, 3, 6);
    const rimLight = new THREE.DirectionalLight(0x818cf8, 0.75);
    rimLight.position.set(-5, -3, -4);
    scene.add(ambientLight, keyLight, rimLight);

    // 1. 3D shaded dark inner core sphere (occludes back-hemisphere dots cleanly)
    const coreGeo = new THREE.SphereGeometry(EARTH_RADIUS * 0.985, 48, 48);
    const coreMat = new THREE.MeshPhongMaterial({
      color: 0x080c15,
      emissive: 0x040811,
      specular: 0x0ea5e9,
      shininess: 6,
      transparent: true,
      opacity: 0.96,
      depthWrite: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    earthSpinGroup.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // 1b. Revolving 3D meridian & equator rings anchored to the Earth's rotation
    const meridianCount = 5;
    for (let m = 0; m < meridianCount; m++) {
      const mPts: THREE.Vector3[] = [];
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        mPts.push(
          new THREE.Vector3(
            Math.cos(a) * EARTH_RADIUS * 1.012,
            Math.sin(a) * EARTH_RADIUS * 1.012,
            0
          )
        );
      }
      const mGeo = new THREE.BufferGeometry().setFromPoints(mPts);
      const mMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.2,
      });
      const mLoop = new THREE.LineLoop(mGeo, mMat);
      mLoop.rotation.y = (m / meridianCount) * Math.PI;
      earthSpinGroup.add(mLoop);
      disposables.push(mGeo, mMat);
    }

    // Equator ring rotating with the globe
    const eqPts: THREE.Vector3[] = [];
    for (let i = 0; i < 84; i++) {
      const a = (i / 84) * Math.PI * 2;
      eqPts.push(
        new THREE.Vector3(
          Math.cos(a) * EARTH_RADIUS * 1.014,
          0,
          Math.sin(a) * EARTH_RADIUS * 1.014
        )
      );
    }
    const eqGeo = new THREE.BufferGeometry().setFromPoints(eqPts);
    const eqMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.24,
    });
    const eqLoop = new THREE.LineLoop(eqGeo, eqMat);
    earthSpinGroup.add(eqLoop);
    disposables.push(eqGeo, eqMat);

    // 2. Subtle geodesic wireframe mesh
    const wireGeo = new THREE.SphereGeometry(EARTH_RADIUS, 28, 20);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    earthSpinGroup.add(wireMesh);
    disposables.push(wireGeo, wireMat);

    // 3. Fibonacci sphere dot-matrix surface with distinct continent clusters
    const totalCandidates = 3800;
    const dotPositions: number[] = [];
    const dotColors: number[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const accentColor = new THREE.Color(0x7dd3fc);
    const mutedColor = new THREE.Color(0x475569);

    for (let i = 0; i < totalCandidates; i++) {
      const y = 1 - (i / (totalCandidates - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const nx = Math.cos(theta) * radiusAtY;
      const nz = Math.sin(theta) * radiusAtY;

      const weight = surfaceClusterWeight(nx, y, nz);
      if (weight > -0.04) {
        const r = EARTH_RADIUS * 1.01;
        dotPositions.push(nx * r, y * r, nz * r);

        const c = weight > 0.28 ? accentColor : mutedColor;
        dotColors.push(c.r, c.g, c.b);
      }
    }

    const dotsGeo = new THREE.BufferGeometry();
    dotsGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(dotPositions, 3)
    );
    dotsGeo.setAttribute(
      "color",
      new THREE.Float32BufferAttribute(dotColors, 3)
    );
    const dotsMat = new THREE.PointsMaterial({
      size: 0.046,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    const dotsMesh = new THREE.Points(dotsGeo, dotsMat);
    earthSpinGroup.add(dotsMesh);
    disposables.push(dotsGeo, dotsMat);

    // 4. Equatorial & atmospheric halo ring
    const haloGeo = new THREE.RingGeometry(
      EARTH_RADIUS * 1.02,
      EARTH_RADIUS * 1.07,
      96
    );
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.07,
      side: THREE.DoubleSide,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    masterGroup.add(haloMesh);
    disposables.push(haloGeo, haloMat);

    // 4b. Counter-revolving 3D atmospheric particle belt
    const beltGroup = new THREE.Group();
    beltGroup.rotation.x = 0.28;
    beltGroup.rotation.z = -0.22;
    masterGroup.add(beltGroup);

    const beltCount = 160;
    const beltPositions = new Float32Array(beltCount * 3);
    const beltColors = new Float32Array(beltCount * 3);
    const beltSky = new THREE.Color(0x7dd3fc);
    const beltIndigo = new THREE.Color(0x818cf8);

    for (let i = 0; i < beltCount; i++) {
      const angle = (i / beltCount) * Math.PI * 2;
      const radialJitter = EARTH_RADIUS * (1.14 + (i % 5) * 0.035);
      const yOffset = Math.sin(i * 1.7) * 0.14;
      beltPositions[i * 3] = Math.cos(angle) * radialJitter;
      beltPositions[i * 3 + 1] = yOffset;
      beltPositions[i * 3 + 2] = Math.sin(angle) * radialJitter;

      const c = i % 2 === 0 ? beltSky : beltIndigo;
      beltColors[i * 3] = c.r;
      beltColors[i * 3 + 1] = c.g;
      beltColors[i * 3 + 2] = c.b;
    }

    const beltGeo = new THREE.BufferGeometry();
    beltGeo.setAttribute("position", new THREE.BufferAttribute(beltPositions, 3));
    beltGeo.setAttribute("color", new THREE.BufferAttribute(beltColors, 3));
    const beltMat = new THREE.PointsMaterial({
      size: 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      sizeAttenuation: true,
    });
    const beltPoints = new THREE.Points(beltGeo, beltMat);
    beltGroup.add(beltPoints);
    disposables.push(beltGeo, beltMat);

    // 5. Circular orbital rings with orbiting satellite markers + trailing dots
    const orbitSatellites: Array<{
      pivot: THREE.Group;
      baseTiltX: number;
      marker: THREE.Mesh;
      trail: THREE.Mesh[];
      radius: number;
      speed: number;
      angle: number;
    }> = [];

    for (const cfg of ORBIT_CONFIGS) {
      const orbitPivot = new THREE.Group();
      orbitPivot.rotation.x = cfg.tiltX;
      orbitPivot.rotation.z = cfg.tiltZ;
      masterGroup.add(orbitPivot);

      const segments = 128;
      const ringPoints: THREE.Vector3[] = [];
      for (let s = 0; s < segments; s++) {
        const a = (s / segments) * Math.PI * 2;
        ringPoints.push(
          new THREE.Vector3(
            Math.cos(a) * cfg.radius,
            0,
            Math.sin(a) * cfg.radius
          )
        );
      }
      const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPoints);
      const ringMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ringLine = new THREE.LineLoop(ringGeo, ringMat);
      orbitPivot.add(ringLine);
      disposables.push(ringGeo, ringMat);

      // Orbiting satellite node
      const satGeo = new THREE.SphereGeometry(0.056, 12, 12);
      const satMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.95,
      });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      satMesh.position.set(
        Math.cos(cfg.initialAngle) * cfg.radius,
        0,
        Math.sin(cfg.initialAngle) * cfg.radius
      );
      orbitPivot.add(satMesh);
      disposables.push(satGeo, satMat);

      // Subtle trailing orbital dots behind each satellite
      const trail: THREE.Mesh[] = [];
      const trailCount = 5;
      for (let t = 1; t <= trailCount; t++) {
        const tGeo = new THREE.SphereGeometry(0.045 * (1 - t * 0.14), 8, 8);
        const tMat = new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.55 * (1 - t / (trailCount + 1)),
        });
        const tMesh = new THREE.Mesh(tGeo, tMat);
        const trailAngle = cfg.initialAngle - Math.sign(cfg.speed) * t * 0.08;
        tMesh.position.set(
          Math.cos(trailAngle) * cfg.radius,
          0,
          Math.sin(trailAngle) * cfg.radius
        );
        orbitPivot.add(tMesh);
        trail.push(tMesh);
        disposables.push(tGeo, tMat);
      }

      orbitSatellites.push({
        pivot: orbitPivot,
        baseTiltX: cfg.tiltX,
        marker: satMesh,
        trail,
        radius: cfg.radius,
        speed: cfg.speed,
        angle: cfg.initialAngle,
      });
    }

    // 6. Sparse background starfield
    const starCount = 220;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 24;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      starPositions[i * 3 + 2] = -4 - Math.random() * 10;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3)
    );
    const starsMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.032,
      transparent: true,
      opacity: 0.4,
    });
    const starsPoints = new THREE.Points(starsGeo, starsMat);
    scene.add(starsPoints);
    disposables.push(starsGeo, starsMat);

    // Subtle pointer parallax and scroll-driven motion/scale targets
    let targetX = 0;
    let targetY = 0;
    let scrollProgress = 0;
    let smoothedScroll = 0;
    let lastScrollY = window.scrollY;
    let scrollSpinVelocity = 0;

    const readScrollProgress = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      return Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };
    scrollProgress = readScrollProgress();

    const handleScroll = () => {
      if (prefersReducedMotion) return;
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollProgress = readScrollProgress();
      scrollSpinVelocity += deltaY * 0.0018;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * 0.14;
      targetY = -ny * 0.1;
    };

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      updateGroupOffset();
      scrollProgress = readScrollProgress();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // Animation loop (continuous circular orbital motion + Earth rotation + scroll dynamics)
    let rafId = 0;
    let lastTime = performance.now();
    let elapsedTime = 0;

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsedTime += dt;

      if (!prefersReducedMotion) {
        // Smoothly interpolate scroll progress & spin momentum
        smoothedScroll += (scrollProgress - smoothedScroll) * 0.065;
        scrollSpinVelocity *= 0.92;

        // Grow bigger while scrolling through the page, then settle to a medium size lower down
        const midBoost = Math.sin(smoothedScroll * Math.PI) * 0.28;
        const endMediumGrowth = smoothedScroll * 0.16;
        const dynamicScale = baseScale * (1 + endMediumGrowth + midBoost);
        masterGroup.scale.setScalar(dynamicScale);

        // Continuous subtle 3D orbital drift + scroll-driven horizontal/vertical glide
        const isWide = window.innerWidth >= 1024;
        const orbitDriftX = Math.cos(elapsedTime * 0.45) * 0.12;
        const floatY = Math.sin(elapsedTime * 0.65) * 0.12;
        const arcOffsetX = isWide
          ? -Math.sin(smoothedScroll * Math.PI) * 1.65
          : Math.sin(smoothedScroll * Math.PI) * 0.35;
        masterGroup.position.x = baseX + arcOffsetX + orbitDriftX;
        masterGroup.position.y = baseY + floatY + smoothedScroll * 0.3;
        masterGroup.rotation.x = 0.12 + smoothedScroll * 0.24;

        // Smooth camera parallax + subtle zoom matching the bigger-to-medium scroll curve
        camera.position.x += (targetX - camera.position.x) * 0.035;
        camera.position.y += (0.2 + targetY - camera.position.y) * 0.035;
        const targetZ = 9.2 - (endMediumGrowth + midBoost) * 1.4;
        camera.position.z += (targetZ - camera.position.z) * 0.05;
        camera.lookAt(0, 0, 0);
      }

      // Always keep the 3D globe and its orbital rings smoothly revolving in 3D
      const motionScale = prefersReducedMotion ? 0.35 : 1;
      earthSpinGroup.rotation.y += dt * 0.45 * motionScale + scrollSpinVelocity;
      earthTiltGroup.rotation.x =
        0.16 + Math.sin(elapsedTime * 0.45) * 0.1 * motionScale;
      beltGroup.rotation.y -= dt * 0.22 * motionScale;

      for (let idx = 0; idx < orbitSatellites.length; idx++) {
        const sat = orbitSatellites[idx];
        sat.angle += dt * sat.speed * motionScale;
        sat.marker.position.set(
          Math.cos(sat.angle) * sat.radius,
          0,
          Math.sin(sat.angle) * sat.radius
        );
        for (let t = 0; t < sat.trail.length; t++) {
          const trailAngle = sat.angle - Math.sign(sat.speed) * (t + 1) * 0.075;
          sat.trail[t].position.set(
            Math.cos(trailAngle) * sat.radius,
            0,
            Math.sin(trailAngle) * sat.radius
          );
        }
        sat.pivot.rotation.y += dt * (0.065 + idx * 0.02) * motionScale;
        sat.pivot.rotation.x =
          sat.baseTiltX + Math.sin(elapsedTime * 0.4 + idx) * 0.07 * motionScale;
      }

      haloMesh.lookAt(camera.position);
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div ref={containerRef} className="h-full w-full opacity-80" />
      {/* Subtle radial vignette and grid so foreground content maintains high contrast */}
      <div className="bg-engineering-grid absolute inset-0 opacity-45" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 38%, rgba(56, 189, 248, 0.06) 0%, rgba(7, 8, 11, 0.55) 45%, rgba(7, 8, 11, 0.92) 85%)",
        }}
      />
    </div>
  );
}
