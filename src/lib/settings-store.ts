"use client";

import { useSyncExternalStore } from "react";

/**
 * Creator dashboard preferences, kept in this browser's localStorage until the backend
 * exists (then they will be saved to the creator's account instead).
 */
export type Theme = "light" | "dark" | "system";
export type Settings = {
  theme: Theme;
  reduceMotion: boolean;
  openToMatches: boolean;
  profileVisible: boolean;
  notify: { matches: boolean; applications: boolean; referrals: boolean; news: boolean };
};

export const DEFAULT_SETTINGS: Settings = {
  theme: "light",
  reduceMotion: false,
  openToMatches: true,
  profileVisible: true,
  notify: { matches: true, applications: true, referrals: true, news: false },
};

export const SETTINGS_KEY = "context-settings";
const EVENT = "context-settings-change";

function read(): string | null {
  try { return localStorage.getItem(SETTINGS_KEY); } catch { return null; }
}

function parse(raw: string | null): Settings {
  if (!raw) return DEFAULT_SETTINGS;
  try {
    const s = JSON.parse(raw) as Partial<Settings>;
    return { ...DEFAULT_SETTINGS, ...s, notify: { ...DEFAULT_SETTINGS.notify, ...s.notify } };
  } catch { return DEFAULT_SETTINGS; }
}

export function getSettings(): Settings {
  return parse(read());
}

export function updateSettings(patch: Partial<Settings>) {
  const next = { ...getSettings(), ...patch };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

export function clearSettings() {
  localStorage.removeItem(SETTINGS_KEY);
  window.dispatchEvent(new Event(EVENT));
}

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", cb); };
};

/** Current settings (defaults during server render). */
export function useSettings(): Settings {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return parse(raw);
}
