export const TAU = Math.PI * 2;

export const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export const smooth = (from: number, to: number, v: number) => {
  const t = clamp((v - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
};

/** The same angle, turned the short way round. */
export const wrap = (a: number) => a - TAU * Math.round(a / TAU);
