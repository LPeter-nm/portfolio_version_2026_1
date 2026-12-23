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

// Capa do "cartucho": a primeira tela do projeto ou, sem tela, as iniciais em pixel.
function Cover({ title, image, wide }: { title: string; image?: string; wide?: boolean }) {
  const initials = title
    .split(' ')
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <div className={`cover ${wide ? 'aspect-[21/9]' : 'aspect-video'}`}>
      {image ? (
        <Image src={image} alt="" fill sizes={wide ? '(min-width: 1024px) 984px, 100vw' : '(min-width: 768px) 490px, 100vw'} className="object-cover object-top" />
      ) : (
        <span aria-hidden className="font-pixel text-3xl text-gold uppercase">{initials}</span>
      )}
    </div>
  );
}

export default function ProjectList({ items, systems, labels }: { items: Item[]; systems: System[]; labels: Labels }) {
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [open, setOpen] = useState<System | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const total = open?.images?.length ?? 0;

  const visible = items.filter((p) => filter === 'all' || p.categories.includes(filter));

  useEffect(() => {
    if (!open || !dialog.current) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    track.current?.scrollTo({ left: 0 });
  }, [open]);

  // A tela ampliada é um segundo <dialog> por cima da ficha: o Esc fecha só ela.
  useEffect(() => {
    if (zoom !== null && !viewer.current?.open) viewer.current?.showModal();
  }, [zoom]);

  const step = (dir: 1 | -1) => setZoom((i) => (i === null ? i : (i + dir + total) % total));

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

      <ul key={filter} className="grid gap-7 md:grid-cols-2">
        {visible.map((p, i) => (
          <li key={p.id} data-reveal className={filter === 'all' && i === 0 ? 'md:col-span-2' : undefined}>
            <div className="panel quest tilt relative flex h-full flex-col">
              <Cover title={p.title} image={p.images?.[0]} wide={filter === 'all' && i === 0} />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-semibold">
                  <CardButton onClick={() => setOpen(p)}>{p.title}</CardButton>
                </h3>
                <p className="mt-2 text-muted">{p.summary}</p>
                <div className="mt-auto">
                  <Tags list={p.tech} />
                  <p className="mt-4 flex justify-between text-sm font-medium" aria-hidden>
                    <span className="link">{labels.details}</span>
                    {p.images && (
                      <span className="text-muted">
                        {labels.screens}: {p.images.length}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <h3 data-reveal className="font-pixel mt-20 text-sm leading-relaxed">{labels.customTitle}</h3>
      <p className="mt-3 max-w-2xl text-muted">{labels.customNote}</p>
      <ul className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {systems.map((s) => (
          <li key={s.id} data-reveal>
            <div className="panel quest tilt relative flex h-full flex-col">
              <Cover title={s.title} image={s.images?.[0]} />
              <div className="flex flex-1 flex-col p-4">
                <h4 className="font-semibold">
                  <CardButton onClick={() => setOpen(s)}>{s.title}</CardButton>
                </h4>
                <p className="mt-1 text-sm text-muted">{s.summary}</p>
                <p className="mt-auto pt-3 text-sm">{s.tech.join(', ')}</p>
              </div>
            </div>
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
                    <button
                      key={src}
                      type="button"
                      onClick={() => setZoom(i)}
                      className="relative aspect-video w-full shrink-0 cursor-zoom-in snap-center bg-background">
                      <Image src={src} alt={`${open.title} ${i + 1}`} fill sizes="(min-width: 832px) 768px, 90vw" className="object-contain" />
                    </button>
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

      <dialog
        ref={viewer}
        onClose={() => setZoom(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
        aria-label={labels.screens}
        className="m-auto h-[94vh] max-h-none w-[96vw] max-w-none rounded border-2 border-gold bg-surface p-0 text-foreground backdrop:bg-black/85">
        {zoom !== null && open?.images && (
          <div className="flex h-full flex-col gap-3 p-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-muted">
                {zoom + 1} / {total}
              </p>
              <button type="button" className="icon-button" aria-label={labels.close} onClick={() => viewer.current?.close()}>
                <X className="size-5" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image src={open.images[zoom]} alt={`${open.title} ${zoom + 1}`} fill sizes="96vw" className="object-contain" />
            </div>
            {total > 1 && (
              <div className="flex justify-center gap-4">
                <button type="button" className="icon-button" aria-label={labels.prev} onClick={() => step(-1)}>
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" className="icon-button" aria-label={labels.next} onClick={() => step(1)}>
                  <ChevronRight className="size-5" />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
