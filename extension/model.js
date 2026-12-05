// Clutter measures opacity from 0 to 255. Leave 20% of the desktop visible
// at maximum dimming so the slider is still readable.
export function dimmingOpacity(level) {
    return Math.round(level * 204);
}
