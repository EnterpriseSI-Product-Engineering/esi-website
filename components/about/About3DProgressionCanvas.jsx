"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

export const STAGES = [
  {
    short: "Learning",
    title: "Learning Foundations",
    desc: "Mastering core CS, systems thinking & AI-native labs",
    color: "#0D9488",
    bg: "#F0FDFA",
    pos: { x: -128, y: 122, z: 60 },
  },
  {
    short: "Implementing",
    title: "Implementing in Sandboxes",
    desc: "Building real projects in instant cloud GPU environments",
    color: "#1569a9",
    bg: "#EFF6FF",
    pos: { x: -32, y: 92, z: -55 },
  },
  {
    short: "Becoming",
    title: "Becoming Production-Ready",
    desc: "Shipping tested architectures with engineering rigor",
    color: "#2563EB",
    bg: "#EFF6FF",
    pos: { x: 88, y: 56, z: -65 },
  },
  {
    short: "SDE",
    title: "Software Dev Engineer",
    desc: "Full-stack reliability, APIs & distributed systems",
    color: "#1D4ED8",
    bg: "#EFF6FF",
    pos: { x: 125, y: 8, z: 25 },
  },
  {
    short: "AI",
    title: "Applied AI Builder",
    desc: "Integrating LLMs, RAG pipelines & eval benchmarks",
    color: "#1569a9",
    bg: "#EFF6FF",
    pos: { x: 35, y: -38, z: 78 },
  },
  {
    short: "AI Engg",
    title: "AI Systems Engineer",
    desc: "Orchestrating multi-agent workflows & guardrails",
    color: "#0d5a8f",
    bg: "#D1FAE5",
    pos: { x: -82, y: -82, z: 20 },
  },
  {
    short: "AI FDE",
    title: "Forward Deployed AI Engineer",
    desc: "Embedding with teams to ship enterprise AI at speed",
    color: "#0A221C",
    bg: "#A7F3D0",
    pos: { x: 12, y: -126, z: -15 },
  },
];

