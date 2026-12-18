import { useSyncExternalStore } from "react";
import { getProduct } from "../data/products";

const KEY = "living-spaces:wishlist";
const listeners = new Set();
let memory = null; // used when localStorage is unavailable (blocked or full)

function parse(raw) {
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? [...new Set(value)].filter((slug) => getProduct(slug)) : [];
  } catch {
    return [];
  }
}

let lastRaw;
let snapshot = [];

function getSnapshot() {
  let raw = memory;
  if (raw === null) {
    try {
      raw = localStorage.getItem(KEY);
    } catch {
      raw = null;
    }
  }
  if (raw !== lastRaw) {
    lastRaw = raw;
    snapshot = parse(raw);
  }
  return snapshot;
}

function save(list) {
  const raw = JSON.stringify(list);
  try {
    localStorage.setItem(KEY, raw);
    memory = null;
  } catch {
    memory = raw;
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify) {
  const onStorage = (e) => {
    if (e.key === KEY || e.key === null) notify();
  };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

export function toggleWishlist(slug) {
  const list = getSnapshot();
  save(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);
}

export const clearWishlist = () => save([]);
export const useWishlist = () => useSyncExternalStore(subscribe, getSnapshot);
