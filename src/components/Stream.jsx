import { useEffect, useRef } from 'react';
import { MAX_BEND, SEGMENTS, clamp, wrap, makeKoi, drawKoi } from '../koi';

/*
  The thread of the page: a river that winds past every station
  (any element with data-dock), and one koi that
  swims along it as the visitor scrolls.
*/
export default function Stream() {
  const svgRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const canvas = canvasRef.current;
    const host = svg.parentElement;
    const ctx = canvas.getContext('2d');
    const paths = svg.querySelectorAll('path');
    const spine = paths[0];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let length = 0;
    let top = 0;
    let raf = 0;
    let last = performance.now();
    let time = 0;
    let fish = null;
    let pool = null;

    const layout = () => {
      const w = host.clientWidth;
      const h = host.offsetHeight;
      top = host.getBoundingClientRect().top + window.scrollY;
      const narrow = w < 860;
      const mid = narrow ? 20 : Math.max(60, (w - 1120) / 4);
      const sway = narrow ? 4 : 14;
      const pts = [{ x: mid, y: 0 }];
      host.querySelectorAll('[data-dock]').forEach((el, i) => {
        pts.push({ x: mid + (i % 2 ? -sway : sway), y: el.offsetTop + el.offsetHeight / 2 });
      });
      // leave the margin and open out into the contact pool
      const end = host.querySelector('[data-pool]');
      const poolTop = end.offsetTop;
      pts.push({ x: mid, y: poolTop - 150 });
      pts.push({ x: w / 2, y: poolTop + 130 });
      pool = {
        enter: poolTop + 100,
        x: w / 2,
        y: poolTop + end.offsetHeight * 0.55,
        rx: Math.min(440, w * 0.4),
        ry: end.offsetHeight * 0.3,
      };
      let d = `M${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const my = (a.y + b.y) / 2;
        d += ` C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
      }
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      paths.forEach((p) => p.setAttribute('d', d));
      length = spine.getTotalLength();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // The path only ever runs downwards, so search it by height.
    const pointAtY = (y) => {
      let lo = 0;
      let hi = length;
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2;
        if (spine.getPointAtLength(mid).y < y) lo = mid;
        else hi = mid;
      }
      return spine.getPointAtLength(lo);
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      const y = window.scrollY + window.innerHeight * 0.55 - top;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (y < 40) {
        fish = null;
        return;
      }
      const narrow = window.innerWidth < 860;
      const arrived = y > pool.enter;
      const s = arrived ? (narrow ? 0.7 : 1) : narrow ? 0.45 : 0.65;
      // In the pool the koi circles; before that it follows the river.
      const goal = arrived
        ? { x: pool.x + Math.cos(time * 0.45) * pool.rx, y: pool.y + Math.sin(time * 0.45) * pool.ry }
        : pointAtY(y);
      const gx = goal.x;
      const gy = goal.y;
      if (!fish) {
        fish = makeKoi(100, 100);
        fish.scale = 1;
        fish.angle = Math.PI / 2;
        fish.segs.forEach((p, i) => Object.assign(p, { x: gx, y: gy - i * 9 }));
      }
      const head = fish.segs[0];
      const dx = gx - head.x;
      const dy = gy - head.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 1) {
        fish.angle += clamp(wrap(Math.atan2(dy, dx) - fish.angle), -5 * dt, 5 * dt);
        const step = Math.min(dist, Math.max(28, dist * 3) * dt);
        head.x += Math.cos(fish.angle) * step;
        head.y += Math.sin(fish.angle) * step;
        // stay in the margin, clear of the text
        if (y < pool.enter - 260) head.x = clamp(head.x, goal.x - 10, goal.x + 10);
      }
      let prev = fish.angle;
      for (let i = 1; i < SEGMENTS; i++) {
        const a = fish.segs[i - 1];
        const b = fish.segs[i];
        const next = prev + clamp(wrap(Math.atan2(a.y - b.y, a.x - b.x) - prev), -MAX_BEND, MAX_BEND);
        b.x = a.x - Math.cos(next) * 9 * s;
        b.y = a.y - Math.sin(next) * 9 * s;
        prev = next;
      }
      fish.swim = 0.8 + Math.min(dist / 200, 1);
      ctx.save();
      ctx.translate(0, top - window.scrollY);
      drawKoi(ctx, fish, time, s);
      ctx.restore();
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(host);
    window.addEventListener('resize', layout);
    if (!reduce) raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', layout);
    };
  }, []);

  return (
    <>
      <svg ref={svgRef} className="river" aria-hidden="true" preserveAspectRatio="none">
        <path className="river-bed" />
        <path className="river-glow" />
        <path className="river-flow" />
      </svg>
      <canvas ref={canvasRef} className="swimmer" aria-hidden="true" />
    </>
  );
}
