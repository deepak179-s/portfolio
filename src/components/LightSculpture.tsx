"use client";

import { useEffect, useRef } from "react";

// Project a twisted band of filaments onto a 640-unit square.
function draw(ctx: CanvasRenderingContext2D, time: number, tilt: number) {
  const { sin, cos, PI } = Math;
  ctx.clearRect(-40, -40, 720, 720);
  const gradient = ctx.createLinearGradient(145, 75, 476, 562);
  ["#ffc495", "#ff729a", "#dc69ff", "#8b63ff", "#5c99ff", "#78faff"].forEach(
    (color, i) => gradient.addColorStop(i / 5, color)
  );
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 1.05;
  ctx.globalCompositeOperation = "lighter";

  const steps = 256;
  const strands = 84;
  // Cache the center and the two axes of each cross section once per frame.
  const frames = Array.from({ length: steps }, (_, i) => {
    const a = i * 2 * PI / steps;
    const twist = 1.5 * a + 0.48 * sin(time) + tilt;
    const radius = 192 + 32 * sin(3 * a + time * .4);
    const x = cos(a - .65), y = sin(a - .65);
    return {
      x: 320 + radius * x,
      y: 320 + radius * y * .86 + 44 * sin(2 * a + time * .6),
      ux: 92 * x * cos(twist),
      uy: 82 * y * cos(twist) + 78 * sin(twist),
      vx: -48 * x * sin(twist),
      vy: -44 * y * sin(twist) + 38 * cos(twist),
    };
  });

  for (let j = 0; j < strands; j++) {
    const phase = PI * j / strands;
    const u = cos(phase), v = sin(phase);
    ctx.globalAlpha = .32 + .21 * cos(phase * 6 + time * 2);
    ctx.beginPath();
    for (const sign of [1, -1]) {
      for (const f of frames) {
        ctx.lineTo(f.x + sign * (u * f.ux + v * f.vx), f.y + sign * (u * f.uy + v * f.vy));
      }
    }
    ctx.closePath();
    ctx.stroke();
  }
}

export default function LightSculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, id = 0, last = 0, time = 0, tilt = 0, target = 0;
    const tick = (now: number) => {
      if (now - last >= 1000 / 30) {
        time += Math.min(now - last, 60) * .00042;
        last = now;
        tilt += (target - tilt) * .06;
        draw(ctx, time, tilt);
      }
      id = requestAnimationFrame(tick);
    };
    const refresh = () => {
      cancelAnimationFrame(id);
      if (!visible || document.hidden) return;
      const size = Math.min(1440, Math.round(el.clientWidth * Math.min(2, devicePixelRatio)));
      el.width = el.height = size;
      ctx.translate(size * .045, size * .045);
      ctx.scale(size * .91 / 640, size * .91 / 640);
      draw(ctx, time, tilt);
      if (!reduced.matches) id = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(el);
    const move = (event: PointerEvent) => {
      target = (event.clientX / innerWidth - .5) + (event.clientY / innerHeight - .5) * .55;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("resize", refresh);
    document.addEventListener("visibilitychange", refresh);
    reduced.addEventListener("change", refresh);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", refresh);
      document.removeEventListener("visibilitychange", refresh);
      reduced.removeEventListener("change", refresh);
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" className="sculpture" />;
}
