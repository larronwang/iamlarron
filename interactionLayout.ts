export const HERO_NAME = 'CHE.';
// Default scales remain relative to the responsive layout, not fixed pixel sizes.
export const DEFAULT_HOME_ZOOM = 0.8;
// 1 = the deck is fitted so the first and last album are both on screen.
export const DEFAULT_PORTFOLIO_ZOOM = 1;
// Tight ink bounds of the supplied artwork; keep the original image untouched.
export const HERO_WORDMARK = { src: '/projects/che-wordmark.png', x: 682, y: 621, width: 1292, height: 340 };
export const MIN_ZOOM = 0.55;
export const MAX_ZOOM = 1.65;

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function wheelZoom(current: number, deltaY: number, deltaMode = 0, height = 720) {
  const pixels = deltaY * (deltaMode === 1 ? 16 : deltaMode === 2 ? height : 1);
  return clamp(current * Math.exp(-clamp(pixels, -160, 160) * 0.002), MIN_ZOOM, MAX_ZOOM);
}

export function handleZoomWheel(event: Pick<WheelEvent, 'ctrlKey' | 'metaKey' | 'defaultPrevented' | 'deltaY' | 'deltaMode' | 'preventDefault' | 'stopPropagation'>,
  update: (transform: (current: number) => number) => void, height: number) {
  if ((!event.ctrlKey && !event.metaKey) || event.defaultPrevented) return false;
  event.preventDefault();
  event.stopPropagation();
  update(current => wheelZoom(current, event.deltaY, event.deltaMode, height));
  return true;
}

export function heroWordmarkLayout(width: number, height: number, zoom: number) {
  const aspect = HERO_WORDMARK.width / HERO_WORDMARK.height;
  const widthRatio = width < 640 ? 0.76 : 0.55;
  const baseWidth = Math.min(width * widthRatio, height * 1.05, 760);
  const inkWidth = Math.min(baseWidth * clamp(zoom, MIN_ZOOM, MAX_ZOOM), width * 0.88, height * 0.38 * aspect);
  const inkHeight = inkWidth / aspect;
  return { x: (width - inkWidth) / 2, y: height * 0.46 - inkHeight / 2, width: inkWidth, height: inkHeight };
}

export function deckScale(width: number, height: number) {
  const widthScale = clamp(0.38 + (width - 360) * 0.47 / 1240, 0.36, 0.85);
  const heightScale = Math.max(0.12, (height - 200) / 470);
  return Math.min(widthScale, heightScale);
}

// Album deck geometry, shared by the deck and its fit calculation (units are px at scale 1).
export const DECK_CARD_WIDTH = 440;
export const DECK_CARD_OVERLAP = -320;
export const DECK_GROUP_GAPS = [285, 180];
export const DECK_PERSPECTIVE = 1500;
export const DECK_PADDING_X = 40;

export function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

export function deckCard(index: number) {
  const r1 = seededRandom(index * 7 + 1);
  const r2 = seededRandom(index * 3 + 2);
  const r3 = seededRandom(index * 11 + 3);
  return {
    width: DECK_CARD_WIDTH + (r1 * 20 - 10),
    rotY: 50 + r2 * 5,
    rotX: r3 * 4 - 2,
    rotZ: r1 * 2 - 1,
  };
}

// Margin before each card, in units. `starts[i]` is true when card i opens a new group.
export function deckMargins(starts: boolean[]) {
  let boundary = -1;
  return starts.map((start, index) => {
    if (index === 0) return 0;
    if (!start) return DECK_CARD_OVERLAP;
    boundary += 1;
    return DECK_CARD_OVERLAP + (DECK_GROUP_GAPS[boundary] ?? DECK_GROUP_GAPS[DECK_GROUP_GAPS.length - 1]);
  });
}

// Horizontal extent on screen of the tilted deck at a given scale, centred in a viewport `width` wide.
export function deckSpan(width: number, scale: number, starts: boolean[]) {
  const margins = deckMargins(starts);
  const cards = starts.map((_, index) => deckCard(index));
  let x = 0;
  const lefts = cards.map((card, index) => {
    x += margins[index] * scale;
    const left = x;
    x += card.width * scale;
    return left;
  });
  const rowWidth = x + DECK_PADDING_X * 2;
  const rowLeft = Math.max(0, (width - rowWidth) / 2) + DECK_PADDING_X;
  const origin = width / 2;
  let min = Infinity;
  let max = -Infinity;
  cards.forEach((card, index) => {
    const half = (card.width * scale) / 2;
    const centre = rowLeft + lefts[index] + half;
    const theta = (card.rotY * Math.PI) / 180;
    for (const side of [-1, 1]) {
      const dx = side * half * Math.cos(theta);
      const dz = -side * half * Math.sin(theta);
      const projected = origin + (centre + dx - origin) * (DECK_PERSPECTIVE / (DECK_PERSPECTIVE - dz));
      min = Math.min(min, projected);
      max = Math.max(max, projected);
    }
  });
  return { left: min, right: max };
}

// Largest scale at which every album fits inside the viewport, capped by the height-based deckScale.
export function deckFitScale(width: number, height: number, starts: boolean[], margin = 24, heightCap?: number) {
  const cap = heightCap ?? deckScale(width, height);
  if (width <= 0 || starts.length === 0) return cap;
  const fits = (scale: number) => {
    const span = deckSpan(width, scale, starts);
    return span.left >= margin && span.right <= width - margin;
  };
  if (fits(cap)) return cap;
  let low = 0.02;
  let high = cap;
  for (let i = 0; i < 30; i += 1) {
    const mid = (low + high) / 2;
    if (fits(mid)) low = mid; else high = mid;
  }
  return low;
}

// On narrow screens each discipline gets its own row; this caps the scale so all rows fit vertically.
export const DECK_ROW_BREAKPOINT = 640;
export function deckRowHeightCap(height: number, rows: number) {
  const available = height - 72 - rows * 24;
  return Math.max(0.05, available / rows / (DECK_CARD_WIDTH + 60));
}