export default function About3DProgressionCanvas({
  activeStageIndex,
  onStageChange,
  isAnimating,
  onToggleAnimation,
}) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const stateRef = useRef({
    progress: 0,
    isAnimating: true,
    camX: 0.22,
    camY: -0.18,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    tick: 0,
  });

  // Keep stateRef in sync with props
  useEffect(() => {
    stateRef.current.isAnimating = isAnimating;
  }, [isAnimating]);

  // Handle stage selection from outside
  useEffect(() => {
    if (activeStageIndex !== undefined && activeStageIndex >= 0 && activeStageIndex < STAGES.length) {
      stateRef.current.progress = activeStageIndex;
    }
  }, [activeStageIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 440;
    let H = 380;
    let dpr = 1;

    function handleResize() {
      const rect = canvas.getBoundingClientRect();
      const currentWidth = Math.min(440, Math.max(260, rect.width || 440));
      W = currentWidth;
      H = Math.round(currentWidth * (380 / 440));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    const onPointerDown = (e) => {
      stateRef.current.isDragging = true;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!stateRef.current.isDragging) return;
      const dx = e.clientX - stateRef.current.lastX;
      const dy = e.clientY - stateRef.current.lastY;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
      stateRef.current.camY += dx * 0.006;
      stateRef.current.camX = Math.max(-0.55, Math.min(0.65, stateRef.current.camX + dy * 0.006));
    };

    const onPointerUp = () => {
      stateRef.current.isDragging = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);

    // 3D Math Helper Functions
    function rotate3D(p, ax, ay) {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;
      const y1 = p.y;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y1 * cosX - z1 * sinX;
      const z2 = y1 * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    }

    function project(p) {
      const factor = W / 440;
      const fov = 480 * factor;
      const scale = fov / (fov + (p.z * factor) + 40);
      return {
        x: W / 2 + p.x * factor * scale,
        y: H / 2 + p.y * factor * scale + (6 * factor),
        z: p.z * factor,
        scale,
      };
    }

    function samplePath(t) {
      const clamped = Math.max(0, Math.min(STAGES.length - 1, t));
      const i = Math.min(STAGES.length - 2, Math.floor(clamped));
      const f = clamped - i;
      const p0 = STAGES[Math.max(0, i - 1)].pos;
      const p1 = STAGES[i].pos;
      const p2 = STAGES[i + 1].pos;
      const p3 = STAGES[Math.min(STAGES.length - 1, i + 2)].pos;

      const f2 = f * f;
      const f3 = f2 * f;

      function catmull(a, b, c, d) {
        return (
          0.5 *
          (2 * b +
            (-a + c) * f +
            (2 * a - 5 * b + 4 * c - d) * f2 +
            (-a + 3 * b - 3 * c + d) * f3)
        );
      }

      return {
        x: catmull(p0.x, p1.x, p2.x, p3.x),
        y: catmull(p0.y, p1.y, p2.y, p3.y),
        z: catmull(p0.z, p1.z, p2.z, p3.z),
      };
    }

    const splineSamples = [];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * (STAGES.length - 1);
      splineSamples.push({ t, pos: samplePath(t) });
    }

    let lastReportedIdx = -1;

    function render() {
      stateRef.current.tick += 0.016;
      const tick = stateRef.current.tick;
      const factor = W / 440;

      if (stateRef.current.isAnimating) {
        stateRef.current.progress += 0.0135;
        if (stateRef.current.progress >= STAGES.length - 0.05) {
          stateRef.current.progress = 0;
        }
      }

      if (!stateRef.current.isDragging) {
        stateRef.current.camY = -0.15 + Math.sin(tick * 0.55) * 0.24;
        stateRef.current.camX = 0.18 + Math.cos(tick * 0.4) * 0.07;
      }

      const activeIdx = Math.min(
        STAGES.length - 1,
        Math.round(stateRef.current.progress)
      );

      if (activeIdx !== lastReportedIdx) {
        lastReportedIdx = activeIdx;
        onStageChange?.(activeIdx);
      }

      ctx.clearRect(0, 0, W, H);

      // Radial ambient traveler glow
      const travelerWorld = samplePath(stateRef.current.progress);
      const travelerRot = rotate3D(
        travelerWorld,
        stateRef.current.camX,
        stateRef.current.camY
      );
      const travelerProj = project(travelerRot);

      const glow = ctx.createRadialGradient(
        travelerProj.x,
        travelerProj.y,
        8 * factor,
        travelerProj.x,
        travelerProj.y,
        135 * factor
      );
      glow.addColorStop(0, "rgba(16, 185, 129, 0.22)");
      glow.addColorStop(0.55, "rgba(37, 99, 235, 0.07)");
      glow.addColorStop(1, "rgba(249, 247, 239, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Subtle 3D floor grid ring at base
      ctx.save();
      ctx.strokeStyle = "rgba(4, 120, 87, 0.1)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      [90 * factor, 145 * factor].forEach((rad) => {
        ctx.beginPath();
        for (let a = 0; a <= 48; a++) {
          const ang = (a / 48) * Math.PI * 2;
          const pt = rotate3D(
            { x: Math.cos(ang) * (rad / factor), y: 126, z: Math.sin(ang) * (rad / factor) },
            stateRef.current.camX,
            stateRef.current.camY
          );
          const pr = project(pt);
          if (a === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        }
        ctx.closePath();
        ctx.stroke();
      });
      ctx.restore();

      // 3D Spine Path (inactive track + illuminated active trail)
      for (let i = 0; i < splineSamples.length - 1; i++) {
        const s0 = splineSamples[i];
        const s1 = splineSamples[i + 1];
        const p0 = project(
          rotate3D(s0.pos, stateRef.current.camX, stateRef.current.camY)
        );
        const p1 = project(
          rotate3D(s1.pos, stateRef.current.camX, stateRef.current.camY)
        );

        const isLit = s0.t <= stateRef.current.progress;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineWidth = isLit ? 3.2 * p0.scale * factor : 1.6 * p0.scale * factor;
        ctx.strokeStyle = isLit
          ? "rgba(4, 120, 87, 0.72)"
          : "rgba(10, 34, 28, 0.14)";
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Depth-sort milestone nodes + traveling orb
      const renderables = STAGES.map((st, idx) => {
        const rot = rotate3D(
          st.pos,
          stateRef.current.camX,
          stateRef.current.camY
        );
        const pr = project(rot);
        return { kind: "stage", idx, st, rot, pr };
      });

      renderables.push({
        kind: "traveler",
        rot: travelerRot,
        pr: travelerProj,
      });

      renderables.sort((a, b) => b.rot.z - a.rot.z);

      renderables.forEach((item) => {
        if (item.kind === "traveler") {
          const { pr } = item;
          const pulse = 1 + Math.sin(tick * 6) * 0.14;
          const halo = ctx.createRadialGradient(
            pr.x,
            pr.y,
            2 * factor,
            pr.x,
            pr.y,
            22 * pr.scale * pulse * factor
          );
          halo.addColorStop(0, "rgba(255, 255, 255, 0.98)");
          halo.addColorStop(0.35, "rgba(16, 185, 129, 0.75)");
          halo.addColorStop(1, "rgba(16, 185, 129, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(pr.x, pr.y, 22 * pr.scale * pulse * factor, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#1569a9";
          ctx.beginPath();
          ctx.arc(pr.x, pr.y, 6.5 * pr.scale * factor, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 1.8 * factor;
          ctx.stroke();
          return;
        }

        const { idx, st, rot, pr } = item;
        const distToTraveler = Math.abs(stateRef.current.progress - idx);
        const isActive = distToTraveler < 0.48;
        const isPassed = idx < stateRef.current.progress;
        const depthAlpha = Math.max(0.45, Math.min(1, 0.85 - rot.z / (260 * factor)));

        ctx.save();
        ctx.globalAlpha = depthAlpha;

        if (isActive) {
          const ringR = (20 + Math.sin(tick * 5) * 4) * pr.scale * factor;
          ctx.strokeStyle = "rgba(4, 120, 87, 0.35)";
          ctx.lineWidth = 1.6 * factor;
          ctx.beginPath();
          ctx.ellipse(
            pr.x,
            pr.y + 12 * pr.scale * factor,
            ringR,
            ringR * 0.42,
            0,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        }

        const fontSize = Math.max(9, Math.round((isActive ? 12 : 10.5) * pr.scale * factor));
        ctx.font = `600 ${fontSize}px "Spline Sans Mono", monospace, sans-serif`;
        const textW = ctx.measureText(st.short).width;
        const padX = (isActive ? 12 : 9) * pr.scale * factor;
        const boxW = textW + padX * 2;
        const boxH = (isActive ? 27 : 22) * pr.scale * factor;
        const bx = pr.x - boxW / 2;
        const by = pr.y - boxH / 2;
        const rad = boxH / 2;

        ctx.shadowColor = isActive
          ? "rgba(4, 120, 87, 0.28)"
          : "rgba(10, 34, 28, 0.08)";
        ctx.shadowBlur = (isActive ? 14 : 7) * factor;
        ctx.shadowOffsetY = 3 * factor;

        ctx.fillStyle = isActive ? "#0A221C" : isPassed ? st.bg : "#FFFFFF";
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(bx, by, boxW, boxH, rad);
        } else {
          ctx.rect(bx, by, boxW, boxH);
        }
        ctx.fill();

        ctx.shadowColor = "transparent";
        ctx.strokeStyle = isActive
          ? "#10B981"
          : isPassed
          ? st.color
          : "rgba(10, 34, 28, 0.16)";
        ctx.lineWidth = isActive ? 1.6 : 1;
        ctx.stroke();

        ctx.fillStyle = isActive ? "#FFFFFF" : "#0A221C";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(st.short, pr.x, pr.y + 0.5);

        ctx.restore();
      });

      animRef.current = requestAnimationFrame(render);
    }

    render();

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
    };
  }, [onStageChange]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full max-w-[440px] aspect-[440/380] cursor-grab active:cursor-grabbing block mx-auto"
      style={{ touchAction: "none" }}
    />
  );
}
