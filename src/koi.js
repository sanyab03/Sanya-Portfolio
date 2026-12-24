// Koi shape and drawing, shared by the pond and the stream.
export const TAU = Math.PI * 2;
export const MAX_BEND = 0.13; // max angle between neighbouring body segments
export const SEGMENTS = 11;
const WIDTHS = [7.5, 11.5, 14, 15, 14.5, 13, 11, 8.5, 6, 4.2, 3];
const BODY = '#FAF8F0';
const MARKS = ['#F2491C', '#F7A21B'];
export const rand = (a, b) => a + Math.random() * (b - a);
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const wrap = (a) => {
  while (a > Math.PI) a -= TAU;
  while (a < -Math.PI) a += TAU;
  return a;
};

export function makeKoi(w, h, minX = 0) {
  const x = rand(minX + (w - minX) * 0.15, w * 0.9);
  const y = rand(h * 0.15, h * 0.85);
  const angle = rand(0, TAU);
  return {
    angle,
    wander: 0,
    speed: rand(20, 30),
    phase: rand(0, TAU),
    scale: rand(0.85, 1.15),
    swim: 1,
    segs: Array.from({ length: SEGMENTS }, (_, i) => ({
      x: x - Math.cos(angle) * i * 9,
      y: y - Math.sin(angle) * i * 9,
    })),
    patches: [
      { seg: 1, off: 0, size: 1.05, color: MARKS[0] },
      { seg: 3, off: rand(-0.35, 0.35), size: rand(1.4, 1.8), color: MARKS[Math.floor(Math.random() * 2)] },
      { seg: 5, off: rand(-0.4, 0.4), size: rand(1.0, 1.4), color: MARKS[Math.floor(Math.random() * 2)] },
      { seg: 7, off: rand(-0.3, 0.3), size: rand(0.8, 1.1), color: MARKS[0] },
    ],
  };
}

// Smooth closed path through a list of points using quadratic midpoints.
function smoothPath(points) {
  const path = new Path2D();
  const n = points.length;
  path.moveTo((points[0].x + points[n - 1].x) / 2, (points[0].y + points[n - 1].y) / 2);
  for (let i = 0; i < n; i++) {
    const p = points[i];
    const q = points[(i + 1) % n];
    path.quadraticCurveTo(p.x, p.y, (p.x + q.x) / 2, (p.y + q.y) / 2);
  }
  path.closePath();
  return path;
}

export function drawKoi(ctx, k, time, s) {
  const sc = s * k.scale;
  const n = SEGMENTS;
  const pts = [];

  for (let i = 0; i < n; i++) {
    const prev = k.segs[Math.max(i - 1, 0)];
    const next = k.segs[Math.min(i + 1, n - 1)];
    let dx = prev.x - next.x;
    let dy = prev.y - next.y;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const nx = -dy;
    const ny = dx;
    const wig = Math.sin(time * 3.2 - i * 0.5 + k.phase) * (i / n) * sc * 1.0 * k.swim;
    pts.push({
      x: k.segs[i].x + nx * wig,
      y: k.segs[i].y + ny * wig,
      nx,
      ny,
      dx,
      dy,
      w: WIDTHS[i] * sc,
    });
  }

  const head = pts[0];
  const outline = [{ x: head.x + head.dx * head.w * 0.7, y: head.y + head.dy * head.w * 0.7 }];
  pts.forEach((p) => outline.push({ x: p.x + p.nx * p.w, y: p.y + p.ny * p.w }));
  for (let i = n - 1; i >= 0; i--) {
    const p = pts[i];
    outline.push({ x: p.x - p.nx * p.w, y: p.y - p.ny * p.w });
  }
  const body = smoothPath(outline);

  // Shadow on the pond floor
  ctx.save();
  ctx.translate(12 * s, 16 * s);
  ctx.fillStyle = 'rgba(2, 12, 14, 0.28)';
  ctx.fill(body);
  ctx.restore();

  // Tail fin
  const t = pts[n - 1];
  const bx = -t.dx;
  const by = -t.dy;
  const sway = Math.sin(time * 3.2 - n * 0.5 + k.phase) * sc * 4;
  const at = (back, side) => [t.x + bx * back * sc + t.nx * side, t.y + by * back * sc + t.ny * side];
  ctx.fillStyle = 'rgba(247, 245, 236, 0.9)';
  ctx.beginPath();
  ctx.moveTo(t.x, t.y);
  ctx.bezierCurveTo(...at(7, 9 * sc), ...at(17, 15 * sc + sway), ...at(26, 8 * sc + sway));
  ctx.quadraticCurveTo(...at(20, sway * 0.5), ...at(26, -(8 * sc - sway)));
    ctx.bezierCurveTo(...at(17, -(15 * sc - sway)), ...at(7, -9 * sc), t.x, t.y);
  ctx.fill();

  // Pectoral fins
  const heading = Math.atan2(head.dy, head.dx);
  const base = pts[3];
  [1, -1].forEach((side) => {
    const a = heading + side * (2.3 + Math.sin(time * 3 + k.phase + side) * 0.18);
    const fl = 17 * sc;
    const cx = base.x + base.nx * side * base.w * 0.85 + Math.cos(a) * fl * 0.5;
    const cy = base.y + base.ny * side * base.w * 0.85 + Math.sin(a) * fl * 0.5;
    ctx.fillStyle = 'rgba(247, 245, 236, 0.85)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, fl * 0.5, fl * 0.3, a, 0, TAU);
    ctx.fill();
  });

  // Body and markings
  ctx.fillStyle = BODY;
  ctx.fill(body);
  ctx.strokeStyle = 'rgba(6, 40, 42, 0.35)';
  ctx.lineWidth = 1;
  ctx.stroke(body);
  ctx.save();
  ctx.clip(body);
  k.patches.forEach((m) => {
    const p = pts[m.seg];
    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.ellipse(
      p.x + p.nx * p.w * m.off,
      p.y + p.ny * p.w * m.off,
      p.w * m.size * 0.95,
      p.w * m.size * 0.75,
      Math.atan2(p.dy, p.dx),
      0,
      TAU
    );
    ctx.fill();
  });
  ctx.restore();

  // Eyes
  ctx.fillStyle = '#061518';
  [1, -1].forEach((side) => {
    ctx.beginPath();
    ctx.arc(
      head.x + head.nx * side * head.w * 0.62 + head.dx * head.w * 0.05,
      head.y + head.ny * side * head.w * 0.62 + head.dy * head.w * 0.05,
      1.4 * sc,
      0,
      TAU
    );
    ctx.fill();
  });
}

