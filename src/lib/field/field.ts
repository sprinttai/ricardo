import { createMarks } from "./marks";
import { TAU, clamp, smooth, wrap } from "./math";
import { mapCalm } from "./quiet";

/**
 * The chevron field from sprintt.ai, made quieter. Marks drift, each pointing its own way,
 * until a wave shaped like the logo lines them up. A cursor does the same. They fade out
 * around text, so the words always win.
 */

const SLOPE = 0.606; // How far the logo's point leans, for each pixel up or down.
const LEAD = 160;
const SWEEP_MS = 3200;
const REST_MS = 9000;

interface FieldOptions {
  tone: "light" | "dark";
  /** Already lined up and moving forward. */
  flowing: boolean;
  still: boolean;
}

export function createField(
  host: HTMLElement,
  canvas: HTMLCanvasElement,
  { tone, flowing, still }: FieldOptions
) {
  const shade = tone === "dark" ? 1 : 0.035;
  const marks = createMarks(canvas, [shade, shade, shade]);
  if (!marks) return null;

  const strength = tone === "dark" ? 1 : 0.54;
  let w = 0;
  let h = 0;
  let cell = 34;
  let span = 0;
  let count = 0;
  let home = new Float32Array(0); // x, y, seed, row
  let state = new Float32Array(0); // angle, spin, order, hold
  let data = new Float32Array(0);
  let calm: (x: number, row: number) => number = () => 0;
  let raf = 0;
  let last = 0;
  let sweepAt = 0;
  let line = 0;
  let lineTo = 0;
  const pointer = { x: 0, y: 0, on: false, glow: 0 };

  function layout() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const small = box.width < 700;
    const fresh = box.width !== w || box.height !== h;
    w = box.width;
    h = box.height;
    cell = small ? 28 : 34;
    const cols = Math.ceil(w / cell) + 2;
    const rows = Math.ceil(h / cell) + 1;
    span = cols * cell;
    if (fresh) {
      marks!.resize(w, h);
      count = cols * rows;
      home = new Float32Array(count * 4);
      state = new Float32Array(count * 4);
      data = new Float32Array(count * 4);
    }
    calm = mapCalm(host, box, { rows, cell, reach: small ? 44 : 84 });
    if (fresh) {
      for (let i = 0; i < count; i++) {
        const k = i * 4;
        const row = Math.floor(i / cols);
        home[k] = ((i % cols) - 0.5 + (row % 2) * 0.5) * cell;
        home[k + 1] = (row + 0.5) * cell;
        home[k + 2] = Math.random();
        home[k + 3] = row;
        state[k] = flowing ? 0 : (Math.random() - 0.5) * TAU;
      }
    }
  }

  function frame(now: number) {
    raf = 0;
    const t = now / 1000;
    const dt = Math.min(0.034, last ? (now - last) / 1000 : 0.016);
    last = now;
    const mid = h / 2;
    const reach = w + SLOPE * mid + LEAD * 2;
    line += (lineTo - line) * (still ? 1 : Math.min(1, dt * 2.4));
    pointer.glow += ((pointer.on ? 1 : 0) - pointer.glow) * Math.min(1, dt * 5);

    if (now > sweepAt + SWEEP_MS + REST_MS) sweepAt = now;
    const u = (now - sweepAt) / SWEEP_MS;
    const front =
      !flowing && u >= 0 && u < 1 ? u * (reach + LEAD) - LEAD : -1e9;
    const lined = line * (reach + LEAD) - LEAD;
    const settled = still && !flowing ? Math.max(w * 0.5, lined) : lined;
    const stream = flowing ? (t * 22) % span : 0;

    for (let k = 0; k < count * 4; k += 4) {
      let x = home[k] + stream;
      if (x > span - cell) x -= span;
      const y = home[k + 1];
      const seed = home[k + 2];
      const phase = x + SLOPE * Math.abs(y - mid);
      const near =
        pointer.glow > 0.01
          ? pointer.glow *
            smooth(190, 40, Math.hypot(x - pointer.x, y - pointer.y))
          : 0;

      let pull = Math.max(near, smooth(0, 110, settled - phase));
      const behind = front - phase;
      if (behind > 0 && behind < 320)
        pull = Math.max(pull, smooth(0, 80, behind));
      if (pull > 0.5) state[k + 3] = 1.6;
      else state[k + 3] -= dt;
      const order =
        state[k + 3] > 0 ? state[k + 2] : Math.max(0, state[k + 2] - dt * 0.4);
      state[k + 2] = Math.max(order, pull);

      const o = smooth(0, 1, state[k + 2]);
      const crest = Math.sin(phase * 0.0125 - t * (flowing ? 1.9 : 2.6));
      const band = crest > 0 ? crest ** 6 : 0;
      let ink = 0.1 + 0.06 * seed;
      if (flowing) {
        ink += 0.3 * band + 0.26 * near;
      } else {
        const drift =
          1.7 *
            (Math.sin(x * 0.0042 + t * 0.17) +
              Math.sin(y * 0.0051 - t * 0.14) +
              Math.sin((x + y) * 0.0031 + t * 0.1)) +
          (seed - 0.5) * 2.4;
        const turn = wrap(wrap(drift) * (1 - o) - state[k]);
        state[k + 1] += (turn * 60 - state[k + 1] * 15) * dt;
        state[k] = still ? wrap(drift) * (1 - o) : state[k] + state[k + 1] * dt;
        ink += o * (0.14 + 0.24 * band);
      }
      data[k] = x + 4 * band * (flowing ? 1 : o);
      data[k + 1] = y;
      data[k + 2] = flowing ? 0 : state[k];
      data[k + 3] = clamp(ink * strength, 0, 1) * calm(x, home[k + 3]);
    }
    marks!.draw(data, count, w < 700 ? 8.5 : 10.5);
    if (!still) raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function play() {
    stop();
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  return {
    /** Runs while the field is on screen. Each arrival is greeted by one wave. */
    start() {
      layout();
      sweepAt = performance.now() + 450;
      play();
    },
    stop,
    resize() {
      layout();
      play();
    },
    /** 0 to 1: how much of the field is lined up for good, from the left. */
    lineUp(share: number) {
      lineTo = share;
      if (still) play();
    },
    point(x: number, y: number, on: boolean) {
      if (on) Object.assign(pointer, { x, y });
      pointer.on = on;
    },
    dispose() {
      stop();
      marks.dispose();
    },
  };
}

export type Field = NonNullable<ReturnType<typeof createField>>;
