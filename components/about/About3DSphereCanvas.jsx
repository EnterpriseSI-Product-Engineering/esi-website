"use client";

import React, { useRef, useEffect } from "react";

export default function About3DSphereCanvas({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(
      typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1,
      2
    );
    const W = 480;
    const H = 460;

    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let isRevolving = true;
    let rotY = 0;
    let rotX = 0.24;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let animationFrameId = null;

    const onPointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.008;
      rotX = Math.max(-0.9, Math.min(0.9, rotX + dy * 0.008));
    };

    const onPointerUp = (e) => {
      isDragging = false;
      try {
        if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch {}
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    function rotate3D(p, ax, ay) {
      // Y-axis
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;
      const y1 = p.y;

      // X-axis
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y1 * cosX - z1 * sinX;
      const z2 = y1 * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    }

    function project(p) {
      const fov = 500;
      const scale = fov / (fov + p.z + 50);
      return {
        x: W / 2 + p.x * scale,
        y: H / 2 + p.y * scale,
        z: p.z,
        scale,
      };
    }

    // Build Sphere Wireframe (Latitude + Longitude rings)
    const R = 112;
    const latRings = [];
    [-0.65, -0.32, 0, 0.32, 0.65].forEach((latFrac) => {
      const y = Math.sin(latFrac * Math.PI * 0.5) * R;
      const r = Math.cos(latFrac * Math.PI * 0.5) * R;
      const pts = [];
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        pts.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r });
      }
      latRings.push(pts);
    });

    const lonRings = [];
    for (let m = 0; m < 6; m++) {
      const lon = (m / 6) * Math.PI;
      const pts = [];
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        pts.push({
          x: Math.cos(a) * R * Math.cos(lon),
          y: Math.sin(a) * R,
          z: Math.cos(a) * R * Math.sin(lon),
        });
      }
      lonRings.push(pts);
    }

    // Orbiting Domain Labels revolving around the sphere on 3D spherical shells
    const orbitingLabels = [
      { text: "AI", r: 168, lat: 0.15, lon: 0.0, speed: 1.0, color: "#005D42", bg: "#ECFDF5" },
      { text: "FDE", r: 170, lat: -0.25, lon: 1.25, speed: 1.0, color: "#005D42", bg: "#D1FAE5" },
      { text: "SDE", r: 164, lat: 0.45, lon: 2.35, speed: 1.0, color: "#0051D5", bg: "#EFF6FF" },
      { text: "Testing", r: 168, lat: -0.42, lon: 3.45, speed: 1.0, color: "#0051D5", bg: "#EFF6FF" },
      { text: "EdTech", r: 172, lat: 0.22, lon: 4.45, speed: 1.0, color: "#005D42", bg: "#ECFDF5" },
      { text: "Agents", r: 162, lat: -0.1, lon: 5.35, speed: 1.0, color: "#047857", bg: "#F0FDFA" },
      { text: "Evals", r: 158, lat: 0.65, lon: 0.85, speed: 1.2, color: "#0B1F1A", bg: "#FFFFFF" },
      { text: "LLMs", r: 158, lat: -0.65, lon: 2.85, speed: 1.2, color: "#005D42", bg: "#FFFFFF" },
    ];

    let tick = 0;

    function render() {
      tick += 0.016;
      if (isRevolving && !isDragging) {
        rotY += 0.0085;
        rotX = 0.22 + Math.sin(tick * 0.5) * 0.12;
      }

      ctx.clearRect(0, 0, W, H);

      // Soft glowing sphere core
      const sphereGlow = ctx.createRadialGradient(
        W / 2 - 18,
        H / 2 - 22,
        12,
        W / 2,
        H / 2,
        R * 1.15
      );
      sphereGlow.addColorStop(0, "rgba(255, 255, 255, 0.96)");
      sphereGlow.addColorStop(0.45, "rgba(16, 185, 129, 0.18)");
      sphereGlow.addColorStop(0.85, "rgba(0, 81, 213, 0.10)");
      sphereGlow.addColorStop(1, "rgba(249, 247, 239, 0)");
      ctx.fillStyle = sphereGlow;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, R * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Draw translucent sphere body
      const bodyGrad = ctx.createRadialGradient(
        W / 2 - 24,
        H / 2 - 28,
        10,
        W / 2,
        H / 2,
        R
      );
      bodyGrad.addColorStop(0, "rgba(255, 255, 255, 0.88)");
      bodyGrad.addColorStop(0.6, "rgba(209, 250, 229, 0.42)");
      bodyGrad.addColorStop(1, "rgba(0, 93, 66, 0.14)");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, R, 0, Math.PI * 2);
      ctx.fill();

      // Draw Latitude & Longitude Sphere Wireframe
      function drawWire(ringPts, color) {
        ctx.beginPath();
        ringPts.forEach((pt, idx) => {
          const rp = rotate3D(pt, rotX, rotY);
          const pr = project(rp);
          if (idx === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        });
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      latRings.forEach((r) => drawWire(r, "rgba(0, 93, 66, 0.16)"));
      lonRings.forEach((r) => drawWire(r, "rgba(0, 81, 213, 0.12)"));

      // Compute & depth-sort orbiting labels
      const projectedLabels = orbitingLabels
        .map((item) => {
          const lon = item.lon + rotY * item.speed;
          const p0 = {
            x: Math.cos(item.lat) * Math.cos(lon) * item.r,
            y: Math.sin(item.lat) * item.r,
            z: Math.cos(item.lat) * Math.sin(lon) * item.r,
          };
          const rotated = rotate3D(p0, rotX, 0);
          const pr = project(rotated);
          return { ...item, rot: rotated, pr };
        })
        .sort((a, b) => b.rot.z - a.rot.z);

      // Draw back-half labels, then sphere rim highlight, then front-half labels
      function drawLabel(node) {
        const depthAlpha = Math.max(0.32, Math.min(1, 0.78 - node.rot.z / 240));
        ctx.save();
        ctx.globalAlpha = depthAlpha;

        const fontSize = Math.round(11 * node.pr.scale);
        ctx.font = `600 ${fontSize}px "Spline Sans Mono", monospace, sans-serif`;
        const textW = ctx.measureText(node.text).width;
        const padX = 10 * node.pr.scale;
        const boxW = textW + padX * 2;
        const boxH = 24 * node.pr.scale;
        const bx = node.pr.x - boxW / 2;
        const by = node.pr.y - boxH / 2;
        const rad = boxH / 2;

        ctx.shadowColor = "rgba(11, 31, 26, 0.09)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 3;
        ctx.fillStyle = node.bg;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(bx, by, boxW, boxH, rad);
        } else {
          ctx.rect(bx, by, boxW, boxH);
        }
        ctx.fill();

        ctx.shadowColor = "transparent";
        ctx.strokeStyle = node.color;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.fillStyle = "#0B1F1A";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.text, node.pr.x, node.pr.y + 0.5);
        ctx.restore();
      }

      projectedLabels.filter((n) => n.rot.z > 0).forEach(drawLabel);

      // Subtle crisp sphere rim
      ctx.strokeStyle = "rgba(0, 93, 66, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, R, 0, Math.PI * 2);
      ctx.stroke();

      projectedLabels.filter((n) => n.rot.z <= 0).forEach(drawLabel);

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <div className={`flex items-center justify-center w-full select-none ${className}`}>
      <canvas
        ref={canvasRef}
        width={480}
        height={460}
        className="h-[380px] sm:h-[440px] w-full max-w-[480px] cursor-grab active:cursor-grabbing touch-none"
        title="Interactive 3D Sphere - Click & drag to rotate"
      />
    </div>
  );
}
