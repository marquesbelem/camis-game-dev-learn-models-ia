"use client";

/**
 * Efeitos sonoros (kit "suave" de assets/SFX). Opt-in: desligado por padrão,
 * escolha persistida, só toca após interação do usuário, sem som de erro.
 */

export type SfxName =
  | "clique"
  | "xp"
  | "moeda"
  | "level_up"
  | "conquista"
  | "missao"
  | "streak"
  | "dia_75"
  | "dia_100"
  | "toggle_on"
  | "toggle_off";

const SFX_ENABLED_KEY = "camis-ai-sfx-enabled";
const SFX_BASE_PATH = "/sfx";

const cache = new Map<SfxName, HTMLAudioElement>();

export function isSfxEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(SFX_ENABLED_KEY) === "true";
  } catch {
    return false;
  }
}

export function setSfxEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SFX_ENABLED_KEY, enabled ? "true" : "false");
  } catch {
    // Ignora erro caso localStorage não esteja disponível
  }
}

function getAudio(name: SfxName): HTMLAudioElement {
  let audio = cache.get(name);
  if (!audio) {
    audio = new Audio();
    const ext = audio.canPlayType("audio/ogg; codecs=vorbis") ? "ogg" : "wav";
    audio.src = `${SFX_BASE_PATH}/${name}.${ext}`;
    audio.preload = "auto";
    cache.set(name, audio);
  }
  return audio;
}

/** Toca um som curto (nunca em loop). `force` ignora o opt-in (preview do toggle). */
export function playSfx(name: SfxName, force = false): void {
  if (typeof window === "undefined") return;
  if (!force && !isSfxEnabled()) return;
  try {
    const audio = getAudio(name);
    audio.currentTime = 0;
    void audio.play().catch(() => {
      // Autoplay bloqueado: ignora silenciosamente
    });
  } catch {
    // Ignora erros de reprodução
  }
}

export function playTapSfx(): void {
  playSfx("clique");
}

let gemToneTimer: ReturnType<typeof setTimeout> | null = null;
let gemToneStep = 0;

/** Escala sonora ascendente suave (dó-ré-mi...) ao aspirar gemas .io. Respeita opt-in. */
export function playGemPickupTone(): void {
  if (typeof window === "undefined") return;
  if (!isSfxEnabled()) return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const freq = Math.min(1120, 340 + gemToneStep * 48);
    gemToneStep = Math.min(16, gemToneStep + 1);
    if (gemToneTimer) clearTimeout(gemToneTimer);
    gemToneTimer = setTimeout(() => {
      gemToneStep = 0;
    }, 450);

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      freq * 1.18,
      ctx.currentTime + 0.06
    );
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.095);
    osc.onended = () => {
      void ctx.close().catch(() => {});
    };
  } catch {
    // Ignora silenciosamente
  }
}
