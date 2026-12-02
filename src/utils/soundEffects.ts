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
