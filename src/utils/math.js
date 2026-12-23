export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const smoothstep = (t) => t * t * (3 - 2 * t);

/**
 * Linear keyframe lookup. `keys` is an array of [time, value] pairs sorted by time.
 */
export function sample(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i += 1) {
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    if (t <= t1) {
      const u = (t - t0) / (t1 - t0);
      return v0 + (v1 - v0) * u;
    }
  }
  return keys[keys.length - 1][1];
}
