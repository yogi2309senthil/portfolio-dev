/** Loose code characters that sort themselves into tiles, forming one of three shapes. */

type RGB = [number, number, number];
type Point = { x: number; y: number };
type Tile = Point & {
  vx: number;
  vy: number;
  color: RGB;
  release: number;
  stiffness: number;
  seed: number;
  glyph: string;
};

export type TileField = {
  show: (shape: number) => void;
  point: (x: number, y: number) => void;
  destroy: () => void;
};

const palettes: RGB[][] = [
  [[0, 170, 255], [0, 100, 255], [112, 43, 255]],
  [[112, 43, 255], [190, 30, 220], [255, 46, 126]],
  [[255, 46, 126], [255, 96, 70], [255, 168, 28]],
];

const GRID = 34;
const GLYPHS = '{}[]()<>/=;:01#$&*+'.split('');

export function mixPalette(stops: RGB[], t: number): RGB {
  const scaled = Math.min(Math.max(t, 0), 1) * (stops.length - 1);
  const from = Math.min(Math.floor(scaled), stops.length - 2);
  const f = scaled - from;
  return stops[from].map((channel, i) => channel + (stops[from + 1][i] - channel) * f) as RGB;
}

/** Whether a cell of the GRID x GRID square belongs to the shape. */
export function inShape(shape: number, col: number, row: number): boolean {
  if (shape === 0) {
    // A page with a folded corner, three lines of text and two data fields.
    if (col < 5 || col > 28 || row < 1 || row > 32) return false;
    const fold = col - 21 - (row - 1);
    if (fold > 0) return false;
    if (row <= 9 && col >= 21 && (col === 21 || row === 8)) return false;
    const textRow = row === 12 || row === 16 || row === 20;
    if (textRow && col >= 9 && col <= (row === 20 ? 18 : 24)) return false;
    const field = row >= 24 && row <= 28 && ((col >= 9 && col <= 15) || (col >= 18 && col <= 24));
    if (field && (row === 24 || row === 28 || col === 9 || col === 15 || col === 18 || col === 24)) return false;
    return true;
  }
  if (shape === 1) {
    // Curly braces around three dots.
    const c = Math.min(col, GRID - 1 - col);
    const half = row < GRID / 2 ? row : GRID - 1 - row;
    if (half < 3 || c > 11) return row >= 16 && row <= 17 && [12, 16, 20].some((start) => col >= start && col < start + 2);
    if (half <= 5) return c >= 6 && c <= 10;
    if (half <= 13) return c >= 5 && c <= 7;
    return half >= 14 && c >= (half >= 15 ? 1 : 3) && c <= (half >= 15 ? 4 : 6);
  }
  // Three chevrons pointing forward.
  if (row < 5 || row > 28) return false;
  const reach = row < GRID / 2 ? row - 5 : 28 - row;
  return [0, 11, 22].some((start) => col >= start + reach * 0.62 - 0.4 && col <= start + reach * 0.62 + 4.6);
}

