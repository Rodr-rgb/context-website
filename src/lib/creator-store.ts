"use client";

import { useSyncExternalStore } from "react";

/**
 * Frontend-only creator "account", kept in this browser's localStorage until the backend
 * exists. The backend will replace this with real accounts, sessions and a database.
 */
export type Social = { platform: string; handle: string; followers: string };
export type CreatorProfile = {
  photo?: string; // small data URL
  display?: string;
  phone?: string;
  country?: string;
  gender?: string;
  dob?: string;
  languages?: string;
  bio?: string;
  niches?: string[];
  contentTypes?: string;
  audience?: string;
  socials?: Social[];
  links?: string[];
  brands?: string;
};
export type Creator = {
  name?: string;
  email?: string;
  loggedIn: boolean;
  profile?: CreatorProfile;
  profileComplete?: boolean;
  joinedAt?: string;
};

const KEY = "context-creator";
const EVENT = "context-creator-change";

function read(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
function write(c: Creator) {
  localStorage.setItem(KEY, JSON.stringify(c));
  window.dispatchEvent(new Event(EVENT));
}
function current(): Creator | null {
  const raw = read();
  if (!raw) return null;
  try { return JSON.parse(raw) as Creator; } catch { return null; }
}

export function signUp(name: string, email: string) {
  write({ name, email, loggedIn: true, joinedAt: new Date().toISOString() });
}

/** Logs in the creator stored in this browser, or starts a fresh one for a new email. */
export function logIn(email: string): Creator {
  const c = current();
  const next: Creator = c && c.email?.toLowerCase() === email.toLowerCase()
    ? { ...c, loggedIn: true }
    : { email, loggedIn: true, joinedAt: new Date().toISOString() };
  write(next);
  return next;
}

export function saveProfile(profile: CreatorProfile) {
  const c = current() ?? { loggedIn: true, joinedAt: new Date().toISOString() };
  write({ ...c, loggedIn: true, profile, profileComplete: true });
}

/** Saves edits from the dashboard. Names are never changed here. */
export function updateDetails(email: string, profile: CreatorProfile) {
  const c = current();
  if (!c) return;
  write({ ...c, email, profile: { ...profile, display: c.profile?.display }, profileComplete: true });
}

export function logOut() {
  const c = current();
  if (c) write({ ...c, loggedIn: false });
}

/** Removes the account, profile and preferences stored in this browser. */
export function deleteAccount() {
  localStorage.removeItem(KEY);
  localStorage.removeItem("context-settings");
  window.dispatchEvent(new Event(EVENT));
}

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", cb); };
};

/**
 * The signed-in creator: undefined while loading (server render / hydration),
 * null when nobody is signed in on this browser.
 */
export function useCreator(): Creator | null | undefined {
  const raw = useSyncExternalStore(subscribe, read, () => undefined as unknown as string | null);
  if (raw === undefined) return undefined;
  if (!raw) return null;
  try {
    const c = JSON.parse(raw) as Creator;
    return c.loggedIn ? c : null;
  } catch { return null; }
}

/** Shrinks an uploaded photo so it fits comfortably in localStorage. */
export function shrinkImage(file: File, size = 320): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, size / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export function initials(name?: string, fallback = "C") {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return fallback;
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}
