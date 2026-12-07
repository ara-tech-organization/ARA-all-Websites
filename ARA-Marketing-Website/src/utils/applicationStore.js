/* Remembers the last submitted application for this browser tab, so reloading the
   thank-you page does not lose the application ID. sessionStorage can throw
   (private mode, blocked storage) — every access is guarded. */
const KEY = 'careers:lastApplication'

export function saveApplication(application) {
  try { sessionStorage.setItem(KEY, JSON.stringify(application)) } catch { /* ignore */ }
}

export function loadApplication() {
  try { return JSON.parse(sessionStorage.getItem(KEY)) } catch { return null }
}
