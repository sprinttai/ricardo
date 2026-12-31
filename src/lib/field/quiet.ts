import { clamp, smooth } from "./math";

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const WORDS = "h1, h2, h3, p, a, dt, dd";
const BLOCKS = "figure, form, img, ol, [data-quiet]";

/** Everything a reader needs to see in the host: each line of text, and each block. */
function readContent(host: HTMLElement, origin: DOMRect): Box[] {
  const boxes = [...host.querySelectorAll(BLOCKS)].map((el) =>
    el.getBoundingClientRect()
  );
  const range = document.createRange();
  for (const el of host.querySelectorAll(WORDS)) {
    if (el.closest(BLOCKS)) continue;
    range.selectNodeContents(el);
    boxes.push(...range.getClientRects());
  }
  return boxes
    .filter((b) => b.width > 1 && b.height > 1)
    .map((b) => ({
      left: b.left - origin.left,
      top: b.top - origin.top,
      right: b.right - origin.left,
      bottom: b.bottom - origin.top,
    }));
}

/** 0 on top of the content, rising to 1 once a spot is `reach` pixels clear of it. */
function clearance(x: number, y: number, boxes: Box[], reach: number) {
  let near = Infinity;
  for (const b of boxes) {
    const dx = Math.max(b.left - x, 0, x - b.right);
    const dy = Math.max(b.top - y, 0, y - b.bottom);
    near = Math.min(near, Math.hypot(dx, dy));
  }
  return smooth(10, reach, near);
}

const STEP = 8;

interface Grid {
  rows: number;
  cell: number;
  reach: number;
}

/**
 * How much of a mark to show at each spot, measured once. It belongs to the page and not
 * to the marks, so a moving mark fades as it nears the words and returns on the far side.
 */
export function mapCalm(host: HTMLElement, box: DOMRect, grid: Grid) {
  const { rows, cell, reach } = grid;
  const content = readContent(host, box);
  const cols = Math.ceil(box.width / STEP) + 1;
  const map = new Float32Array(rows * cols);
  for (let row = 0; row < rows; row++) {
    const y = (row + 0.5) * cell;
    const edge = smooth(0, 90, y) * smooth(0, 90, box.height - y);
    if (!edge) continue;
    for (let c = 0; c < cols; c++) {
      map[row * cols + c] = edge * clearance(c * STEP, y, content, reach);
    }
  }
  return (x: number, row: number) =>
    map[row * cols + clamp(Math.round(x / STEP), 0, cols - 1)];
}
