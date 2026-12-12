import { useEffect, useRef } from 'react';

/*
  A small koi pond drawn on a canvas that fills its parent element.
  - Koi wander, and swim over to wherever the pointer moves.
  - Moving or tapping makes ripples.
  - Pauses when scrolled off screen; draws one still frame for reduced motion.
*/

const TAU = Math.PI * 2;
const MAX_BEND = 0.13; // max angle between neighbouring body segments
const SEGMENTS = 11;
const WIDTHS = [7.5, 11.5, 14, 15, 14.5, 13, 11, 8.5, 6, 4.2, 3];
const BODY = '#FAF8F0';
const MARKS = ['#F2491C', '#F7A21B'];
const PADS = [
  { fx: 0.04, fy: 0.16, r: 38 },
  { fx: 0.97, fy: 0.2, r: 50 },
  { fx: 0.56, fy: 0.74, r: 34 },
];

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const wrap = (a) => {
  while (a > Math.PI) a -= TAU;
  while (a < -Math.PI) a += TAU;
  return a;
};

function makeKoi(w, h, minX = 0) {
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

function drawKoi(ctx, k, time, s) {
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

function drawPad(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x + r * 0.12, y + r * 0.16);
  ctx.fillStyle = 'rgba(2, 12, 14, 0.25)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r, rot + 0.28, rot + TAU - 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#17483c';
  ctx.strokeStyle = 'rgba(141, 195, 167, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r, rot + 0.28, rot + TAU - 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(141, 195, 167, 0.22)';
  for (let i = 0; i < 7; i++) {
    const a = rot + 0.6 + i * 0.85;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9);
    ctx.stroke();
  }
  ctx.restore();
}

export default function Pond({ koi = 5, pads = true, keepClear = 0 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let s = 1;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let time = 0;
    let fish = [];
    let ripples = [];
    let lastRipple = { x: -999, y: -999, t: 0 };
    const target = { x: 0, y: 0, until: 0 };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      s = clamp(w / 1000, 0.8, 1.4);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 600 ? Math.max(2, Math.ceil(koi * 0.6)) : koi;
      while (fish.length < count) fish.push(makeKoi(w, h, w > 760 ? keepClear * w : 0));
      fish = fish.slice(0, count);
      if (reduce) render(performance.now());
    };

    const addRipple = (x, y, max, dur) => ripples.push({ x, y, max, dur, born: performance.now() });

    const update = (dt, now) => {
      const spacing = 9 * s;
      const active = now < target.until;
      fish.forEach((k) => {
        const head = k.segs[0];
        k.wander = clamp(k.wander + rand(-1, 1) * dt, -0.5, 0.5);
        let desired = k.angle + k.wander;
        let turn = 0.55;
        let boost = 1;
        const m = 120 * s;
        // keepClear: fraction of the width on the left that koi stay out of (desktop only)
        const minX = w > 760 ? keepClear * w : 0;
        if (head.x < minX + m || head.x > w - m || head.y < m || head.y > h - m) {
          desired = Math.atan2(h / 2 - head.y, (minX + w) / 2 - head.x);
          turn = 0.9;
        } else if (active) {
          const dx = target.x - head.x;
          const dy = target.y - head.y;
          const d = Math.hypot(dx, dy);
          if (d < 520) {
            const ta = Math.atan2(dy, dx);
            desired = d < 150 * s ? ta + 0.7 : ta;
            turn = 0.8;
            boost = 1.25;
          }
        }
        k.angle += clamp(wrap(desired - k.angle), -turn * dt, turn * dt);
        head.x += Math.cos(k.angle) * k.speed * boost * s * dt;
        head.y += Math.sin(k.angle) * k.speed * boost * s * dt;
        let prev = k.angle;
        for (let i = 1; i < SEGMENTS; i++) {
          const a = k.segs[i - 1];
          const b = k.segs[i];
          const ang = Math.atan2(a.y - b.y, a.x - b.x);
          const next = prev + clamp(wrap(ang - prev), -MAX_BEND, MAX_BEND);
          b.x = a.x - Math.cos(next) * spacing * k.scale;
          b.y = a.y - Math.sin(next) * spacing * k.scale;
          prev = next;
        }
        k.swim = 0.7 + (k.speed * boost) / 70;
      });
    };

    const render = (now) => {
      ctx.clearRect(0, 0, w, h);
      fish.forEach((k) => drawKoi(ctx, k, time, s));
      if (pads) {
        PADS.forEach((p, i) => {
          const r = p.r * clamp(s, 0.8, 1.2);
          drawPad(
            ctx,
            p.fx * w + Math.sin(time * 0.15 + i) * 6,
            p.fy * h + Math.cos(time * 0.12 + i * 2) * 5,
            r,
            i * 1.7 + Math.sin(time * 0.05 + i) * 0.2
          );
        });
      }
      ripples = ripples.filter((r) => now - r.born < r.dur);
      ripples.forEach((r) => {
        const age = (now - r.born) / r.dur;
        const rad = age * r.max;
        const alpha = Math.pow(1 - age, 1.6) * 0.4;
        [1, 0.7, 0.42].forEach((f) => {
          const rr = rad * f;
          if (rr < 1) return;
          ctx.strokeStyle = `rgba(232, 240, 231, ${alpha * (0.5 + f * 0.5)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(r.x, r.y, rr, 0, TAU);
          ctx.stroke();
        });
      });
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      update(dt, now);
      render(now);
    };

    const local = (e) => {
      const rect = host.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onMove = (e) => {
      const { x, y } = local(e);
      const now = performance.now();
      target.x = x;
      target.y = y;
      target.until = now + 2500;
      if (now - lastRipple.t > 140 && Math.hypot(x - lastRipple.x, y - lastRipple.y) > 36) {
        addRipple(x, y, 70, 1100);
        lastRipple = { x, y, t: now };
      }
    };

    const onDown = (e) => {
      const { x, y } = local(e);
      const now = performance.now();
      target.x = x;
      target.y = y;
      target.until = now + 4000;
      addRipple(x, y, 190, 1900);
      lastRipple = { x, y, t: now };
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    if (reduce) {
      for (let i = 0; i < 150; i++) update(1 / 30, 0);
      render(performance.now());
    } else {
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(host);
      host.addEventListener('pointermove', onMove, { passive: true });
      host.addEventListener('pointerdown', onDown, { passive: true });
      raf = requestAnimationFrame(frame);
      canvas._cleanup = () => {
        io.disconnect();
        host.removeEventListener('pointermove', onMove);
        host.removeEventListener('pointerdown', onDown);
      };
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (canvas._cleanup) canvas._cleanup();
    };
  }, [koi, pads, keepClear]);

  return <canvas ref={canvasRef} className="pond" aria-hidden="true" />;
}
