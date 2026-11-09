"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useHeritage } from "@/context/HeritageContext";
import { ArtifactObject } from "@/types/heritage";
import { Camera, Compass, Flame, MapPin, Sun, Trophy } from "lucide-react";

export function SpatialExplorerSection() {
  const router = useRouter();
  const {
    provinces,
    activeProvince,
    selectProvince,
    selectedCharacter,
    discoveredArtifacts,
    openArtifactModal,
    lowSpecMode,
  } = useHeritage();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const miniCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [cameraMode, setCameraMode] = useState<"third-person" | "first-person">(
    "third-person"
  );
  const [isNightMode, setIsNightMode] = useState<boolean>(true);
  const [nearestArtifact, setNearestArtifact] = useState<ArtifactObject | null>(
    null
  );

  // Mutable ref for 60fps animation state without triggering React re-renders every frame
  const engineRef = useRef({
    player: {
      x: 0.5,
      y: 0.84,
      targetX: null as number | null,
      targetY: null as number | null,
      speed: 0.0042,
      walkCycle: 0,
    },
    keys: {} as Record<string, boolean>,
    particles: Array.from({ length: 36 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.0005,
      vy: -0.0003 - Math.random() * 0.0006,
      alpha: 0.3 + Math.random() * 0.6,
    })),
    nearestId: null as string | null,
  });

  // Reset player position when switching province
  useEffect(() => {
    engineRef.current.player.x = 0.5;
    engineRef.current.player.y = 0.84;
    engineRef.current.player.targetX = null;
    engineRef.current.player.targetY = null;
  }, [activeProvince.id]);

  // Keyboard listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      engineRef.current.keys[k] = true;
      if (k === "e" && nearestArtifact) {
        openArtifactModal(nearestArtifact, activeProvince);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      engineRef.current.keys[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [nearestArtifact, activeProvince, openArtifactModal]);

  // Main Canvas 60FPS Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const miniCanvas = miniCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const miniCtx = miniCanvas ? miniCanvas.getContext("2d") : null;
    if (!ctx) return;

    let animId: number;

    const handleResize = () => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width || 1000;
      canvas.height = rect.height || 600;
      if (miniCanvas) {
        miniCanvas.width = 140;
        miniCanvas.height = 100;
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const renderFrame = () => {
      const state = engineRef.current;
      const p = state.player;
      const keys = state.keys;

      // 1. Physics & Movement
      let dx = 0;
      let dy = 0;
      if (keys["w"] || keys["arrowup"] || keys["up"]) dy -= 1;
      if (keys["s"] || keys["arrowdown"] || keys["down"]) dy += 1;
      if (keys["a"] || keys["arrowleft"] || keys["left"]) dx -= 1;
      if (keys["d"] || keys["arrowright"] || keys["right"]) dx += 1;

      if (dx !== 0 || dy !== 0) {
        p.targetX = null;
        p.targetY = null;
        const len = Math.hypot(dx, dy);
        p.x += (dx / len) * p.speed;
        p.y += (dy / len) * p.speed;
        p.walkCycle += 0.18;
      } else if (p.targetX !== null && p.targetY !== null) {
        const tx = p.targetX - p.x;
        const ty = p.targetY - p.y;
        const dist = Math.hypot(tx, ty);
        if (dist > 0.008) {
          p.x += (tx / dist) * p.speed * 1.15;
          p.y += (ty / dist) * p.speed * 1.15;
          p.walkCycle += 0.18;
        } else {
          p.targetX = null;
          p.targetY = null;
        }
      }

      p.x = Math.max(0.08, Math.min(0.92, p.x));
      p.y = Math.max(0.36, Math.min(0.9, p.y));

      // 2. Proximity Check
      let closest: ArtifactObject | null = null;
      let minDist = 0.11;
      for (const obj of activeProvince.objects) {
        const d = Math.hypot(p.x - obj.pos.x, p.y - obj.pos.y);
        if (d < minDist) {
          minDist = d;
          closest = obj;
        }
      }
      if ((closest?.id || null) !== state.nearestId) {
        state.nearestId = closest?.id || null;
        setNearestArtifact(closest);
      }

      // 3. Draw Scene
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const camOffsetX =
        cameraMode === "first-person" ? (0.5 - p.x) * w * 0.35 : 0;
      const camOffsetY =
        cameraMode === "first-person" ? (0.65 - p.y) * h * 0.22 : 0;

      ctx.save();
      ctx.translate(camOffsetX, camOffsetY);

      // Sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.45);
      if (isNightMode) {
        skyGrad.addColorStop(0, activeProvince.themeColors.skyTop);
        skyGrad.addColorStop(1, activeProvince.themeColors.skyBottom);
      } else {
        skyGrad.addColorStop(0, "#3b6998");
        skyGrad.addColorStop(1, "#dfbe85");
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(-w * 0.5, -h * 0.5, w * 2, h * 0.95);

      // Distant Mountain Silhouette
      ctx.fillStyle = isNightMode
        ? "rgba(18, 14, 12, 0.85)"
        : "rgba(55, 75, 68, 0.65)";
      ctx.beginPath();
      ctx.moveTo(-w * 0.2, h * 0.42);
      ctx.quadraticCurveTo(w * 0.15, h * 0.22, w * 0.38, h * 0.38);
      ctx.quadraticCurveTo(w * 0.65, h * 0.18, w * 0.88, h * 0.36);
      ctx.quadraticCurveTo(w * 1.05, h * 0.26, w * 1.2, h * 0.42);
      ctx.lineTo(w * 1.2, h * 0.5);
      ctx.lineTo(-w * 0.2, h * 0.5);
      ctx.closePath();
      ctx.fill();

      // Ground
      const groundGrad = ctx.createLinearGradient(0, h * 0.38, 0, h);
      groundGrad.addColorStop(0, activeProvince.themeColors.ground);
      groundGrad.addColorStop(1, "#0d0b09");
      ctx.fillStyle = groundGrad;
      ctx.fillRect(-w * 0.5, h * 0.38, w * 2, h);

      // Perspective Courtyard Rings
      ctx.strokeStyle = "rgba(224, 178, 82, 0.16)";
      ctx.lineWidth = 1.5;
      [0.16, 0.28, 0.39].forEach((radiusRatio) => {
        ctx.beginPath();
        ctx.ellipse(
          w * 0.5,
          h * 0.64,
          w * radiusRatio,
          h * radiusRatio * 0.48,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      });

      // Architectural Landmark Silhouette
      const cx = w * 0.5;
      const baseY = h * 0.41;
      ctx.strokeStyle = "#f6d586";
      ctx.lineWidth = 2;
      if (activeProvince.architectureType.includes("nha-rong")) {
        ctx.fillStyle = "#5c3818";
        ctx.beginPath();
        ctx.moveTo(cx - 75, baseY);
        ctx.lineTo(cx - 42, baseY - 125);
        ctx.lineTo(cx + 42, baseY - 125);
        ctx.lineTo(cx + 75, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#3a2210";
        ctx.fillRect(cx - 58, baseY, 116, 24);
      } else if (activeProvince.architectureType.includes("thap-cham")) {
        ctx.fillStyle = "#9e2d1b";
        ctx.fillRect(cx - 52, baseY - 65, 104, 80);
        ctx.strokeRect(cx - 52, baseY - 65, 104, 80);
        ctx.fillRect(cx - 36, baseY - 102, 72, 37);
        ctx.strokeRect(cx - 36, baseY - 102, 72, 37);
      } else {
        ctx.fillStyle = "#7a2318";
        ctx.beginPath();
        ctx.moveTo(cx - 110, baseY - 32);
        ctx.quadraticCurveTo(cx, baseY - 88, cx + 110, baseY - 32);
        ctx.lineTo(cx + 85, baseY);
        ctx.lineTo(cx - 85, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Central Bonfire Light
      const fireX = w * 0.5;
      const fireY = h * 0.62;
      const flicker = Math.sin(Date.now() * 0.008) * 6;
      const fireGlow = ctx.createRadialGradient(
        fireX,
        fireY,
        4,
        fireX,
        fireY,
        120 + flicker
      );
      fireGlow.addColorStop(0, "rgba(255, 190, 82, 0.42)");
      fireGlow.addColorStop(0.5, "rgba(201, 59, 43, 0.14)");
      fireGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = fireGlow;
      ctx.beginPath();
      ctx.arc(fireX, fireY, 125, 0, Math.PI * 2);
      ctx.fill();

      // Interactive Hotspots
      activeProvince.objects.forEach((obj) => {
        const ox = obj.pos.x * w;
        const oy = obj.pos.y * h;
        const isNear = state.nearestId === obj.id;
        const isDiscovered = discoveredArtifacts.includes(obj.id);
        const pulse = Math.sin(Date.now() * 0.005) * 4;

        ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
        ctx.beginPath();
        ctx.ellipse(ox, oy + 18, 28, 11, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isNear
          ? "#f6d586"
          : isDiscovered
          ? "#4cb59c"
          : "rgba(224, 178, 82, 0.65)";
        ctx.lineWidth = isNear ? 3 : 2;
        ctx.beginPath();
        ctx.ellipse(
          ox,
          oy + 16,
          26 + (isNear ? pulse : 0),
          10 + (isNear ? pulse * 0.4 : 0),
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        const floatY = oy - 6 + Math.sin(Date.now() * 0.004 + ox) * 3.5;
        ctx.fillStyle = isNear
          ? "rgba(201, 59, 43, 0.92)"
          : "rgba(24, 19, 16, 0.88)";
        ctx.beginPath();
        ctx.arc(ox, floatY, isNear ? 24 : 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isNear
          ? "#fff3d1"
          : isDiscovered
          ? "#4cb59c"
          : "#e0b252";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.font = `${isNear ? "21px" : "18px"} sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(obj.icon, ox, floatY);

        ctx.font = "600 12px sans-serif";
        const labelWidth = ctx.measureText(obj.name).width + 16;
        ctx.fillStyle = "rgba(12, 10, 9, 0.84)";
        ctx.fillRect(ox - labelWidth / 2, oy + 26, labelWidth, 20);
        ctx.strokeStyle = isDiscovered
          ? "#2d8a74"
          : "rgba(224, 178, 82, 0.45)";
        ctx.lineWidth = 1;
        ctx.strokeRect(ox - labelWidth / 2, oy + 26, labelWidth, 20);

        ctx.fillStyle = isNear ? "#f6d586" : "#fbf7f0";
        ctx.fillText(obj.name, ox, oy + 36);
      });

      // Player Avatar in Third-Person Mode
      if (cameraMode === "third-person") {
        const px = p.x * w;
        const py = p.y * h;
        const bob = Math.sin(p.walkCycle) * 3;

        ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
        ctx.beginPath();
        ctx.ellipse(px, py + 16, 18, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#f6d586";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(px, py + 16, 22, 9, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = selectedCharacter.primaryColor;
        ctx.beginPath();
        ctx.roundRect(px - 12, py - 18 + bob, 24, 28, 6);
        ctx.fill();
        ctx.strokeStyle = selectedCharacter.accentColor;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = selectedCharacter.accentColor;
        ctx.fillRect(px - 12, py - 4 + bob, 24, 4);

        ctx.fillStyle = selectedCharacter.skinColor;
        ctx.beginPath();
        ctx.arc(px, py - 28 + bob, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "700 11px sans-serif";
        ctx.fillStyle = "#f6d586";
        ctx.textAlign = "center";
        ctx.fillText("Bạn (Nhân vật)", px, py - 45 + bob);
      }

      // Golden Fireflies
      if (!lowSpecMode) {
        state.particles.forEach((pt) => {
          pt.x += pt.vx;
          pt.y += pt.vy;
          if (pt.y < 0.05) pt.y = 0.95;
          if (pt.x < 0.05) pt.x = 0.95;
          if (pt.x > 0.95) pt.x = 0.05;

          ctx.fillStyle = `rgba(246, 213, 134, ${pt.alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x * w, pt.y * h, pt.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      ctx.restore();

      // Minimap Radar
      if (miniCtx && miniCanvas) {
        const mw = miniCanvas.width;
        const mh = miniCanvas.height;
        miniCtx.clearRect(0, 0, mw, mh);
        miniCtx.fillStyle = "rgba(14, 12, 10, 0.9)";
        miniCtx.fillRect(0, 0, mw, mh);

        activeProvince.objects.forEach((obj) => {
          miniCtx.fillStyle = discoveredArtifacts.includes(obj.id)
            ? "#4cb59c"
            : "#e0b252";
          miniCtx.beginPath();
          miniCtx.arc(obj.pos.x * mw, obj.pos.y * mh, 3.5, 0, Math.PI * 2);
          miniCtx.fill();
        });

        miniCtx.fillStyle = "#ff5252";
        miniCtx.beginPath();
        miniCtx.arc(p.x * mw, p.y * mh, 4.5, 0, Math.PI * 2);
        miniCtx.fill();
        miniCtx.strokeStyle = "#fff";
        miniCtx.lineWidth = 1.5;
        miniCtx.stroke();
      }

      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [
    activeProvince,
    cameraMode,
    isNightMode,
    selectedCharacter,
    discoveredArtifacts,
    lowSpecMode,
  ]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = (e.clientX - rect.left) / rect.width;
    const clickY = (e.clientY - rect.top) / rect.height;

    for (const obj of activeProvince.objects) {
      if (Math.hypot(clickX - obj.pos.x, clickY - obj.pos.y) < 0.065) {
        engineRef.current.player.targetX = obj.pos.x;
        engineRef.current.player.targetY = Math.min(0.88, obj.pos.y + 0.06);
        openArtifactModal(obj, activeProvince);
        return;
      }
    }

    engineRef.current.player.targetX = Math.max(0.1, Math.min(0.9, clickX));
    engineRef.current.player.targetY = Math.max(0.38, Math.min(0.9, clickY));
  };

  const setDpadKey = (dir: string, pressed: boolean) => {
    engineRef.current.keys[dir] = pressed;
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>Địa phương:</span>
          </span>
          <select
            value={activeProvince.id}
            onChange={(e) => selectProvince(e.target.value, false)}
            className="bg-slate-950 text-amber-300 border border-white/15 rounded-xl px-3 py-2 text-xs md:text-sm font-bold cursor-pointer focus:outline-none focus:border-amber-400 shadow-sm"
          >
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.order}. {p.name} – {p.spaceTitle}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              setCameraMode((prev) =>
                prev === "third-person" ? "first-person" : "third-person"
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white/5 border border-white/10 text-slate-200 hover:border-amber-400/40 hover:bg-white/10 transition"
          >
            <Camera className="w-3.5 h-3.5 text-amber-300" />
            <span>
              {cameraMode === "third-person"
                ? "Góc nhìn thứ 3"
                : "Góc nhìn thứ 1"}
            </span>
          </button>

          <button
            onClick={() => setIsNightMode((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white/5 border border-white/10 text-slate-200 hover:border-amber-400/40 hover:bg-white/10 transition"
          >
            {isNightMode ? (
              <>
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>Đêm lửa thiêng</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-300" />
                <span>Ban ngày</span>
              </>
            )}
          </button>

          <button
            onClick={() => router.push("/nhiem-vu")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 shadow transition"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Làm nhiệm vụ</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Spatial Stage */}
      <div className="relative w-full h-[540px] md:h-[600px] rounded-3xl overflow-hidden border-2 border-dongson/50 shadow-2xl bg-lacquer-950 select-none">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="w-full h-full block cursor-grab active:cursor-grabbing"
        />

        {/* HUD Top Left */}
        <div className="absolute top-4 left-4 z-10 bg-lacquer-950/90 border border-dongson/40 rounded-xl p-3.5 max-w-sm backdrop-blur-md">
          <div className="text-[10px] uppercase tracking-widest text-dongson font-bold">
            {activeProvince.name} • {activeProvince.subRegion}
          </div>
          <h3 className="font-display text-xl font-bold text-stone-100 leading-tight my-1">
            {activeProvince.spaceTitle}
          </h3>
          <p className="text-xs text-jade-light">
            🎯 Nhiệm vụ: {activeProvince.questHint}
          </p>
        </div>

        {/* HUD Top Right: Minimap */}
        <div className="absolute top-4 right-4 z-10 w-36 h-28 bg-lacquer-950/90 border border-dongson/40 rounded-xl p-1.5">
          <canvas ref={miniCanvasRef} className="w-full h-full rounded-lg" />
        </div>

        {/* Proximity Interaction Prompt */}
        {nearestArtifact && (
          <button
            onClick={() => openArtifactModal(nearestArtifact, activeProvince)}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 bg-lacquer-900/95 border-2 border-dongson-light rounded-full px-6 py-2.5 flex items-center gap-3 shadow-2xl hover:scale-105 transition"
          >
            <span className="bg-dongson text-lacquer-950 font-extrabold text-xs px-2.5 py-1 rounded">
              Phím E / Chạm
            </span>
            <div className="text-left">
              <span className="block text-[10px] uppercase tracking-wider text-dongson font-bold">
                Chạm vào hiện vật – Di sản thức tỉnh
              </span>
              <span className="block text-sm font-bold text-white">
                {nearestArtifact.icon} {nearestArtifact.name}
              </span>
            </div>
          </button>
        )}

        {/* HUD Bottom Controls & Mobile Touch D-Pad */}
        <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between pointer-events-none">
          <div className="bg-lacquer-950/90 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-300 hidden sm:flex flex-wrap gap-4 pointer-events-auto">
            <span>
              <kbd className="px-1.5 py-0.5 bg-lacquer-800 border border-dongson/40 rounded text-dongson-light">
                WASD
              </kbd>{" "}
              / Phím mũi tên: Di chuyển
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 bg-lacquer-800 border border-dongson/40 rounded text-dongson-light">
                Chuột / Chạm
              </kbd>{" "}
              Đi tới hiện vật
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 bg-lacquer-800 border border-dongson/40 rounded text-dongson-light">
                Phím E
              </kbd>{" "}
              Mở cửa sổ khám phá
            </span>
          </div>

          <div className="grid grid-cols-3 grid-rows-2 gap-1.5 pointer-events-auto ml-auto">
            <div />
            <button
              onMouseDown={() => setDpadKey("up", true)}
              onMouseUp={() => setDpadKey("up", false)}
              onTouchStart={() => setDpadKey("up", true)}
              onTouchEnd={() => setDpadKey("up", false)}
              className="w-10 h-10 rounded-lg bg-lacquer-950/90 border border-dongson/50 text-dongson-light font-bold active:bg-dongson active:text-lacquer-950"
            >
              ▲
            </button>
            <div />
            <button
              onMouseDown={() => setDpadKey("left", true)}
              onMouseUp={() => setDpadKey("left", false)}
              onTouchStart={() => setDpadKey("left", true)}
              onTouchEnd={() => setDpadKey("left", false)}
              className="w-10 h-10 rounded-lg bg-lacquer-950/90 border border-dongson/50 text-dongson-light font-bold active:bg-dongson active:text-lacquer-950"
            >
              ◀
            </button>
            <button
              onMouseDown={() => setDpadKey("down", true)}
              onMouseUp={() => setDpadKey("down", false)}
              onTouchStart={() => setDpadKey("down", true)}
              onTouchEnd={() => setDpadKey("down", false)}
              className="w-10 h-10 rounded-lg bg-lacquer-950/90 border border-dongson/50 text-dongson-light font-bold active:bg-dongson active:text-lacquer-950"
            >
              ▼
            </button>
            <button
              onMouseDown={() => setDpadKey("right", true)}
              onMouseUp={() => setDpadKey("right", false)}
              onTouchStart={() => setDpadKey("right", true)}
              onTouchEnd={() => setDpadKey("right", false)}
              className="w-10 h-10 rounded-lg bg-lacquer-950/90 border border-dongson/50 text-dongson-light font-bold active:bg-dongson active:text-lacquer-950"
            >
              ▶
            </button>
          </div>
        </div>
      </div>

      {/* Quick Hotspot Dock */}
      <div className="bg-lacquer-900 border border-stone-800 rounded-2xl p-4 space-y-3">
        <div>
          <h3 className="font-display text-xl font-bold text-dongson-light">
            Danh Mục Điểm Tương Tác Tại {activeProvince.name}
          </h3>
          <p className="text-xs text-stone-400">
            Nhấn trực tiếp vào từng đối tượng dưới đây hoặc điều khiển nhân vật lại gần trên sân lễ hội để mở bảng thông tin di sản.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {activeProvince.objects.map((obj) => {
            const isDone = discoveredArtifacts.includes(obj.id);
            return (
              <button
                key={obj.id}
                onClick={() => {
                  engineRef.current.player.targetX = obj.pos.x;
                  engineRef.current.player.targetY = Math.min(
                    0.88,
                    obj.pos.y + 0.06
                  );
                  openArtifactModal(obj, activeProvince);
                }}
                className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                  isDone
                    ? "bg-jade/10 border-jade/50 hover:border-jade-light"
                    : "bg-lacquer-800 border-stone-800 hover:border-dongson/50"
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-dongson/15 flex items-center justify-center text-xl shrink-0">
                  {obj.icon}
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs font-bold text-stone-100 truncate">
                    {obj.name}
                  </div>
                  <div
                    className={`text-[11px] ${
                      isDone ? "text-jade-light" : "text-stone-400"
                    }`}
                  >
                    {isDone ? "✓ Đã khám phá" : "Nhấn để khám phá"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
