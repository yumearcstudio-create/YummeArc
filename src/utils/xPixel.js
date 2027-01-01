// X Ads browser tracking. Never load the vendor script before affirmative consent.
export const PIXEL_ID = 'rp1j3';
export const INQUIRY_EVENT_ID = 'tw-rp1j3-rp1mb';
export const PREFERENCE_KEY = 'yumearc-advertising-consent-v1';
export const PREFERENCES_EVENT = 'yumearc-advertising-preferences';
const CHOICE_LIFETIME = 180 * 24 * 60 * 60 * 1000;
const SCRIPT_ID = 'ya-x-pixel';

export function createPixelClient(env) {
  let fallback = null;
  let fallbackOnly = false;
  let started = false;
  let reloading = false;
  const gpc = () => env.navigator?.globalPrivacyControl === true;
  const permittedHost = () => ['www.yumearc.com', 'yumearc.com'].includes(env.location.hostname)
    && env.location.protocol === 'https:';

  function preference() {
    if (gpc()) return 'declined';
    let choice;
    try { choice = fallbackOnly ? fallback : JSON.parse(env.localStorage.getItem(PREFERENCE_KEY)); }
    catch { choice = fallback; }
    if (!choice || !['accepted', 'declined'].includes(choice.value)
      || !Number.isFinite(choice.expires) || choice.expires <= Date.now()) return null;
    return choice.value;
  }

  function stopIfWithdrawn() {
    if (started && preference() !== 'accepted' && !reloading) {
      reloading = true;
      // A loaded third-party script cannot reliably be unloaded. Reload with consent off.
      env.location.reload();
    }
  }

  function start() {
    if (!permittedHost() || preference() !== 'accepted' || reloading) return false;
    if (started) return true;
    // Prevent colliding with another installation of the same vendor.
    if (env.twq || env.document.getElementById(SCRIPT_ID)) return false;
    try {
      const twq = env.twq = function () {
        return twq.exe ? twq.exe.apply(twq, arguments) : twq.queue.push(arguments);
      };
      twq.version = '1.1';
      twq.queue = [];
      const script = env.document.createElement('script');
      script.id = SCRIPT_ID;
      script.async = true;
      script.src = 'https://static.ads-twitter.com/uwt.js';
      script.onerror = () => {
        script.remove();
        if (env.twq === twq) delete env.twq;
        started = false;
      };
      // Use the advertiser ID only; do not send inquiry fields or enhanced identifiers.
      twq('config', PIXEL_ID);
      env.document.head.appendChild(script);
      started = true;
      return true;
    } catch {
      // Blocking the pixel must never interrupt the website or a commission inquiry.
      return false;
    }
  }

  function choose(value) {
    if (!['accepted', 'declined'].includes(value)) return;
    fallback = { value: gpc() ? 'declined' : value, expires: Date.now() + CHOICE_LIFETIME };
    try { env.localStorage.setItem(PREFERENCE_KEY, JSON.stringify(fallback)); fallbackOnly = false; } catch {
      // If storage is inaccessible, use a document-only choice.
      fallbackOnly = true;
    }
    if (preference() === 'accepted') start();
    else stopIfWithdrawn();
  }

  function sync() {
    if (preference() === 'accepted') start();
    else stopIfWithdrawn();
  }

  function trackInquiry() {
    try {
      if (preference() !== 'accepted' || !start()) return false;
      env.twq('event', INQUIRY_EVENT_ID, {});
      return true;
    } catch { return false; }
  }

  return { preference, gpc, choose, sync, trackInquiry };
}

export const xPixel = createPixelClient(window);
export const trackCommissionInquiry = () => xPixel.trackInquiry();
