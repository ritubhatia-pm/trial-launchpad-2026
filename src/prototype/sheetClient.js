const sheetUrl = import.meta.env.VITE_COMMENTS_SHEET_URL;
const REVIEWER_KEY = 'trial-launchpad-reviewer-id';

export const isFeedbackConfigured = Boolean(sheetUrl);

export function getReviewerId() {
  let id = localStorage.getItem(REVIEWER_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(REVIEWER_KEY, id);
  }
  return id;
}

async function readJson(response) {
  if (!response.ok) throw new Error('Comments could not be reached.');
  const data = await response.json();
  if (data.ok === false) throw new Error(data.error || 'Comments could not be saved.');
  return data;
}

export async function listSheetComments({ routeKey, stateKey }) {
  const url = new URL(sheetUrl);
  url.searchParams.set('route_key', routeKey);
  url.searchParams.set('state_key', stateKey);
  url.searchParams.set('user_id', getReviewerId());
  const data = await readJson(await fetch(url));
  return data.comments || [];
}

export async function sendSheetAction(payload) {
  // text/plain keeps the request "simple", so Apps Script needs no CORS preflight.
  const response = await fetch(sheetUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, user_id: getReviewerId() }),
  });
  return readJson(response);
}
