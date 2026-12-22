"use client";

import { useSyncExternalStore } from "react";
import { findPiece, SIZES, type Size } from "./clothes";

/** The basket, kept in this browser so it survives a reload. Keys look like "lily-shirt:M". */
type Basket = Record<string, number>;

const KEY = "cara-basket";
const EMPTY: Basket = {};
export const MAX = 10;
let basket: Basket | null = null;
const listeners = new Set<() => void>();

export const splitKey = (key: string) => key.split(":") as [string, Size];

function read(): Basket {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Basket;
    // Drop anything that is no longer on the rail
    return Object.fromEntries(
      Object.entries(stored).filter(([key, n]) => {
        const [slug, size] = splitKey(key);
        return findPiece(slug) && SIZES.includes(size) && Number.isInteger(n) && n > 0 && n <= MAX;
      })
    );
  } catch {
    return EMPTY;
  }
}

const get = () => (basket ??= read());

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    basket = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useBasket = () => useSyncExternalStore(subscribe, get, () => EMPTY);

export function setCount(key: string, count: number) {
  const { [key]: _, ...rest } = get();
  basket = count > 0 ? { ...get(), [key]: Math.min(count, MAX) } : rest;
  try {
    localStorage.setItem(KEY, JSON.stringify(basket));
  } catch {
    // Private windows can refuse storage. The basket still works until reload.
  }
  listeners.forEach((l) => l());
}

export const addOne = (slug: string, size: Size) => {
  const key = `${slug}:${size}`;
  setCount(key, (get()[key] ?? 0) + 1);
};
