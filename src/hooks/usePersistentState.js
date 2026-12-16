import { useEffect, useState } from "react";

const NAMESPACE = "investorai";

export const storageKey = (key) => `${NAMESPACE}:${key}`;

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(storageKey(key));
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/** useState that is mirrored to localStorage under a namespaced key. */
export function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => read(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey(key), JSON.stringify(value));
    } catch {
      // Storage can be unavailable (private mode, quota); state still works in memory.
    }
  }, [key, value]);

  return [value, setValue];
}
