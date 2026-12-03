"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { TIERS } from "@/gamification/gamificationConfig";
import { useProgress } from "@/gamification/ProgressProvider";
import { useI18n } from "@/i18n/I18nProvider";
import { formatGamificationText } from "@/i18n/gamificationStrings";
import { playGemPickupTone, playSfx } from "@/utils/soundEffects";

type WeaponKey = "orbitals" | "lightning" | "nova" | "magnet";
const WEAPON_KEYS: WeaponKey[] = ["orbitals", "lightning", "nova", "magnet"];
const WEAPON_ICONS: Record<WeaponKey, string> = {
  orbitals: "🌀",
  lightning: "⚡",
  nova: "💥",
  magnet: "🧲",
};

interface HordeEnemy {
  x: number;
  y: number;
  r: number;
  color: string;
  hp: number;
  speed: number;
}

interface HordeGem {
  x: number;
  y: number;
  c: string;
  magnetized: boolean;
}

interface HordeFx {
  type: "ring" | "bolt";
  x?: number;
  y?: number;
  r?: number;
  maxR?: number;
  c?: string;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  life: number;
}

export function HordeArenaModal() {
  const { locale } = useI18n();
  const {
    hordeOpen,
    closeHordeModal,
    tierIndex,
    dailyXp,
    actions,
    completeHordeMatch,
  } = useProgress();

  const ft = useCallback(
    (k: string, v?: Record<string, string | number>) =>
      formatGamificationText(locale, k, v),
    [locale]
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hud, setHud] = useState({
    timeLeft: 35.0,
    score: 0,
    mass: 18,
    xpPct: 0,
    weapons: { orbitals: 1, lightning: 0, nova: 0, magnet: 0 } as Record<
      WeaponKey,
      number
    >,
  });
  const [upgradePicks, setUpgradePicks] = useState<WeaponKey[] | null>(null);
  const [result, setResult] = useState<{
    score: number;
    gems: number;
    swallowed: number;
    xpGain: number;
    isRecord: boolean;
  } | null>(null);

  const gameRef = useRef<{
    running: boolean;
    paused: boolean;
    finishing: boolean;
    timeLeft: number;
    lastTs: number;
    score: number;
    gemsCount: number;
    swallowed: number;
    nextUpgradeAt: number;
    upgradesTaken: number;
    powerMult: number;
    mouse: { x: number; y: number };
    player: {
      x: number;
      y: number;
      r: number;
      speed: number;
      invuln: number;
      orbitAngle: number;
    };
    weapons: Record<WeaponKey, number>;
    timers: { spawn: number; lightning: number; nova: number };
    enemies: HordeEnemy[];
    gems: HordeGem[];
    fx: HordeFx[];
  } | null>(null);

  const [matchKey, setMatchKey] = useState(0);

  useEffect(() => {
    if (!hordeOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeHordeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hordeOpen, closeHordeModal]);

  useEffect(() => {
    if (!hordeOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const startRadius = 18 + tierIndex * 2 + Math.min(10, Math.floor(dailyXp / 25));
    const powerMult = 1 + tierIndex * 0.12 + Math.min(0.6, actions * 0.05);

    const g = {
      running: true,
      paused: false,
      finishing: false,
      timeLeft: 35.0,
      lastTs: performance.now(),
      score: 0,
      gemsCount: 0,
      swallowed: 0,
      nextUpgradeAt: 10,
      upgradesTaken: 0,
      powerMult,
      mouse: { x: W / 2, y: H / 2 },
      player: {
        x: W / 2,
        y: H / 2,
        r: startRadius,
        speed: 3.8,
        invuln: 0,
        orbitAngle: 0,
      },
      weapons: {
        orbitals: 1,
        lightning: tierIndex >= 2 ? 1 : 0,
        nova: 0,
        magnet: 0,
      },
      timers: { spawn: 0, lightning: 0.4, nova: 1.0 },
      enemies: [] as HordeEnemy[],
      gems: [] as HordeGem[],
      fx: [] as HordeFx[],
    };

    gameRef.current = g;
    setUpgradePicks(null);
    setResult(null);
    playSfx("missao");

    let raf = 0;

    const spawnEnemy = () => {
      const side = Math.floor(Math.random() * 4);
      const x = side === 0 ? -20 : side === 1 ? W + 20 : Math.random() * W;
      const y = side === 2 ? -20 : side === 3 ? H + 20 : Math.random() * H;
      const roll = Math.random();
      const late = g.timeLeft < 10;
      const r =
        roll < 0.62
          ? 10 + Math.random() * 5
          : roll < 0.9
            ? 16 + Math.random() * 6
            : 26 + Math.random() * 6;
      const color = r < 15 ? "#22D3EE" : r < 23 ? "#F97316" : "#A855F7";
      const hp = Math.round(r * 1.4 * (late ? 1.2 : 1));
      g.enemies.push({
        x,
        y,
        r,
        color,
        hp,
        speed: (late ? 1.55 : 1.15) + Math.random() * 0.6,
      });
    };

    const killEnemy = (idx: number, swallowed: boolean) => {
      const e = g.enemies[idx];
      if (!e) return;
      g.score += Math.round(e.r * (swallowed ? 3 : 2));
      if (swallowed) g.swallowed += 1;
      const drops = e.r > 22 ? 3 : 1;
      for (let k = 0; k < drops; k++) {
        g.gems.push({
          x: e.x + (Math.random() - 0.5) * 14,
          y: e.y + (Math.random() - 0.5) * 14,
          c: e.r > 22 ? "#FACC15" : "#38BDF8",
          magnetized: false,
        });
      }
      g.fx.push({
        type: "ring",
        x: e.x,
        y: e.y,
        r: e.r,
        maxR: e.r * 2.2,
        c: e.color,
        life: 1,
      });
      g.enemies.splice(idx, 1);
    };

    const finishMatch = () => {
      if (g.finishing) return;
      g.finishing = true;
      g.gems.forEach((gm) => {
        gm.magnetized = true;
      });
      setTimeout(() => {
        if (!gameRef.current) return;
        g.running = false;
        const summary = completeHordeMatch(g.score, g.gemsCount, g.swallowed);
        setResult({
          score: g.score,
          gems: g.gemsCount,
          swallowed: g.swallowed,
          ...summary,
        });
        playSfx("conquista");
      }, 420);
    };

    let hudTick = 0;

    const step = (now: number) => {
      if (!g.running) return;
      const dt = Math.min(0.05, (now - g.lastTs) / 1000);
      g.lastTs = now;

      if (!g.paused) {
        if (!g.finishing) {
          g.timeLeft = Math.max(0, g.timeLeft - dt);
          if (g.timeLeft === 0) finishMatch();
        }

        const p = g.player;
        const moveSpeed = p.speed * (1 + g.weapons.magnet * 0.18);
        const dx = g.mouse.x - p.x;
        const dy = g.mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 4) {
          p.x += (dx / dist) * Math.min(dist, moveSpeed);
          p.y += (dy / dist) * Math.min(dist, moveSpeed);
        }
        p.x = Math.max(p.r, Math.min(W - p.r, p.x));
        p.y = Math.max(p.r, Math.min(H - p.r, p.y));
        p.invuln = Math.max(0, p.invuln - dt);

        if (!g.finishing) {
          g.timers.spawn -= dt;
          if (g.timers.spawn <= 0) {
            g.timers.spawn = g.timeLeft < 9 ? 0.16 : 0.34;
            if (g.enemies.length < 44) spawnEnemy();
          }
        }

        p.orbitAngle += dt * (3.2 + g.weapons.orbitals * 0.6);
        const bladeCount = 1 + g.weapons.orbitals * 2;
        const orbitDist = p.r + 22;
        const blades = Array.from({ length: bladeCount }, (_, i) => {
          const a = p.orbitAngle + (i * Math.PI * 2) / bladeCount;
          return {
            x: p.x + Math.cos(a) * orbitDist,
            y: p.y + Math.sin(a) * orbitDist,
          };
        });

        if (g.weapons.lightning > 0 && !g.finishing) {
          g.timers.lightning -= dt;
          if (g.timers.lightning <= 0 && g.enemies.length > 0) {
            g.timers.lightning = Math.max(0.45, 0.9 - g.weapons.lightning * 0.12);
            const targets = [...g.enemies]
              .sort(
                (a, b) =>
                  Math.hypot(a.x - p.x, a.y - p.y) -
                  Math.hypot(b.x - p.x, b.y - p.y)
              )
              .slice(0, 1 + g.weapons.lightning);
            targets.forEach((target) => {
              target.hp -= Math.round(28 * g.powerMult);
              g.fx.push({
                type: "bolt",
                x1: p.x,
                y1: p.y,
                x2: target.x,
                y2: target.y,
                life: 1,
              });
            });
          }
        }

        if (g.weapons.nova > 0 && !g.finishing) {
          g.timers.nova -= dt;
          if (g.timers.nova <= 0) {
            g.timers.nova = Math.max(0.95, 1.7 - g.weapons.nova * 0.2);
            const novaR = 95 + g.weapons.nova * 25;
            g.fx.push({
              type: "ring",
              x: p.x,
              y: p.y,
              r: p.r,
              maxR: novaR,
              c: "#E11D48",
              life: 1,
            });
            g.enemies.forEach((e) => {
              if (Math.hypot(e.x - p.x, e.y - p.y) <= novaR + e.r) {
                e.hp -= Math.round(22 * g.powerMult);
              }
            });
          }
        }

        for (let i = g.enemies.length - 1; i >= 0; i--) {
          const e = g.enemies[i];
          const ex = p.x - e.x;
          const ey = p.y - e.y;
          const ed = Math.max(1, Math.hypot(ex, ey));
          e.x += (ex / ed) * e.speed;
          e.y += (ey / ed) * e.speed;

          for (const bl of blades) {
            if (Math.hypot(bl.x - e.x, bl.y - e.y) < e.r + 10) {
              e.hp -= Math.round(16 * g.powerMult * dt * 12);
            }
          }
          if (e.hp <= 0) {
            killEnemy(i, false);
            continue;
          }

          if (ed < p.r + e.r) {
            if (e.r < p.r * 0.85) {
              p.r = Math.min(54, p.r + 0.55);
              killEnemy(i, true);
            } else if (p.invuln <= 0) {
              // Falha segura: nunca reduz XP real
              p.invuln = 0.75;
              p.r = Math.max(16, p.r - 1.5);
              e.x -= (ex / ed) * 26;
              e.y -= (ey / ed) * 26;
            }
          }
        }

        const pullRadius = 90 + p.r + g.weapons.magnet * 90;
        for (let i = g.gems.length - 1; i >= 0; i--) {
          const gm = g.gems[i];
          const gx = p.x - gm.x;
          const gy = p.y - gm.y;
          const gd = Math.hypot(gx, gy);
          if (gd < pullRadius) gm.magnetized = true;
          if (gm.magnetized) {
            if (gd < p.r + 8) {
              g.gemsCount += 1;
              g.score += 15;
              p.r = Math.min(54, p.r + 0.16);
              playGemPickupTone();
              g.gems.splice(i, 1);
              if (
                !g.finishing &&
                g.upgradesTaken < 2 &&
                g.gemsCount >= g.nextUpgradeAt
              ) {
                g.upgradesTaken += 1;
                g.nextUpgradeAt = 26;
                g.paused = true;
                const picks = [...WEAPON_KEYS]
                  .sort(() => Math.random() - 0.5)
                  .slice(0, 3);
                setUpgradePicks(picks);
                playSfx("level_up");
              }
              continue;
            }
            gm.x += (gx / gd) * 11;
            gm.y += (gy / gd) * 11;
          }
        }

        g.fx = g.fx.filter((f) => {
          f.life -= dt * 3.5;
          return f.life > 0;
        });

        hudTick += 1;
        if (hudTick % 4 === 0) {
          const prevGate = g.upgradesTaken === 0 ? 0 : 10;
          const span = Math.max(1, g.nextUpgradeAt - prevGate);
          const pct = Math.min(
            100,
            Math.round(((g.gemsCount - prevGate) / span) * 100)
          );
          setHud({
            timeLeft: g.timeLeft,
            score: g.score,
            mass: Math.round(g.player.r),
            xpPct: pct,
            weapons: { ...g.weapons },
          });
        }
      }

      // Render Canvas
      const tierColors = TIERS[tierIndex].colors;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(225, 29, 72, 0.16)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      for (const gm of g.gems) {
        ctx.save();
        ctx.fillStyle = gm.c;
        ctx.beginPath();
        ctx.moveTo(gm.x, gm.y - 6);
        ctx.lineTo(gm.x + 5, gm.y);
        ctx.lineTo(gm.x, gm.y + 6);
        ctx.lineTo(gm.x - 5, gm.y);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      for (const e of g.enemies) {
        ctx.save();
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
        if (e.r < g.player.r * 0.85) {
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.restore();
      }

      for (const f of g.fx) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, f.life);
        if (f.type === "ring" && f.x !== undefined && f.y !== undefined) {
          const curR = (f.r ?? 10) + ((f.maxR ?? 30) - (f.r ?? 10)) * (1 - f.life);
          ctx.strokeStyle = f.c ?? "#E11D48";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(f.x, f.y, curR, 0, Math.PI * 2);
          ctx.stroke();
        } else if (f.type === "bolt" && f.x1 !== undefined && f.x2 !== undefined) {
          ctx.strokeStyle = "#FDE047";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(f.x1, f.y1 ?? 0);
          ctx.lineTo(
            (f.x1 + f.x2) / 2 + (Math.random() - 0.5) * 18,
            ((f.y1 ?? 0) + (f.y2 ?? 0)) / 2 + (Math.random() - 0.5) * 18
          );
          ctx.lineTo(f.x2, f.y2 ?? 0);
          ctx.stroke();
        }
        ctx.restore();
      }

      const bladeCount = 1 + g.weapons.orbitals * 2;
      const orbitDist = g.player.r + 22;
      for (let i = 0; i < bladeCount; i++) {
        const a = g.player.orbitAngle + (i * Math.PI * 2) / bladeCount;
        const bx = g.player.x + Math.cos(a) * orbitDist;
        const by = g.player.y + Math.sin(a) * orbitDist;
        ctx.save();
        ctx.fillStyle = "#FDE047";
        ctx.font = "bold 16px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("✦", bx, by);
        ctx.restore();
      }

      const p = g.player;
      ctx.save();
      if (p.invuln > 0 && Math.floor(now / 80) % 2 === 0) ctx.globalAlpha = 0.45;
      const grad = ctx.createRadialGradient(
        p.x - p.r * 0.3,
        p.y - p.r * 0.3,
        4,
        p.x,
        p.y,
        p.r
      );
      grad.addColorStop(0, tierColors[2]);
      grad.addColorStop(1, tierColors[0]);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#0F172A";
      ctx.beginPath();
      ctx.arc(p.x - p.r * 0.25, p.y - p.r * 0.1, Math.max(2.5, p.r * 0.12), 0, Math.PI * 2);
      ctx.arc(p.x + p.r * 0.25, p.y - p.r * 0.1, Math.max(2.5, p.r * 0.12), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      g.running = false;
      gameRef.current = null;
    };
  }, [hordeOpen, matchKey, tierIndex, dailyXp, actions, completeHordeMatch]);

  if (!hordeOpen) return null;

  const updatePointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const g = gameRef.current;
    if (!canvas || !g) return;
    const rect = canvas.getBoundingClientRect();
    g.mouse.x = ((clientX - rect.left) / rect.width) * canvas.width;
    g.mouse.y = ((clientY - rect.top) / rect.height) * canvas.height;
  };

  const handlePickWeapon = (key: WeaponKey) => {
    const g = gameRef.current;
    if (!g) return;
    g.weapons[key] += 1;
    if (key === "magnet") {
      g.gems.forEach((gm) => {
        gm.magnetized = true;
      });
    }
    g.paused = false;
    g.lastTs = performance.now();
    setUpgradePicks(null);
    playGemPickupTone();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ft("hordeModalTitle")}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-rose-500/40 bg-slate-900 p-4 text-white shadow-2xl sm:p-5">
        {/* Header HUD */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
              {ft("hordeKicker")}
            </p>
            <h2 className="font-display tier-foil-title text-base sm:text-lg">
              {ft("hordeModalTitle")}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-[#E11D48] px-3 py-1 tabular-nums">
              ⏱ {hud.timeLeft.toFixed(1)}s
            </span>
            <span className="rounded-full bg-slate-800 px-3 py-1 tabular-nums">
              {ft("hordeScoreLbl", { n: hud.score })}
            </span>
            <span className="rounded-full bg-slate-800 px-3 py-1 tabular-nums">
              {ft("hordeMassLbl", { n: hud.mass })}
            </span>
            <button
              type="button"
              onClick={closeHordeModal}
              aria-label={ft("hordeQuit")}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Barra de Upgrade + Armas */}
        <div className="mb-2 flex items-center gap-2">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-amber-400 transition-all"
              style={{ width: `${hud.xpPct}%` }}
            />
          </div>
          <div className="flex gap-1 text-xs">
            {WEAPON_KEYS.filter((k) => hud.weapons[k] > 0).map((k) => (
              <span
                key={k}
                className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-bold"
              >
                {WEAPON_ICONS[k]} {hud.weapons[k]}
              </span>
            ))}
          </div>
        </div>

        {/* Canvas Arena */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-700">
          <canvas
            ref={canvasRef}
            width={640}
            height={380}
            onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
            onTouchMove={(e) => {
              const t = e.touches[0];
              if (t) updatePointer(t.clientX, t.clientY);
            }}
            className="block h-auto w-full touch-none select-none bg-slate-950"
          />

          {/* Overlay Escolha de Armas */}
          {upgradePicks && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/85 p-4 text-center backdrop-blur-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                {ft("hordeUpKicker")}
              </p>
              <h3 className="font-display tier-foil-title mt-1 text-lg text-white">
                {ft("hordeUpTitle")}
              </h3>
              <div className="mt-4 grid w-full max-w-lg grid-cols-1 gap-2.5 sm:grid-cols-3">
                {upgradePicks.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handlePickWeapon(key)}
                    className="flex flex-col items-center gap-1 rounded-2xl border border-rose-500/40 bg-slate-900 p-3 text-center transition-transform hover:scale-105 hover:border-amber-400"
                  >
                    <span className="text-2xl">{WEAPON_ICONS[key]}</span>
                    <strong className="text-xs font-extrabold text-white">
                      {ft(`w_${key}_t`)} (Nv.{hud.weapons[key] + 1})
                    </strong>
                    <span className="text-[11px] text-slate-300">
                      {ft(`w_${key}_d`)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Overlay Resultado */}
          {result && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 p-5 text-center backdrop-blur-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                {result.isRecord ? ft("hordeEndRecord") : ft("hordeEndFree")}
              </p>
              <h3 className="font-display tier-foil-title mt-1 text-xl text-white">
                {ft("hordeEndWin")}
              </h3>
              <p className="mt-2 text-xs font-semibold text-emerald-300 sm:text-sm">
                {result.xpGain > 0
                  ? ft("hordeEndBonus", { xp: result.xpGain })
                  : ft("hordeEndNoBonus")}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-slate-800 px-3 py-1">
                  {ft("hordeStatScore", { n: result.score })}
                </span>
                <span className="rounded-full bg-slate-800 px-3 py-1">
                  {ft("hordeStatGems", { n: result.gems })}
                </span>
                <span className="rounded-full bg-slate-800 px-3 py-1">
                  {ft("hordeStatSwallow", { n: result.swallowed })}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMatchKey((k) => k + 1)}
                  className="rounded-full bg-[#E11D48] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#BE123C]"
                >
                  {ft("hordeReplay")}
                </button>
                <button
                  type="button"
                  onClick={closeHordeModal}
                  className="rounded-full bg-slate-800 px-5 py-2.5 text-xs font-extrabold text-slate-200 hover:bg-slate-700"
                >
                  {ft("hordeDone")}
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="mt-2 text-center text-[11px] text-slate-400">
          {ft("hordeHint")}
        </p>
      </div>
    </div>
  );
}
