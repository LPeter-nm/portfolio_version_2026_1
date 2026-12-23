'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Category, Project } from '@/data/projects';

type Details = { title: string; summary: string; features: string[]; tech: string[] };
type Item = Project & Details;
type System = Details & { id: string; repo?: string; live?: string; images?: string[] };

type Labels = Record<
  | 'filter' | 'all' | 'web' | 'ai' | 'mobile' | 'code' | 'live' | 'private' | 'screens' | 'close'
  | 'prev' | 'next' | 'details' | 'features' | 'tech' | 'customTitle' | 'customNote',
  string
>;

const external = { target: '_blank', rel: 'noopener noreferrer' };

// O título é o botão do card: o ::after estica a área de clique para o card inteiro.
function CardButton({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="quest-title text-left after:absolute after:inset-0">
      {children}
    </button>
  );
}

function Tags({ list }: { list: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {list.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectList({ items, systems, labels }: { items: Item[]; systems: System[]; labels: Labels }) {
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [open, setOpen] = useState<System | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);

  const visible = items.filter((p) => filter === 'all' || p.categories.includes(filter));

  useEffect(() => {
    if (!open || !dialog.current) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    track.current?.scrollTo({ left: 0 });
  }, [open]);

  const slide = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth, behavior: 'smooth' });

  return (
    <>
      <div role="group" aria-label={labels.filter} className="mb-8 flex flex-wrap gap-2">
        {(['all', 'web', 'ai', 'mobile'] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className="button bg-surface text-sm aria-pressed:bg-gold aria-pressed:text-on-gold">
            {labels[key]}
          </button>
        ))}
      </div>

      <ul className="space-y-6">
        {visible.map((p) => (
          <li key={p.id} className="panel quest relative flex flex-col gap-5 p-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-xl">
              <h3 className="text-xl font-semibold">
                <CardButton onClick={() => setOpen(p)}>{p.title}</CardButton>
              </h3>
              <p className="mt-2 text-muted">{p.summary}</p>
              <Tags list={p.tech} />
              <p className="link mt-4 text-sm font-medium" aria-hidden>
                {labels.details}
              </p>
            </div>

            {p.images && (
              <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded border border-line bg-background sm:w-64">
                <Image src={p.images[0]} alt="" fill sizes="(min-width: 640px) 256px, 100vw" className="object-contain" />
                <span className="absolute right-2 bottom-2 rounded bg-background/90 px-2 py-1 text-xs">
                  {labels.screens}: {p.images.length}
                </span>
              </div>
            )}
          </li>
        ))}
      </ul>

      <h3 className="mt-16 text-xl font-semibold">{labels.customTitle}</h3>
      <p className="mt-2 max-w-2xl text-muted">{labels.customNote}</p>
      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {systems.map((s) => (
          <li key={s.id} className="panel quest relative p-5">
            <h4 className="font-semibold">
              <CardButton onClick={() => setOpen(s)}>{s.title}</CardButton>
            </h4>
            <p className="mt-1 text-muted">{s.summary}</p>
            <p className="mt-2 text-sm">{s.tech.join(', ')}</p>
            <p className="link mt-3 text-sm font-medium" aria-hidden>
              {labels.details}
            </p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        aria-labelledby="project-title"
        className="m-auto max-h-[92vh] w-[min(52rem,94vw)] overflow-y-auto rounded border-2 border-gold bg-surface p-0 text-foreground backdrop:bg-black/70">
        {open && (
          <div className="p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 id="project-title" className="font-pixel text-base leading-relaxed">
                {open.title}
              </h3>
              <button type="button" className="icon-button shrink-0" aria-label={labels.close} onClick={() => dialog.current?.close()}>
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-3 text-lg">{open.summary}</p>

            <h4 className="mt-6 font-semibold">{labels.features}</h4>
            <ul className="mt-2 space-y-1.5">
              {open.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden className="text-gold">▶</span>
                  {f}
                </li>
              ))}
            </ul>

            {open.images && (
              <div className="mt-6">
                <h4 className="font-semibold">{labels.screens}</h4>
                <div ref={track} className="mt-2 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3" tabIndex={0}>
                  {open.images.map((src, i) => (
                    <a key={src} href={src} {...external} className="relative aspect-video w-full shrink-0 snap-center bg-background">
                      <Image src={src} alt={`${open.title} ${i + 1}`} fill sizes="(min-width: 832px) 768px, 90vw" className="object-contain" />
                    </a>
                  ))}
                </div>
                <div className="mt-2 flex justify-center gap-4">
                  <button type="button" className="icon-button" aria-label={labels.prev} onClick={() => slide(-1)}>
                    <ChevronLeft className="size-5" />
                  </button>
                  <button type="button" className="icon-button" aria-label={labels.next} onClick={() => slide(1)}>
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              </div>
            )}

            <h4 className="mt-6 font-semibold">{labels.tech}</h4>
            <Tags list={open.tech} />

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {open.live && (
                <a className="button bg-gold text-on-gold" href={open.live} {...external}>
                  {labels.live}
                </a>
              )}
              {open.repo ? (
                <a className="button bg-surface" href={open.repo} {...external}>
                  {labels.code}
                </a>
              ) : (
                <span className="text-sm text-muted">{labels.private}</span>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
