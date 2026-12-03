"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const LOOP_DURATION = 12.0;

const BAR_SPECS = [
  {
    id: "learn",
    label: "Learn",
    step: "01 · Study",
    x: -3.35,
    z: 0.1,
    height: 0.95,
    colors: ["#60a5fa", "#93c5fd", "#dbeafe"],
    inStart: 0.0,
    inEnd: 0.14,
    outStart: 0.78,
    outEnd: 0.92,
  },
  {
    id: "try",
    label: "Try",
    step: "02 · Build",
    x: -2.28,
    z: 0.05,
    height: 1.35,
    colors: ["#3b82f6", "#60a5fa", "#dbeafe"],
    inStart: 0.06,
    inEnd: 0.2,
    outStart: 0.8,
    outEnd: 0.94,
  },
  {
    id: "implement",
    label: "Implement",
    step: "03 · Ship",
    x: -1.21,
    z: 0.0,
    height: 1.78,
    colors: ["#1e82c8", "#4fa3db", "#cde6f7"],
    inStart: 0.12,
    inEnd: 0.26,
    outStart: 0.82,
    outEnd: 0.96,
  },
  {
    id: "tester",
    label: "Tester",
    step: "QA & Verify",
    x: 0.05,
    z: -0.05,
    height: 2.15,
    colors: ["#2b7bb9", "#5c9ed1", "#d4e8f7"],
    inStart: 0.2,
    inEnd: 0.34,
    outStart: 0.84,
    outEnd: 0.97,
  },
  {
    id: "sde",
    label: "SDE",
    step: "Core Systems",
    x: 1.15,
    z: -0.05,
    height: 2.65,
    colors: ["#1569a9", "#3c89c4", "#c7e0f4"],
    inStart: 0.26,
    inEnd: 0.4,
    outStart: 0.85,
    outEnd: 0.98,
  },
  {
    id: "ai-engg",
    label: "AI Engg",
    step: "Models & Evals",
    x: 2.25,
    z: 0.0,
    height: 3.15,
    colors: ["#0f568d", "#2476b5", "#bedaf0"],
    inStart: 0.32,
    inEnd: 0.46,
    outStart: 0.86,
    outEnd: 0.99,
  },
  {
    id: "ai-fde",
    label: "AI FDE",
    step: "Client + AI Peak",
    x: 3.35,
    z: 0.08,
    height: 3.75,
    colors: ["#0a3f6b", "#1569a9", "#60a5fa"],
    isPeak: true,
    inStart: 0.38,
    inEnd: 0.52,
    outStart: 0.87,
    outEnd: 1.0,
  },
];

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothWindow(u, inStart, inEnd, outStart, outEnd) {
  if (u <= inStart || u >= outEnd) return 0;
  if (u < inEnd) return easeInOutCubic((u - inStart) / (inEnd - inStart));
  if (u > outStart) return 1 - easeInOutCubic((u - outStart) / (outEnd - outStart));
  return 1;
}

