'use client';

import { useEffect, useState } from 'react';

// Digita e apaga o nome e a função, em ciclo. Começa com o nome completo (bom para busca e sem piscar).
export default function Typewriter({ words }: { words: string[] }) {
  const [{ word, length, erasing }, setState] = useState({ word: 0, length: words[0].length, erasing: false });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const full = words[word].length;
    const wait = !erasing && length === full ? 2200 : erasing ? 45 : 95;
    const timer = setTimeout(() => {
      setState((s) => {
        if (!s.erasing && s.length === full) return { ...s, erasing: true };
        if (s.erasing && s.length === 0) return { word: (s.word + 1) % words.length, length: 0, erasing: false };
        return { ...s, length: s.length + (s.erasing ? -1 : 1) };
      });
    }, wait);
    return () => clearTimeout(timer);
  }, [word, length, erasing, words]);

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden>
        {words[word].slice(0, length)}
        <span className="caret" />
      </span>
    </>
  );
}