export function createTileField(canvas: HTMLCanvasElement, still: boolean): TileField | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cells = [0, 1, 2].map((shape) => {
    const list: Point[] = [];
    for (let row = 0; row < GRID; row++) {
      for (let col = 0; col < GRID; col++) if (inShape(shape, col, row)) list.push({ x: col, y: row });
    }
    return list;
  });
  const count = Math.max(...cells.map((list) => list.length));

  const family = getComputedStyle(canvas).fontFamily || 'monospace';
  let width = 0;
  let height = 0;
  let pitch = 12;
  let origin: Point = { x: 0, y: 0 };
  let shape = 0;
  let frame = 0;
  let last = 0;
  let visible = true;
  const pointer: Point = { x: -9999, y: -9999 };

  const tiles: Tile[] = Array.from({ length: count }, () => ({
    x: 0, y: 0, vx: 0, vy: 0, color: [0, 100, 255], release: 0,
    glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
    stiffness: 0.018 + Math.random() * 0.03,
    seed: Math.random() * Math.PI * 2,
  }));

  const cellFor = (index: number) => cells[shape][index % cells[shape].length];
  const targetFor = (index: number): Point => {
    const cell = cellFor(index);
    return { x: origin.x + cell.x * pitch, y: origin.y + cell.y * pitch };
  };
  const colorFor = (index: number) => {
    const cell = cellFor(index);
    return mixPalette(palettes[shape], (cell.x * 0.45 + cell.y) / (GRID * 1.4));
  };

  function draw(time: number) {
    ctx!.clearRect(0, 0, width, height);
    ctx!.font = `700 ${pitch * 1.25}px ${family}`;
    ctx!.textAlign = 'center';
    ctx!.textBaseline = 'middle';
    tiles.forEach((tile, index) => {
      if (index >= cells[shape].length && Math.hypot(tile.vx, tile.vy) < 0.05) return;
      const pulse = still ? 1 : 1 + 0.13 * Math.sin(time * 0.0018 + tile.x * 0.013 + tile.y * 0.009);
      const size = pitch * 0.74 * pulse;
      ctx!.fillStyle = `rgb(${tile.color[0] | 0},${tile.color[1] | 0},${tile.color[2] | 0})`;
      const target = targetFor(index);
      if (Math.hypot(target.x - tile.x, target.y - tile.y) > pitch * 1.1) {
        ctx!.fillText(tile.glyph, tile.x, tile.y);
        return;
      }
      ctx!.beginPath();
      ctx!.roundRect(tile.x - size / 2, tile.y - size / 2, size, size, size * 0.3);
      ctx!.fill();
    });
  }

  function settle() {
    tiles.forEach((tile, index) => {
      Object.assign(tile, targetFor(index), { vx: 0, vy: 0, color: colorFor(index) });
    });
    draw(0);
  }

  function step(time: number) {
    const reach = pitch * 7;
    tiles.forEach((tile, index) => {
      if (time > tile.release) {
        const target = targetFor(index);
        tile.vx += (target.x - tile.x) * tile.stiffness;
        tile.vy += (target.y - tile.y) * tile.stiffness;
        const color = colorFor(index);
        for (let i = 0; i < 3; i++) tile.color[i] += (color[i] - tile.color[i]) * 0.07;
      } else {
        tile.vx += Math.cos(tile.seed + time * 0.002) * 0.12;
        tile.vy += Math.sin(tile.seed + time * 0.002) * 0.12;
      }
      const dx = tile.x - pointer.x;
      const dy = tile.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < reach && distance > 0) {
        const push = (1 - distance / reach) * 2.6;
        tile.vx += (dx / distance) * push;
        tile.vy += (dy / distance) * push;
      }
      tile.vx *= 0.86;
      tile.vy *= 0.86;
      tile.x += tile.vx;
      tile.y += tile.vy;
    });
  }

  function loop(time: number) {
    // Fixed 60 Hz steps, so fast displays do not speed the motion up.
    const steps = Math.min(Math.floor((time - last) / 16), 8);
    if (steps > 0) {
      for (let i = 0; i < steps; i++) step(time);
      last = time;
      draw(time);
    }
    frame = requestAnimationFrame(loop);
  }

  function run() {
    cancelAnimationFrame(frame);
    if (still || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }

  function resize() {
    const first = width === 0;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    pitch = Math.min(width * 0.86, height * 0.86) / GRID;
    origin = { x: (width - (GRID - 1) * pitch) / 2, y: (height - (GRID - 1) * pitch) / 2 };
    if (still) settle();
    else if (first) {
      tiles.forEach((tile, index) => {
        tile.x = Math.random() * width;
        tile.y = Math.random() * height;
        tile.color = colorFor(index);
        tile.release = performance.now() + 350 + Math.random() * 700;
      });
    }
  }

  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  viewObserver.observe(canvas);
  resize();
  run();

  return {
    show(next) {
      if (next === shape) return;
      shape = next;
      if (still) {
        settle();
        return;
      }
      const now = performance.now();
      tiles.forEach((tile) => {
        const angle = Math.random() * Math.PI * 2;
        const force = pitch * (0.5 + Math.random() * 2);
        tile.vx += Math.cos(angle) * force;
        tile.vy += Math.sin(angle) * force;
        tile.release = now + 120 + Math.random() * 520;
      });
    },
    point(x, y) {
      pointer.x = x;
      pointer.y = y;
    },
    destroy() {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
    },
  };
}
