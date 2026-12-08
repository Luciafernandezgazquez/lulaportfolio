// Geometry for PhotoReveal. All rectangles are { x, y, w, h } in pixels relative to the reveal area.

const overlaps = (a, b, margin) =>
  a.x < b.x + b.w + margin && b.x < a.x + a.w + margin &&
  a.y < b.y + b.h + margin && b.y < a.y + a.h + margin

// A rectangle is free when it sits fully inside the area, keeps `textMargin` away from every
// text block and `gap` away from every placed photo (so photos never touch).
export function isFree(rect, { width, height, text, placed, textMargin, gap }) {
  if (rect.x < 0 || rect.y < 0 || rect.x + rect.w > width || rect.y + rect.h > height) return false
  if (text.some(block => overlaps(rect, block, textMargin))) return false
  return !placed.some(photo => overlaps(rect, photo, gap))
}

// Tries the photo centred on (cx, cy), nudged inside the area, at its own size and then at
// gradually smaller sizes down to its `minWidth`. Returns the first free rectangle, or null.
export function fitAt(cx, cy, photo, space) {
  for (let w = photo.width; w >= photo.minWidth - 0.5; w -= Math.max(8, photo.width * 0.08)) {
    const h = w / photo.ratio
    if (w > space.width || h > space.height) continue
    const rect = {
      x: Math.min(Math.max(cx - w / 2, 0), space.width - w),
      y: Math.min(Math.max(cy - h / 2, 0), space.height - h),
      w,
      h,
    }
    if (isFree(rect, space)) return rect
  }
  return null
}

// Small seeded generator so the reduced-motion layout is scattered but stable between visits.
export function seededRandom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Places a photo at a random free spot within the vertical band [top, bottom], or returns null.
export function fitAnywhere(photo, space, random, top = 0, bottom = space.height, attempts = 300) {
  for (let i = 0; i < attempts; i++) {
    const rect = fitAt(random() * space.width, top + random() * (bottom - top), photo, space)
    if (rect) return rect
  }
  return null
}
