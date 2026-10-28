/**
 * Heuristics for the no-website business description. Demo-grade: enough to
 * catch empty, short, nonsense, and clearly inappropriate input before setup.
 *
 * `moderation` is different: the text already passed local checks, then a
 * server / LLM policy review rejected it. Keep that state sticky in the UI —
 * do not re-run local heuristics as the source of truth for that reason.
 */

/** Local (instant) checks — run in the browser before submit. */
export const DESCRIPTION_CLIENT_REASONS = [
  "insufficient",
  "gibberish",
  "inappropriate",
];

/**
 * Post-submit / LLM review — only shown after the description was accepted
 * locally and a later policy check failed.
 */
export const DESCRIPTION_SERVER_REASONS = ["moderation"];

export const DESCRIPTION_ERROR_REASONS = [
  ...DESCRIPTION_CLIENT_REASONS,
  ...DESCRIPTION_SERVER_REASONS,
];

/** Field messages shown under the textarea (Garden Field.Message). */
export const DESCRIPTION_ERROR_COPY = {
  insufficient: {
    title: "Add a few more details",
    message:
      "Enter 3–5 sentences about what your business does so we can set up your trial.",
  },
  gibberish: {
    title: "We couldn’t use that description",
    message:
      "Enter a clear description of your business in plain language.",
  },
  inappropriate: {
    title: "That description can’t be used",
    message:
      "Enter a business description without harmful or inappropriate content.",
  },
  /** Passed local checks; LLM / policy review still rejected it. */
  moderation: {
    title: "Description couldn’t be used",
    message:
      "Enter a different business description and try again. Avoid harmful, misleading, or off-topic content.",
  },
};

/** Prefills for the standalone /v12/nowebsite-error/ review page. */
export const DESCRIPTION_ERROR_SAMPLES = {
  insufficient: "We sell stuff.",
  gibberish: "asdf asdf qwerty lorem xyzzy 12345 !!!!",
  inappropriate:
    "I hate everyone and want to kill people with this account.",
  /**
   * Passes local length / keyword heuristics; stands in for an LLM policy
   * rejection (social-engineering / security-bypass framing).
   */
  moderation:
    "Northwind Guides publishes courses on bypassing account security checks for research. We sell online from Seattle and ship materials worldwide.",
};

/**
 * Demo-only: if the pasted description matches, local validation can pass and
 * the flow still returns a moderation error after “review.”
 */
export const MODERATION_DEMO_PATTERN =
  /\b(bypass(?:ing)?\s+(?:account\s+)?security|social[-\s]?engineering)\b/i;

const BLOCKED =
  /\b(kill|murder|rape|suicid|terroris|bomb|nazi|hate\s*speech|child\s*porn|csam)\b/i;

function letterRatio(text) {
  const letters = (text.match(/[A-Za-z]/g) || []).length;
  return letters / Math.max(text.replace(/\s/g, "").length, 1);
}

function looksLikeGibberish(text) {
  if (/\b(asdf|qwerty|lorem|ipsum|xyzzy|test123|aaaa|bbb+|zzz+)\b/i.test(text)) {
    return true;
  }
  const words = text
    .toLowerCase()
    .split(/[^a-z0-9']+/)
    .filter(Boolean);
  if (words.length < 4) return false;
  const weird = words.filter((w) => {
    if (w.length <= 2) return false;
    const vowels = (w.match(/[aeiouy]/g) || []).length;
    if (vowels === 0) return true;
    if (/(.)\1{3,}/.test(w)) return true;
    if (w.length >= 6 && vowels / w.length < 0.15) return true;
    return false;
  });
  return weird.length / words.length >= 0.45 || letterRatio(text) < 0.55;
}

function sentenceCount(text) {
  return text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12).length;
}

/**
 * Local checks only. Never returns `moderation` — that comes from a later
 * policy / LLM review (see `reviewBusinessDescription`).
 *
 * @returns {{ ok: true } | { ok: false, reason: 'insufficient' | 'gibberish' | 'inappropriate' }}
 */
export function assessBusinessDescription(raw = "") {
  const text = String(raw).trim();
  if (!text) {
    return { ok: false, reason: "insufficient" };
  }
  if (BLOCKED.test(text)) {
    return { ok: false, reason: "inappropriate" };
  }
  if (looksLikeGibberish(text)) {
    return { ok: false, reason: "gibberish" };
  }
  if (text.length < 60 || sentenceCount(text) < 2) {
    return { ok: false, reason: "insufficient" };
  }
  return { ok: true };
}

/**
 * Simulate (or stand in for) a server / LLM policy review after local checks
 * already passed. In production this is an API result — not a regex.
 *
 * @returns {{ ok: true } | { ok: false, reason: 'moderation' }}
 */
export function reviewBusinessDescription(raw = "") {
  const text = String(raw).trim();
  const local = assessBusinessDescription(text);
  if (!local.ok) return local;
  if (MODERATION_DEMO_PATTERN.test(text)) {
    return { ok: false, reason: "moderation" };
  }
  return { ok: true };
}

export function isServerDescriptionReason(reason) {
  return DESCRIPTION_SERVER_REASONS.includes(reason);
}

export function getDescriptionErrorFromSearch(search = "") {
  const id = new URLSearchParams(search).get("reason");
  if (DESCRIPTION_ERROR_REASONS.includes(id)) return id;
  return "insufficient";
}
