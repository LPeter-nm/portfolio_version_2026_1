'use client';

import type { KeyboardEvent, ReactNode } from 'react';

// Menu de jogo: além do Tab, as setas movem o cursor entre as opções.
export default function GameMenu({ label, children }: { label: string; children: ReactNode }) {
  const move = (e: KeyboardEvent<HTMLElement>) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const options = [...e.currentTarget.querySelectorAll<HTMLAnchorElement>('a')];
    const current = options.indexOf(document.activeElement as HTMLAnchorElement);
    if (current < 0) return;
    e.preventDefault();
    options[(current + step + options.length) % options.length].focus();
  };

  return (
    <nav aria-label={label} onKeyDown={move} className="title-menu">
      {children}
    </nav>
  );
}
