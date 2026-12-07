"use client";

import { useSyncExternalStore } from "react";

/** Same value on server and during hydration, so markup always matches. */
export const BUILD_TIME = new Date(process.env.NEXT_PUBLIC_BUILD_TIME ?? 0);

let pageLoad: Date | null = null;
const subscribe = () => () => {};
const getSnapshot = () => (pageLoad ??= new Date());
const getServerSnapshot = () => BUILD_TIME;

/** The visitor's clock at page load (build time on the server). */
export function useClientNow() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