function makeBarTexture(cTop, cMid, cBottom) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, cTop);
  if (cMid) g.addColorStop(0.5, cMid);
  g.addColorStop(1, cBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createRoundedPillarGeo(w, d, r) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hd = d / 2;
  s.moveTo(-hw + r, -hd);
  s.lineTo(hw - r, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + r);
  s.lineTo(hw, hd - r);
  s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.lineTo(-hw + r, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - r);
  s.lineTo(-hw, -hd + r);
  s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1,
    bevelEnabled: false,
    curveSegments: 10,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

export default function FDEGrowthGraph() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const labelRefs = useRef([]);
  const stepRefs = useRef([]);

  const controlsRef = useRef({
    isPlaying: true,
    animTime: 0,
    targetRotX: 0.06,
    targetRotY: -0.14,
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      controlsRef.current.isPlaying = false;
      controlsRef.current.animTime = LOOP_DURATION * 0.62;
    }
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(stage.clientWidth, stage.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const camera = new THREE.PerspectiveCamera(
      36,
      stage.clientWidth / Math.max(stage.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0.3, 2.35, 9.6);
    camera.lookAt(0, 0.55, 0);

    // Studio lighting tuned to warm cream + #1569a9 palette
    scene.add(new THREE.AmbientLight(0xffffff, 0.92));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.0);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.75);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    const warmLight = new THREE.PointLight(0xfef3c7, 0.45, 18);
    warmLight.position.set(-3, 2, 4);
    scene.add(warmLight);

    const accentLight = new THREE.PointLight(0x1569a9, 0.65, 18);
    accentLight.position.set(4, 3, 4);
    scene.add(accentLight);

    const chartRoot = new THREE.Group();
    chartRoot.position.set(0, -1.05, 0);
    scene.add(chartRoot);

    // Base Deck
    const baseGeo = new THREE.BoxGeometry(8.8, 0.14, 2.4);
    const baseMat = new THREE.MeshPhysicalMaterial({
      color: 0xf2efe4,
      roughness: 0.3,
      metalness: 0.04,
      clearcoat: 0.7,
      transparent: true,
      opacity: 0.92,
    });
    const baseDeck = new THREE.Mesh(baseGeo, baseMat);
    baseDeck.position.set(0, -0.07, 0);
    chartRoot.add(baseDeck);

    // Subtle Grid Lines
    const gridHelper = new THREE.GridHelper(8.6, 14, 0xcbd5e1, 0xe5e0d0);
    gridHelper.position.set(0, 0.005, 0);
    gridHelper.scale.set(1, 1, 0.26);
    chartRoot.add(gridHelper);

    // Divider between Foundation (Learn/Try/Implement) and Roles
    const divGeo = new THREE.BoxGeometry(0.03, 0.04, 2.1);
    const divMat = new THREE.MeshBasicMaterial({
      color: 0x1569a9,
      transparent: true,
      opacity: 0.35,
    });
    const divider = new THREE.Mesh(divGeo, divMat);
    divider.position.set(-0.62, 0.02, 0);
    chartRoot.add(divider);

    const pillarGeo = createRoundedPillarGeo(0.66, 0.66, 0.14);
    const capGeo = new THREE.BoxGeometry(0.68, 0.045, 0.68);
    const textures = [];
    const materials = [];

    const bars = BAR_SPECS.map((spec) => {
      const tex = makeBarTexture(spec.colors[0], spec.colors[1], spec.colors[2]);
      textures.push(tex);
      const mat = new THREE.MeshPhysicalMaterial({
        map: tex,
        roughness: 0.2,
        metalness: 0.05,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
        transparent: true,
        opacity: spec.isPeak ? 0.96 : 0.92,
        emissive: spec.isPeak
          ? new THREE.Color("#1569a9")
          : new THREE.Color(0x000000),
        emissiveIntensity: spec.isPeak ? 0.22 : 0,
      });
      materials.push(mat);

      const mesh = new THREE.Mesh(pillarGeo, mat);
      mesh.position.set(spec.x, 0, spec.z);
      chartRoot.add(mesh);

      const capMat = new THREE.MeshBasicMaterial({
        color: spec.colors[0],
        transparent: true,
        opacity: 0.78,
      });
      materials.push(capMat);
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.set(spec.x, 0.05, spec.z);
      chartRoot.add(cap);

      return { spec, mesh, cap, currentH: 0.06 };
    });

    // Floating 3D Beacon above AI FDE peak bar
    const beaconGeo = new THREE.OctahedronGeometry(0.22, 0);
    const beaconMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      emissive: 0x1569a9,
      emissiveIntensity: 0.45,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    chartRoot.add(beaconMesh);

    // 3D Trajectory Curve connecting bar tops
    const curvePoints = BAR_SPECS.map(
      (s) => new THREE.Vector3(s.x, s.height + 0.18, s.z)
    );
    const growthCurve = new THREE.CatmullRomCurve3(curvePoints);
    const curveGeo = new THREE.TubeGeometry(growthCurve, 80, 0.025, 10, false);
    const curveMat = new THREE.MeshBasicMaterial({
      color: 0x1569a9,
      transparent: true,
      opacity: 0.45,
    });
    const curveMesh = new THREE.Mesh(curveGeo, curveMat);
    chartRoot.add(curveMesh);

    const projectToScreen = (localVec) => {
      const worldPos = localVec.clone();
      chartRoot.localToWorld(worldPos);
      const projected = worldPos.project(camera);
      return {
        x: (projected.x * 0.5 + 0.5) * stage.clientWidth,
        y: (-projected.y * 0.5 + 0.5) * stage.clientHeight,
      };
    };

    // Orbit Drag & Hover
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let currentRotY = -0.14;
    let currentRotX = 0.06;
    const pointerNorm = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();

    const onPointerDown = (e) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerNorm.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNorm.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      if (isDragging) {
        controlsRef.current.targetRotY += (e.clientX - prevPointer.x) * 0.008;
        controlsRef.current.targetRotX = Math.max(
          -0.45,
          Math.min(
            0.45,
            controlsRef.current.targetRotX + (e.clientY - prevPointer.y) * 0.005
          )
        );
        prevPointer = { x: e.clientX, y: e.clientY };
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointermove", onPointerMove);

    const resizeObserver = new ResizeObserver(() => {
      const w = stage.clientWidth;
      const h = Math.max(stage.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(stage);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (controlsRef.current.isPlaying) {
        controlsRef.current.animTime =
          (controlsRef.current.animTime + dt) % LOOP_DURATION;
      }

      const u = controlsRef.current.animTime / LOOP_DURATION;
      const theta = u * Math.PI * 2;

      pointerVec.set(pointerNorm.x, pointerNorm.y);
      raycaster.setFromCamera(pointerVec, camera);
      const hits = raycaster.intersectObjects(
        bars.map((b) => b.mesh),
        false
      );
      const hoveredBar = hits.length > 0 ? hits[0].object : null;

      bars.forEach((b, idx) => {
        const w = smoothWindow(
          u,
          b.spec.inStart,
          b.spec.inEnd,
          b.spec.outStart,
          b.spec.outEnd
        );
        const hoverBoost = hoveredBar === b.mesh ? 0.22 : 0;
        const pulse = Math.sin(theta * 2 + idx * 0.45) * 0.03 * w;
        const h = Math.max(0.06, b.spec.height * w + pulse + hoverBoost);
        b.currentH = h;

        b.mesh.scale.set(1, h, 1);
        b.cap.position.y = h + 0.025;
        b.cap.material.opacity = 0.25 + 0.65 * w;

        const labelEl = labelRefs.current[idx];
        if (labelEl) {
          const basePos = projectToScreen(
            new THREE.Vector3(b.spec.x, -0.34, b.spec.z + 0.45)
          );
          labelEl.style.transform = `translate3d(${basePos.x}px, ${basePos.y}px, 0) translate(-50%, -50%)`;
        }

        const stepEl = stepRefs.current[idx];
        if (stepEl) {
          const topPos = projectToScreen(
            new THREE.Vector3(
              b.spec.x,
              h + (b.spec.isPeak ? 0.65 : 0.28),
              b.spec.z
            )
          );
          stepEl.style.transform = `translate3d(${topPos.x}px, ${topPos.y}px, 0) translate(-50%, -50%)`;
          stepEl.style.opacity = String(
            Math.max(0, Math.min(1, (w - 0.2) / 0.35))
          );
        }
      });

      const peakBar = bars[bars.length - 1];
      const peakW = smoothWindow(
        u,
        peakBar.spec.inStart,
        peakBar.spec.inEnd,
        peakBar.spec.outStart,
        peakBar.spec.outEnd
      );
      beaconMesh.position.set(
        peakBar.spec.x,
        peakBar.currentH + 0.34 + Math.sin(theta * 3) * 0.05,
        peakBar.spec.z
      );
      beaconMesh.rotation.set(theta, theta * 2, 0);
      beaconMesh.scale.setScalar(0.01 + 0.99 * peakW);

      const curveW = smoothWindow(u, 0.22, 0.48, 0.78, 0.94);
      curveMat.opacity = curveW * 0.45;
      curveMesh.scale.set(1, Math.max(0.01, curveW), 1);

      const autoYaw = Math.sin(theta) * 0.16;
      const autoPitch = Math.cos(theta) * 0.04;
      currentRotY +=
        (controlsRef.current.targetRotY +
          autoYaw +
          pointerNorm.x * 0.07 -
          currentRotY) *
        0.06;
      currentRotX +=
        (controlsRef.current.targetRotX +
          autoPitch -
          pointerNorm.y * 0.04 -
          currentRotX) *
        0.06;
      chartRoot.rotation.y = currentRotY;
      chartRoot.rotation.x = currentRotX;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
      baseGeo.dispose();
      baseMat.dispose();
      divGeo.dispose();
      divMat.dispose();
      pillarGeo.dispose();
      capGeo.dispose();
      beaconGeo.dispose();
      beaconMat.dispose();
      curveGeo.dispose();
      curveMat.dispose();
      textures.forEach((t) => t.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="fde-growth"
      aria-labelledby="fde-growth-heading"
      className="py-16 md:py-24 bg-[#f9f7ef] border-b border-neutral-300/60"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Title */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
          <h2
            id="fde-growth-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight leading-tight"
          >
            From Learn, Try &amp; Implement to{" "}
            <span className="text-[#1569a9]">AI FDE</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            See how hands-on foundation practice builds into core engineering,
            AI evaluation, and forward-deployed client delivery.
          </p>
        </div>

        {/* 3D Interactive Stage */}
        <div
          ref={stageRef}
          className="relative w-full h-[460px] sm:h-[520px] rounded-3xl border border-neutral-300/80 bg-[#fffdf7] shadow-xl overflow-hidden select-none"
          style={{
            background:
              "radial-gradient(circle at 22% 24%, rgba(21, 105, 169, 0.08) 0%, rgba(255, 253, 247, 0) 50%), radial-gradient(circle at 78% 28%, rgba(59, 130, 246, 0.07) 0%, rgba(255, 253, 247, 0) 48%), #fffdf7",
          }}
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block cursor-grab active:cursor-grabbing z-[1]"
          />

          {/* Top-Left Stage Title */}
          <div className="absolute top-5 left-6 z-[3] pointer-events-none">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1569a9]">
              3D Growth Trajectory
            </p>
            <p className="text-sm font-semibold text-neutral-700 mt-0.5">
              Foundation cycle into forward-deployed AI role progression
            </p>
          </div>

          {/* 3D Projected Labels */}
          <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden">
            {BAR_SPECS.map((spec, idx) => (
              <div key={spec.id}>
                <div
                  ref={(el) => {
                    labelRefs.current[idx] = el;
                  }}
                  className={`absolute top-0 left-0 text-xs font-bold px-2.5 py-1 rounded-lg border whitespace-nowrap will-change-transform ${
                    spec.isPeak
                      ? "bg-[#1569a9] text-white border-[#1569a9] shadow-md shadow-[#1569a9]/25"
                      : "bg-[#f9f7ef]/90 text-neutral-900 border-neutral-300/80 shadow-xs"
                  }`}
                >
                  {spec.label}
                </div>
                <div
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className={`absolute top-0 left-0 text-[10.5px] tracking-wide whitespace-nowrap will-change-transform ${
                    spec.isPeak
                      ? "text-[#1569a9] font-extrabold"
                      : "text-neutral-600 font-bold"
                  }`}
                >
                  {spec.step}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
