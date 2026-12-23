'use client';

import { useEffect, useRef } from 'react';

type Star = { x: number; y: number; depth: number };

// Céu de pixels: três profundidades que andam sozinhas, seguem o mouse e a rolagem, com estrelas cadentes.
export default function Scene() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let shot: { x: number; y: number; life: number } | null = null;
    let frame = 0;
    const mouse = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    let color = '';
    let gold = '';

    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      color = css.getPropertyValue('--star').trim();
      gold = css.getPropertyValue('--color-gold').trim() || '#f5b301';
    };

    const resize = () => {
      width = el.width = window.innerWidth;
      height = el.height = window.innerHeight;
      stars = Array.from({ length: Math.min(160, Math.round((width * height) / 9000)) }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: (i % 3) + 1,
      }));
    };

    const wrap = (v: number, max: number) => ((v % max) + max) % max;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      eased.x += (mouse.x - eased.x) * 0.05;
      eased.y += (mouse.y - eased.y) * 0.05;
      stars.forEach((s, i) => {
        const x = wrap(s.x - time * 0.004 * s.depth - eased.x * 14 * s.depth, width);
        const y = wrap(s.y - window.scrollY * 0.08 * s.depth - eased.y * 10 * s.depth, height);
        ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(time / 900 + i));
        ctx.fillStyle = i % 11 === 0 ? gold : color;
        ctx.fillRect(Math.round(x), Math.round(y), s.depth, s.depth);
      });

      if (!shot && Math.random() < 0.004) shot = { x: Math.random() * width, y: Math.random() * height * 0.4, life: 1 };
      if (shot) {
        ctx.fillStyle = gold;
        for (let i = 0; i < 10; i++) {
          ctx.globalAlpha = shot.life * (1 - i / 10);
          ctx.fillRect(shot.x - i * 8, shot.y - i * 4, 4, 4);
        }
        shot.x += 9;
        shot.y += 4.5;
        shot.life -= 0.016;
        if (shot.life <= 0) shot = null;
      }
      ctx.globalAlpha = 1;
      if (!still) frame = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      mouse.x = e.clientX / width - 0.5;
      mouse.y = e.clientY / height - 0.5;
    };
    const themes = new MutationObserver(() => {
      readColors();
      if (still) draw(0);
    });

    readColors();
    resize();
    draw(0);
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      themes.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
