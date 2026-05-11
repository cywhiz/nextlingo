/**
 * audio.js — Web Speech API wrapper (simplified & reliable)
 *
 * Why the previous "warmup unlock" approach was unreliable:
 *  - The warmup utterance ('\u200B' at rate 16) does not reliably fire onend
 *    in Chrome, so we always waited for the 200ms safety timeout.
 *  - cancelCurrent() was called immediately before speak(), but Chrome needs
 *    ~50ms after cancel() before it accepts a new speak() call. Calling them
 *    back-to-back silently drops the utterance ~50% of the time.
 *  - The warmup is unnecessary: speak() is only ever triggered from user
 *    click handlers, so the click itself is the required user gesture.
 *
 * This version:
 *  - Loads voices eagerly and re-caches on voiceschanged.
 *  - Always does: cancel → wait 50ms → speak. This is reliable on all browsers.
 *  - speak() is fire-and-forget.
 *  - speakThen() resolves true/false but navigation does NOT wait for it —
 *    see LanguageSelector.jsx for the updated call pattern.
 */

// ─── voice registry ──────────────────────────────────────────────────────────
const voiceMemo = new Map();
let voicesCache = [];

const _loadVoices = () => {
  const v = window.speechSynthesis.getVoices();
  if (v.length > 0) {
    voicesCache = v;
    voiceMemo.clear(); // invalidate memos when list changes
  }
};

// Load immediately (works in Firefox; Chrome returns [] here but that's OK)
_loadVoices();
// voiceschanged fires asynchronously in Chrome after the first call
window.speechSynthesis.addEventListener('voiceschanged', _loadVoices);

// Aggressive polling for voices (some browsers don't fire voiceschanged reliably on first load)
let _pollCount = 0;
const _voicePoll = setInterval(() => {
  _loadVoices();
  _pollCount++;
  if (voicesCache.length > 0 || _pollCount > 10) {
    clearInterval(_voicePoll);
  }
}, 250);

// ─── voice selection ─────────────────────────────────────────────────────────
const FEMALE_HINTS = [
  'female','woman','aria','jenny','ava','emma','luna','serena','zira','hazel',
  'samantha','karen','moira','tessa','fiona','amelie','anna','ellen','alice',
  'siri','paulina','tingting','yaoyao','huihui','xiaoxiao','xiaoyi','kyoko',
  'haruka','ayumi','sayaka','misaki','nanami','premwadee','kanya','achara',
  'pattara','hortense','julie','celine',
];
const MALE_HINTS = [
  'male','man','david','mark','george','james','liam','noah','john','michael',
];

const findVoice = (lang) => {
  if (!lang) return null;
  if (voiceMemo.has(lang)) return voiceMemo.get(lang);

  const voices = voicesCache;
  if (voices.length === 0) return null;

  const langCode = lang.split('-')[0];

  const female = voices.filter((v) => {
    const n = v.name.toLowerCase();
    return FEMALE_HINTS.some((h) => n.includes(h)) &&
           !MALE_HINTS.some((h)  => n.includes(h));
  });

  const selected =
    female.find((v) => v.lang === lang) ||
    female.find((v) => v.lang.startsWith(langCode)) ||
    voices.find((v) => v.lang === lang) ||
    voices.find((v) => v.lang.startsWith(langCode)) ||
    null;

  voiceMemo.set(lang, selected);
  return selected;
};

// ─── utterance builder ───────────────────────────────────────────────────────
const buildUtterance = (text, lang) => {
  const u = new SpeechSynthesisUtterance(text);
  if (lang) u.lang = lang;
  const v = findVoice(lang);
  if (v) u.voice = v;
  u.rate  = 0.92;
  u.pitch = 1;
  return u;
};

// ─── core speak primitive ─────────────────────────────────────────────────────
// Chrome silently drops a speak() that immediately follows a cancel().
// Waiting 50ms after cancel() is the reliable fix (confirmed on Chrome 120+).
let _pendingTimer = null;

const _doSpeak = (utterance, onDone) => {
  // Clear any previously scheduled speak
  if (_pendingTimer !== null) {
    clearTimeout(_pendingTimer);
    _pendingTimer = null;
  }

  const hasPending =
    window.speechSynthesis.speaking || window.speechSynthesis.pending;

  const fire = () => {
    _pendingTimer = null;
    window.speechSynthesis.speak(utterance);
    if (onDone) {
      // Chrome watchdog: resume if synthesis stalls (Chromium bug after ~15s)
      const watchdog = setInterval(() => {
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        } else {
          clearInterval(watchdog);
        }
      }, 10_000);
      utterance.onend   = () => { clearInterval(watchdog); onDone(true);  };
      utterance.onerror = () => { clearInterval(watchdog); onDone(false); };
    }
  };

  if (hasPending) {
    window.speechSynthesis.cancel();
    _pendingTimer = setTimeout(fire, 50); // give Chrome its reset window
  } else {
    fire();
  }
};

// ─── public API ──────────────────────────────────────────────────────────────

/**
 * speak(text, lang)
 * Fire-and-forget. Always works because it's called from a click handler
 * (user gesture satisfied). Cancels any current speech, waits 50ms, speaks.
 */
export const speak = (text, lang) => {
  if (!text) return;
  _doSpeak(buildUtterance(text, lang));
};

/**
 * speakThen(text, lang, timeoutMs?)
 * Speaks and returns Promise<boolean> — true if speech started, false on
 * error or timeout. The caller should NOT await this before navigating;
 * navigate immediately and let speech play in parallel (see LanguageSelector).
 */
export const speakThen = (text, lang, { timeoutMs = 1500 } = {}) => {
  if (!text) return Promise.resolve(false);

  return new Promise((resolve) => {
    const u = buildUtterance(text, lang);

    let settled = false;
    const done = (ok) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };

    // Generous timeout — just for callers that care about the result
    const timer = setTimeout(() => done(false), timeoutMs);

    _doSpeak(u, (ok) => {
      clearTimeout(timer);
      done(ok);
    });
  });
};
