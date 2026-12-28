/** Loose code characters that sort themselves into tiles, forming the initials YS. */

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
  point: (x: number, y: number) => void;
  destroy: () => void;
};

const palette: RGB[] = [[90, 160, 255], [10, 77, 255], [10, 26, 90]];

const GRID = 36;
const GLYPHS = '{}[]()<>/=;:01#$&*+'.split('');

export function mixPalette(stops: RGB[], t: number): RGB {
  const scaled = Math.min(Math.max(t, 0), 1) * (stops.length - 1);
  const from = Math.min(Math.floor(scaled), stops.length - 2);
  const f = scaled - from;
  return stops[from].map((channel, i) => channel + (stops[from + 1][i] - channel) * f) as RGB;
}

// Each character covers a 2 x 2 block of tiles.
const INITIALS = [
  'XX....XX  .XXXXXX.',
  'XX....XX  XXXXXXXX',
  'XX....XX  XX....XX',
  'XXX..XXX  XX......',
  '.XX..XX.  XXX.....',
  '.XXXXXX.  XXXXXXX.',
  '..XXXX..  .XXXXXXX',
  '...XX...  .....XXX',
  '...XX...  ......XX',
  '...XX...  XX....XX',
  '...XX...  XXXXXXXX',
  '...XX...  .XXXXXX.',
];

/** Whether a tile of the GRID x GRID square belongs to the initials. */
export function inInitials(col: number, row: number): boolean {
  const top = (GRID - INITIALS.length * 2) / 2;
  return INITIALS[Math.floor((row - top) / 2)]?.[Math.floor(col / 2)] === 'X';
}

export function createTileField(canvas: HTMLCanvasElement, still: boolean): TileField | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cells: Point[] = [];
  for (let row = 0; row < GRID; row++) {
    for (let col = 0; col < GRID; col++) if (inInitials(col, row)) cells.push({ x: col, y: row });
  }

  const family = getComputedStyle(canvas).fontFamily || 'monospace';
  let width = 0;
  let height = 0;
  let pitch = 12;
  let origin: Point = { x: 0, y: 0 };
  let frame = 0;
  let last = 0;
  let visible = true;
  const pointer: Point = { x: -9999, y: -9999 };

  const tiles: Tile[] = cells.map(() => ({
    x: 0, y: 0, vx: 0, vy: 0, color: [0, 100, 255], release: 0,
    glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
    stiffness: 0.018 + Math.random() * 0.03,
    seed: Math.random() * Math.PI * 2,
  }));

  const targetFor = (index: number): Point => ({
    x: origin.x + cells[index].x * pitch,
    y: origin.y + cells[index].y * pitch,
  });
  const colorFor = (index: number) => mixPalette(palette, (cells[index].x * 0.45 + cells[index].y) / (GRID * 1.4));

  function draw() {
    ctx!.clearRect(0, 0, width, height);
    ctx!.font = `700 ${pitch * 1.25}px ${family}`;
    ctx!.textAlign = 'center';
    ctx!.textBaseline = 'middle';
    tiles.forEach((tile, index) => {
      const size = pitch * 0.76;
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
    draw();
  }

  function step(time: number) {
    const reach = pitch * 7;
    tiles.forEach((tile, index) => {
      if (time > tile.release) {
        const target = targetFor(index);
        tile.vx += (target.x - tile.x) * tile.stiffness;
        tile.vy += (target.y - tile.y) * tile.stiffness;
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
      draw();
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
    pitch = Math.min(width * 0.94, height * 0.94) / GRID;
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
