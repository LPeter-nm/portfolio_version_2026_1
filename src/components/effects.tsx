'use client';

import { useEffect } from 'react';

// Liga os efeitos da página: entrada ao rolar, inclinação dos cards, barra de progresso e menu do topo.
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;

    // Entrada ao rolar. Sem JavaScript nada fica escondido, porque a classe só é posta aqui.
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute('data-shown', '');
          seen.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    const watch = () => document.querySelectorAll('[data-reveal]:not([data-shown])').forEach((el) => seen.observe(el));
    root.classList.add('reveal');
    watch();
    const added = new MutationObserver(watch); // cards novos quando o filtro muda
    added.observe(document.body, { childList: true, subtree: true });

    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--progress', String(max > 0 ? window.scrollY / max : 0));
      root.toggleAttribute('data-scrolled', window.scrollY > window.innerHeight * 0.45);
      const current = [...document.querySelectorAll('main section[id]')]
        .filter((s) => s.getBoundingClientRect().top < window.innerHeight * 0.4)
        .pop()?.id;
      document.querySelectorAll('.hud-nav a').forEach((a) => a.toggleAttribute('data-active', a.getAttribute('href') === `#${current}`));
    };

    let tilted: HTMLElement | null = null;
    const flat = () => {
      tilted?.style.removeProperty('--rx');
      tilted?.style.removeProperty('--ry');
      tilted = null;
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const card = (e.target as Element).closest<HTMLElement>('.tilt');
      if (card !== tilted) flat();
      if (!card) return;
      tilted = card;
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width;
      const y = (e.clientY - box.top) / box.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.setProperty('--rx', `${(0.5 - y) * 7}deg`);
      card.style.setProperty('--ry', `${(x - 0.5) * 9}deg`);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer);
    return () => {
      seen.disconnect();
      added.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return null;
}
