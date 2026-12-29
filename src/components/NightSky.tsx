"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function NightSky({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const offset = useTransform(scrollY, [0, 1100], [0, 160]);

  useEffect(() => {
    const surface = canvas.current!;
    const ctx = surface.getContext("2d");
    if (!ctx || reduce || paused) return;
    const hero = surface.closest("section")!;
    let width = 0, height = 0, frame = 0, last = 0, elapsed = 0, visible = false;
    let x = .5, y = .5, tx = x, ty = y;
    const stars = Array.from({length: 165}, () => ({
      x: Math.random(), y: Math.random() ** 1.65, depth: Math.random(),
      phase: Math.random() * Math.PI * 2,
    }));
    const fit = () => {
      width = surface.clientWidth;
      height = surface.clientHeight;
      const scale = Math.min(window.devicePixelRatio, 2);
      surface.width = width * scale;
      surface.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    };
    const point = (event: PointerEvent) => {
      const box = surface.getBoundingClientRect();
      tx = (event.clientX - box.left) / width;
      ty = (event.clientY - box.top) / height;
    };
    const paint = (now: number) => {
      frame = requestAnimationFrame(paint);
      if (now - last < 32) return;
      elapsed += Math.min(now - last, 70) / 1000;
      last = now;
      x += (tx - x) * .095;
      y += (ty - y) * .095;
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const { depth, phase } = star;
        const px = star.x * width + depth * ((.5 - x) * 42 + 6 * Math.sin(elapsed * .4 + phase));
        const py = star.y * height + depth * ((.5 - y) * 34 + 8 * Math.cos(elapsed * .55 + phase));
        const distance = Math.hypot(x * width - px, y * height - py);
        const near = Math.max(0, 1 - distance / 145);
        const light = .45 + .33 * Math.sin(phase + elapsed * (depth + .45));
        const radius = .28 + depth * .87 + near * 1.1;
        ctx.globalAlpha = Math.min(1, light + near) * (1 - star.y * .64);
        ctx.fillStyle = depth > .84 ? "#ffdbbc" : "#f0eaff";
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, 2 * Math.PI);
        ctx.fill();
        if (near > .15) {
          ctx.globalAlpha = near * .28;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x * width, y * height);
          ctx.strokeStyle = "#eadbff";
          ctx.lineWidth = .65;
          ctx.stroke();
        }
      }
      // Each meteor crosses a different part of the sky.
      const cycle = elapsed / 5.4;
      const t = (cycle % 1) * 3.2;
      if (t < 1) {
        const n = Math.floor(cycle);
        const mx = width * (.62 + (n * .23) % .45) - t * Math.min(360, width * .42);
        const my = height * (.03 + (n * .09) % .26 + t * .31);
        const dx = Math.min(120, width * .14);
        const dy = height * .103;
        const trail = ctx.createLinearGradient(mx, my, mx + dx, my - dy);
        trail.addColorStop(0, "#fff4ee");
        trail.addColorStop(1, "transparent");
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.lineTo(mx + dx, my - dy);
        ctx.stroke();
      }
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden) frame = requestAnimationFrame(paint);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    const size = new ResizeObserver(fit);
    size.observe(surface);
    observer.observe(hero);
    hero.addEventListener("pointermove", point);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      hero.removeEventListener("pointermove", point);
      document.removeEventListener("visibilitychange", schedule);
      ctx.clearRect(0, 0, width, height);
    };
  }, [paused, reduce]);

  return (
    <div aria-hidden="true" className="scene">
      <motion.div className="landscape" style={{y: reduce || paused ? 0 : offset}}>
        <Image src="/horizon.webp" alt="" preload unoptimized fill sizes="100vw" />
      </motion.div>
      <canvas ref={canvas} />
    </div>
  );
}
