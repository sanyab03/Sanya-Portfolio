import { useEffect, useRef } from 'react';
import { TAU, MAX_BEND, SEGMENTS, rand, clamp, wrap, makeKoi, drawKoi } from '../koi';

/*
  Koi pond on a canvas that fills its parent.
  - Tap the water to drop food; the koi race for it.
  - Moving the pointer makes ripples.
*/
const PADS = [
  { fx: 0.04, fy: 0.16, r: 38 },
  { fx: 0.97, fy: 0.2, r: 50 },
  { fx: 0.56, fy: 0.82, r: 34 },
];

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

export default function Pond({ koi = 5, pads = true, onEat, calm = false }) {
  const canvasRef = useRef(null);

  const eatRef = useRef(onEat);
  useEffect(() => {
    eatRef.current = onEat;
  }, [onEat]);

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
    let food = [];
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
      while (fish.length < count) {
        const k = makeKoi(w, h);
        if (calm && w > 760) {
          // start out at the sides, away from the words
          const x = w * (fish.length % 2 ? 0.86 : 0.14);
          const dx = x - k.segs[0].x;
          k.segs.forEach((p) => (p.x += dx));
          k.angle = Math.PI / 2;
          k.segs.forEach((p, i) => Object.assign(p, { x, y: k.segs[0].y - i * 9 }));
        }
        fish.push(k);
      }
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
        let pellet = null;
        let near = Infinity;
        food.forEach((f) => {
          const d = Math.hypot(f.x - head.x, f.y - head.y);
          if (d < near) {
            near = d;
            pellet = f;
          }
        });
        if (pellet) {
          desired = Math.atan2(pellet.y - head.y, pellet.x - head.x);
          turn = 2.6;
          boost = near < 50 ? 2 : 3.4;
          if (near < 18 * s) {
            food = food.filter((f) => f !== pellet);
            addRipple(pellet.x, pellet.y, 80, 900);
            eatRef.current?.();
          }
        } else if (calm && w > 760 && Math.hypot((head.x - w / 2) / 470, (head.y - h / 2) / (h * 0.55)) < 1) {
          desired = Math.atan2((head.y - h / 2) * 0.3, head.x - w / 2 || 1);
          turn = 1.8;
          boost = 1.6;
        } else if (head.x < m || head.x > w - m || head.y < m || head.y > h - m) {
          desired = Math.atan2(h / 2 - head.y, w / 2 - head.x);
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
      ctx.fillStyle = '#f6b02a';
      food.forEach((f) => {
        ctx.beginPath();
        ctx.arc(f.x, f.y, 4.5, 0, TAU);
        ctx.fill();
      });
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
      if (e.target.closest('a, button')) return;
      const { x, y } = local(e);
      const now = performance.now();
      target.x = x;
      target.y = y;
      if (food.length < 12) food.push({ x, y });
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
  }, [koi, pads, calm]);

  return <canvas ref={canvasRef} className="pond" aria-hidden="true" />;
}
