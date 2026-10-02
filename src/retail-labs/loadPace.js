// Simulated waits in the clickable prototype. The AI Summit Labs Demo entry
// sets this to 0.5 before the app renders so every load starts at half speed.
let pace = 1;

export function setLoadPace(next) {
  pace = next;
}

export function scaleLoad(ms) {
  return Math.round(ms * pace);
}
