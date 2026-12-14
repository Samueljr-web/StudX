// Single source of truth for the persisted session, shared by the auth
// context (which reads/writes it) and the API client's auth interceptor
// (which reads the token, and clears the session on a 401).

export type StoredAuth = {
  token: string;
  user: { _id: string; name: string; email: string };
  role: string;
};

const STORAGE_KEY = "studexpress_auth";

// Let other tabs / the interceptor react when the session changes.
const AUTH_CHANGED_EVENT = "studexpress:auth-changed";

export function getStoredAuth(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredAuth) : null;
  } catch {
    return null;
  }
}

export function getToken(): string | null {
  return getStoredAuth()?.token ?? null;
}

export function setStoredAuth(auth: StoredAuth | null): void {
  if (auth) localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
  else localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

export function clearStoredAuth(): void {
  setStoredAuth(null);
}

/** Subscribe to session changes (returns an unsubscribe fn). */
export function onAuthChange(listener: () => void): () => void {
  window.addEventListener(AUTH_CHANGED_EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(AUTH_CHANGED_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}
