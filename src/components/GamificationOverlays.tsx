"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  CARD_REWARDS,
  type CardRewardId,
  TIERS,
} from "@/gamification/gamificationConfig";
import { useProgress } from "@/gamification/ProgressProvider";
import { useI18n } from "@/i18n/I18nProvider";
import { formatGamificationText } from "@/i18n/gamificationStrings";
import { playGemPickupTone, playSfx } from "@/utils/soundEffects";
import { MascotSvg } from "./EvolvingAvatar";
import { HordeArenaModal } from "./HordeArenaModal";

interface FloatingPillItem {
  id: number;
  text: string;
  x: number;
  y: number;
  isFoil: boolean;
  isCrit: boolean;
}

interface ToastItem {
  id: number;
  msg: string;
}

interface FieldGem {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  magnetized: boolean;
  isMagnetOrb: boolean;
  color: string;
  size: number;
}

export function GamificationOverlays() {
  const { locale } = useI18n();
  const {
    tierIndex,
    cursorFx,
    activeAchievementIds,
    tierUpModal,
    closeTierUpModal,
    mysteryCardsOpen,
    closeMysteryCards,
    claimMysteryCard,
  } = useProgress();

  const ft = useCallback(
    (k: string, v?: Record<string, string | number>) =>
      formatGamificationText(locale, k, v),
    [locale]
  );

  const [pills, setPills] = useState<FloatingPillItem[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  const gemCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -200, y: -200, active: false });
  const fieldGemsRef = useRef<FieldGem[]>([]);
  const cursorLayerRef = useRef<HTMLDivElement | null>(null);
  const partyNodesRef = useRef<
    Array<{
      el: HTMLDivElement;
      root: ReturnType<typeof createRoot>;
      x: number;
      y: number;
    }>
  >([]);
  const tierIdxRef = useRef(tierIndex);
  tierIdxRef.current = tierIndex;
  const cursorFxRef = useRef(cursorFx);
  cursorFxRef.current = cursorFx;
  const symbolFxRef = useRef(false);
  symbolFxRef.current = activeAchievementIds.includes("goldenAscent");

  useEffect(() => {
    if (!cursorFx) {
      pointerRef.current.active = false;
      fieldGemsRef.current = [];
    }
  }, [cursorFx]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Escuta eventos globais de FX (pílulas, toasts, gemas, confete)
  useEffect(() => {
    const onFloat = (e: Event) => {
      if (reducedMotion) return;
      const detail = (e as CustomEvent).detail as {
        text: string;
        rect?: DOMRect | null;
        isFoil?: boolean;
        isCrit?: boolean;
      };
      const id = Date.now() + Math.random();
      const x = detail.rect
        ? detail.rect.left + detail.rect.width / 2
        : window.innerWidth / 2;
      const y = detail.rect ? detail.rect.top : window.innerHeight * 0.28;
      setPills((prev) => [
        ...prev.slice(-8),
        {
          id,
          text: detail.text,
          x,
          y,
          isFoil: Boolean(detail.isFoil),
          isCrit: Boolean(detail.isCrit),
        },
      ]);
      setTimeout(() => {
        setPills((prev) => prev.filter((p) => p.id !== id));
      }, 1050);
    };

    const onToast = (e: Event) => {
      const detail = (e as CustomEvent).detail as { msg: string };
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev.slice(-3), { id, msg: detail.msg }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 2800);
    };

    const onGems = (e: Event) => {
      if (reducedMotion || !cursorFxRef.current) return;
      const detail = (e as CustomEvent).detail as {
        count?: number;
        rect?: DOMRect | null;
      };
      const count = detail.count ?? 10;
      const cx = detail.rect
        ? detail.rect.left + detail.rect.width / 2
        : window.innerWidth / 2;
      const cy = detail.rect ? detail.rect.top + detail.rect.height / 2 : 180;
      const colors = ["#22D3EE", "#10B981", "#FACC15", "#E11D48", "#A855F7"];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const spd = 2.4 + Math.random() * 5;
        fieldGemsRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 1.5,
          age: 0,
          magnetized: false,
          isMagnetOrb: i === 0 && Math.random() < 0.25,
          color: colors[i % colors.length],
          size: 5 + Math.random() * 4,
        });
      }
    };

    const onConfetti = (e: Event) => {
      if (reducedMotion) return;
      const canvas = fxCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const detail = (e as CustomEvent).detail as {
        tierIdx?: number;
        useSymbols?: boolean;
        shockwave?: boolean;
      };
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const tIdx = Math.max(0, Math.min(5, detail.tierIdx ?? 0));
      const palette = [
        ...TIERS[tIdx].colors,
        TIERS[tIdx].spark,
        "#E11D48",
        "#FDE047",
      ];
      const shapes = ["+", "[ ]", "★", "✦", "X"];
      const cx = canvas.width / 2;
      const cy = canvas.height * 0.3;
      const particles = Array.from({ length: 85 }, () => ({
        x: cx,
        y: cy,
        vx: (Math.random() - 0.5) * 16,
        vy: Math.random() * -14 - 2,
        size: 6 + Math.random() * 5,
        color: palette[Math.floor(Math.random() * palette.length)],
        sym: shapes[Math.floor(Math.random() * shapes.length)],
      }));

      let frame = 0;
      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (detail.shockwave && frame < 34) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, frame * 14, 0, Math.PI * 2);
          ctx.strokeStyle = TIERS[tIdx].spark;
          ctx.globalAlpha = Math.max(0, 1 - frame / 34) * 0.7;
          ctx.lineWidth = 4;
          ctx.stroke();
          ctx.restore();
        }
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.34;
          ctx.save();
          ctx.fillStyle = p.color;
          if (detail.useSymbols) {
            ctx.font = `bold ${Math.round(p.size * 1.6)}px sans-serif`;
            ctx.fillText(p.sym, p.x, p.y);
          } else {
            ctx.fillRect(p.x, p.y, p.size, p.size);
          }
          ctx.restore();
        }
        if (++frame < 95) requestAnimationFrame(tick);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
      };
      requestAnimationFrame(tick);
    };

    window.addEventListener("camis-fx-float", onFloat);
    window.addEventListener("camis-fx-toast", onToast);
    window.addEventListener("camis-fx-gems", onGems);
    window.addEventListener("camis-fx-confetti", onConfetti);
    return () => {
      window.removeEventListener("camis-fx-float", onFloat);
      window.removeEventListener("camis-fx-toast", onToast);
      window.removeEventListener("camis-fx-gems", onGems);
      window.removeEventListener("camis-fx-confetti", onConfetti);
    };
  }, [reducedMotion]);

  // Loop de Gemas Magnéticas .io + Mini-Avatares no cursor
  useEffect(() => {
    const canvas = gemCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      if (!cursorFxRef.current) return;
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      let el = e.target as HTMLElement | null;
      while (el && el !== document.body) {
        if (
          el.classList.contains("camis-hero-card") ||
          el.classList.contains("camis-surface-card") ||
          el.classList.contains("camis-subcard")
        ) {
          const rect = el.getBoundingClientRect();
          el.style.setProperty("--spot-x", `${Math.round(e.clientX - rect.left)}px`);
          el.style.setProperty("--spot-y", `${Math.round(e.clientY - rect.top)}px`);
        }
        el = el.parentElement;
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Monta mini-companions no layer pointer-events-none
    const layer = cursorLayerRef.current;
    const partyNodes: Array<{
      el: HTMLDivElement;
      root: ReturnType<typeof createRoot>;
      x: number;
      y: number;
    }> = [];

    if (layer && !reducedMotion) {
      const count = 3;
      for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        el.className = "fixed top-0 left-0 pointer-events-none transition-opacity";
        el.style.width = i === 0 ? "28px" : "20px";
        el.style.height = i === 0 ? "28px" : "20px";
        el.style.opacity = "0";
        layer.appendChild(el);
        const root = createRoot(el);
        root.render(
          <MascotSvg
            stage={Math.max(0, tierIdxRef.current - i)}
            className="h-full w-full"
            uid={`pet_${i}`}
          />
        );
        partyNodes.push({ el, root, x: -100, y: -100 });
      }
      partyNodesRef.current = partyNodes;
    }

    let raf = 0;
    let orbitalAngle = 0;

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!reducedMotion) {
        const ptr = pointerRef.current;
        const showPets = cursorFxRef.current && ptr.active;

        // Atualiza fila de mini-avatares
        let tx = ptr.x + 20;
        let ty = ptr.y + 20;
        partyNodes.forEach((pet, idx) => {
          if (!showPets || idx > Math.min(2, tierIdxRef.current)) {
            pet.el.style.opacity = "0";
            return;
          }
          pet.el.style.opacity = "0.92";
          const ease = idx === 0 ? 0.24 : 0.18;
          pet.x += (tx - pet.x) * ease;
          pet.y += (ty - pet.y) * ease;
          pet.el.style.transform = `translate3d(${pet.x.toFixed(1)}px, ${pet.y.toFixed(1)}px, 0)`;
          tx = pet.x - 20;
          ty = pet.y + 4;
        });

        // Atualiza gemas magnéticas
        const target =
          showPets && partyNodes[0]
            ? { x: partyNodes[0].x + 12, y: partyNodes[0].y + 12 }
            : { x: ptr.active ? ptr.x : canvas.width / 2, y: ptr.active ? ptr.y : 120 };

        const gems = fieldGemsRef.current;
        for (let i = gems.length - 1; i >= 0; i--) {
          const g = gems[i];
          g.age += 0.016;
          if (!g.magnetized) {
            g.x += g.vx;
            g.y += g.vy;
            g.vx *= 0.92;
            g.vy *= 0.92;
            const d = Math.hypot(ptr.x - g.x, ptr.y - g.y);
            if ((ptr.active && d < 140) || g.age > 3.6) {
              g.magnetized = true;
            }
          } else {
            const dx = target.x - g.x;
            const dy = target.y - g.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 18) {
              if (g.isMagnetOrb) {
                gems.forEach((other) => {
                  other.magnetized = true;
                });
              }
              playGemPickupTone();
              gems.splice(i, 1);
              continue;
            }
            const pull = Math.min(22, 9 + g.age * 4);
            g.x += (dx / dist) * pull;
            g.y += (dy / dist) * pull;
          }

          ctx.save();
          ctx.translate(g.x, g.y);
          if (g.isMagnetOrb) {
            ctx.font = "17px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("🧲", 0, 0);
          } else {
            ctx.fillStyle = g.color;
            ctx.beginPath();
            ctx.moveTo(0, -g.size);
            ctx.lineTo(g.size * 0.75, 0);
            ctx.lineTo(0, g.size);
            ctx.lineTo(-g.size * 0.75, 0);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }

        if (gems.length > 0 && showPets && partyNodes[0] && symbolFxRef.current) {
          orbitalAngle += 0.08;
          const orbSymbols = ["+", "[ ]", "★", "X"];
          const tIdx = tierIdxRef.current;
          for (let i = 0; i < 2; i++) {
            const a = orbitalAngle + i * Math.PI;
            const ox = target.x + Math.cos(a) * 26;
            const oy = target.y + Math.sin(a) * 26;
            ctx.save();
            ctx.fillStyle = TIERS[tIdx].spark;
            ctx.font = "bold 12px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(orbSymbols[(tIdx + i) % orbSymbols.length], ox, oy);
            ctx.restore();
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      partyNodesRef.current = [];
      partyNodes.forEach((n) => {
        setTimeout(() => {
          n.root.unmount();
          n.el.remove();
        }, 0);
      });
    };
  }, [reducedMotion]);

  // Atualiza os mini-avatares do cursor quando o tier ativo muda
  useEffect(() => {
    if (reducedMotion) return;
    partyNodesRef.current.forEach((n, idx) => {
      n.root.render(
        <MascotSvg
          stage={Math.max(0, tierIndex - idx)}
          className="h-full w-full"
          uid={`pet_${idx}`}
        />
      );
    });
  }, [tierIndex, reducedMotion]);

  // Esc para fechar modais
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (tierUpModal) closeTierUpModal();
        if (mysteryCardsOpen) closeMysteryCards();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tierUpModal, mysteryCardsOpen, closeTierUpModal, closeMysteryCards]);

  return (
    <>
      {/* Canvas Gemas & Confete */}
      <canvas
        ref={gemCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />
      <canvas
        ref={fxCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />
      <div
        ref={cursorLayerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      />

      {/* Pílulas Flutuantes +XP / Crítico */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
        {pills.map((p) => (
          <span
            key={p.id}
            style={{ left: p.x, top: p.y }}
            className={`float-xp-pill rounded-full px-3 py-1 text-xs font-extrabold shadow-md ${
              p.isCrit
                ? "bg-amber-400 text-slate-950"
                : p.isFoil
                  ? "bg-gradient-to-r from-amber-300 via-rose-400 to-cyan-300 text-slate-950"
                  : "bg-[#E11D48] text-white"
            }`}
          >
            {p.text}
          </span>
        ))}
      </div>

      {/* Pilha de Toasts Acessível */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-20 z-[60] flex max-w-xs flex-col gap-2 md:bottom-5"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="rounded-2xl border border-rose-200 bg-white/95 px-4 py-2.5 text-xs font-bold text-slate-800 shadow-lg backdrop-blur-md dark:border-rose-900/50 dark:bg-slate-900/95 dark:text-slate-100"
          >
            {toast.msg}
          </div>
        ))}
      </div>

      {/* Cerimônia de Subida de Tier */}
      {tierUpModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={ft("modalTitle", {
            tier: ft(`tier_${TIERS[tierUpModal.nextIdx].id}`),
          })}
          onClick={closeTierUpModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-rose-300/60 bg-white p-6 text-center shadow-2xl dark:border-rose-500/40 dark:bg-slate-900"
          >
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#E11D48] dark:text-rose-400">
              {ft("modalKicker")}
            </p>
            <h2 className="font-display tier-foil-title mt-1 text-xl">
              {ft("modalTitle", {
                tier: ft(`tier_${TIERS[tierUpModal.nextIdx].id}`),
              })}
            </h2>

            <div className="mt-5 flex items-center justify-center gap-5">
              <div className="flex flex-col items-center gap-1 opacity-70">
                <span className="text-[10px] font-bold uppercase text-slate-500">
                  {ft("modalBefore")}
                </span>
                <MascotSvg
                  stage={tierUpModal.prevIdx}
                  className="h-16 w-16"
                  uid="modal_prev"
                />
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {ft(`tier_${TIERS[tierUpModal.prevIdx].id}`)}
                </span>
              </div>
              <span className="text-xl font-black text-[#E11D48]">→</span>
              <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-bold uppercase text-[#E11D48] dark:text-rose-400">
                  {ft("modalAfter")}
                </span>
                <MascotSvg
                  stage={tierUpModal.nextIdx}
                  className="h-20 w-20"
                  uid="modal_next"
                />
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {ft(`tier_${TIERS[tierUpModal.nextIdx].id}`)}
                </span>
              </div>
            </div>

            <p className="mt-4 rounded-2xl bg-rose-50 px-3.5 py-2 text-xs font-bold text-[#BE123C] dark:bg-rose-950/50 dark:text-rose-300">
              {ft("modalLayer", {
                layer: ft(`layer_${tierUpModal.nextIdx}`),
              })}
            </p>

            <button
              type="button"
              onClick={closeTierUpModal}
              className="mt-5 w-full rounded-full bg-[#E11D48] px-6 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#BE123C]"
            >
              {ft("modalClose")}
            </button>
          </div>
        </div>
      )}

      {/* Minijogo das 3 Cartas Douradas */}
      {mysteryCardsOpen && (
        <MysteryCardsDialog
          onPick={(rewardId) => claimMysteryCard(rewardId)}
          onClose={closeMysteryCards}
          ft={ft}
        />
      )}

      {/* Arena Jogável Modo Horda 35s */}
      <HordeArenaModal />
    </>
  );
}

function MysteryCardsDialog({
  onPick,
  onClose,
  ft,
}: {
  onPick: (rewardId: CardRewardId) => void;
  onClose: () => void;
  ft: (k: string, v?: Record<string, string | number>) => string;
}) {
  const cards = useMemo(
    () => [...CARD_REWARDS].sort(() => Math.random() - 0.5).slice(0, 3),
    []
  );
  const [chosenIdx, setChosenIdx] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    if (chosenIdx !== null) return;
    setChosenIdx(idx);
    playSfx("moeda");
    onPick(cards[idx].id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ft("cardsTitle")}
      onClick={() => {
        if (chosenIdx !== null) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl border border-amber-300/60 bg-white p-6 text-center shadow-2xl dark:border-amber-500/40 dark:bg-slate-900"
      >
        <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300">
          {ft("cardsKicker")}
        </p>
        <h2 className="font-display tier-foil-title mt-1 text-xl">
          {ft("cardsTitle")}
        </h2>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          {ft("cardsSub")}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {cards.map((card, idx) => {
            const revealed = chosenIdx !== null;
            const isChosen = chosenIdx === idx;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelect(idx)}
                disabled={revealed}
                className={`flex min-h-[140px] flex-col items-center justify-center gap-1.5 rounded-2xl border-2 p-4 text-center transition-all ${
                  !revealed
                    ? "border-amber-300 bg-gradient-to-br from-amber-50 to-rose-50 hover:-translate-y-1 hover:border-[#E11D48] dark:border-amber-600/50 dark:from-slate-800 dark:to-slate-900"
                    : isChosen
                      ? "border-[#E11D48] bg-rose-50 shadow-md dark:border-rose-400 dark:bg-rose-950/40"
                      : "border-slate-200 bg-slate-50 opacity-55 dark:border-slate-800 dark:bg-slate-950"
                }`}
              >
                {!revealed ? (
                  <>
                    <img
                      src="/brand/symbols/estrela-amarela.png"
                      alt=""
                      className="h-9 w-9 object-contain"
                    />
                    <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
                      {ft("cardFront")}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl">{card.icon}</span>
                    <strong className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {ft(`card_${card.id}_t`)}
                    </strong>
                    <span className="text-[11px] text-slate-600 dark:text-slate-300">
                      {ft(`card_${card.id}_d`)}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {chosenIdx !== null && (
          <button
            type="button"
            onClick={onClose}
            className="mt-5 w-full rounded-full bg-[#E11D48] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#BE123C]"
          >
            {ft("cardsClose")}
          </button>
        )}
      </div>
    </div>
  );
}
