// Consentimiento de cookies de analítica (Google Analytics), guardado en
// localStorage del navegador de quien visita — nunca en nuestra base de
// datos ni en una cookie propia. "accepted"/"rejected" son decisiones
// explícitas; ausencia de valor significa "todavía no responde", y en ese
// caso CookieBanner se muestra y ConsentGate NO monta Google Analytics
// (ver ambos componentes).
export type ConsentValue = "accepted" | "rejected";

const STORAGE_KEY = "vs-cookie-consent";
const CHANGE_EVENT = "vs-cookie-consent-changed";

export function getStoredConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    // localStorage bloqueado (modo privado, política del navegador, etc.):
    // tratamos como "sin decisión todavía" en vez de romper la página.
    return null;
  }
}

export function setStoredConsent(value: ConsentValue): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Si no se pudo guardar, la decisión no persiste a la próxima visita,
    // pero sí aplica en esta misma sesión vía el evento de abajo.
  }
  window.dispatchEvent(new CustomEvent<ConsentValue>(CHANGE_EVENT, { detail: value }));
}

// Permite que ConsentGate reaccione al instante cuando alguien decide en
// CookieBanner, sin necesidad de recargar la página (localStorage por sí
// solo no dispara el evento "storage" en la misma pestaña que escribió).
export function subscribeConsent(callback: (value: ConsentValue) => void): () => void {
  function handler(event: Event) {
    callback((event as CustomEvent<ConsentValue>).detail);
  }
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}
