import { FileText, Github, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';
import Effects from '@/components/effects';
import GameMenu from '@/components/game-menu';
import ProjectList from '@/components/project-list';
import Scene from '@/components/scene';
import ThemeToggle from '@/components/theme-toggle';
import Typewriter from '@/components/typewriter';
import { customSystems, projects, skills } from '@/data/projects';
import { routing } from '@/i18n/routing';

// Refaz a página uma vez por dia para a idade ficar certa.
export const revalidate = 86400;

const EMAIL = 'p.gabrielnm2502@gmail.com';

const contacts = [
  { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/pedro-gabriel-488a05284/' },
  { icon: Phone, label: '+55 (86) 98824-2498', href: 'https://wa.me/5586988242498' },
  { icon: Github, label: 'GitHub: LPeter-nm', href: 'https://github.com/LPeter-nm' },
  { icon: Github, label: 'GitHub: LPeter-nm2502', href: 'https://github.com/LPeter-nm2502' },
  { icon: Instagram, label: '@pedin_nm', href: 'https://www.instagram.com/pedin_nm/' },
];

function age() {
  const today = new Date();
  const birthdayPassed = today.getMonth() > 1 || (today.getMonth() === 1 && today.getDate() >= 25);
  return today.getFullYear() - 2005 - (birthdayPassed ? 0 : 1);
}

type Entry = { title: string; place: string; period: string; text: string };

function Timeline({ heading, entries }: { heading: string; entries: Entry[] }) {
  return (
    <div>
      <h3 className="mb-6 text-lg font-semibold">{heading}</h3>
      <ol className="quest-line space-y-8 pl-6">
        {entries.map((e) => (
          <li key={e.title + e.period} data-reveal className="panel relative p-4">
            <span aria-hidden className="node" />
            <p className="text-sm text-muted">{e.period}</p>
            <h4 className="font-semibold">{e.title}</h4>
            <p className="text-sm text-muted">{e.place}</p>
            <p className="mt-2">{e.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const items = projects.map((p) => ({
    ...p,
    title: t(`projects.items.${p.id}.title`),
    summary: t(`projects.items.${p.id}.summary`),
    features: t.raw(`projects.items.${p.id}.features`) as string[],
  }));

  const systems = customSystems.map((c) => ({
    ...c,
    title: t(`custom.items.${c.id}.title`),
    summary: t(`custom.items.${c.id}.summary`),
    features: t.raw(`custom.items.${c.id}.features`) as string[],
  }));

  const nav = ['projects', 'experience', 'skills', 'contact'] as const;

  return (
    <>
      <Scene />
      <Effects />
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:bg-gold focus:p-2 focus:text-on-gold">
        {t('common.skip')}
      </a>

      <header className="hud fixed inset-x-0 top-0 z-10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <a href="#top" className="hud-part font-pixel text-xs">
            LPeter
          </a>
          <nav className="hud-part hud-nav order-last flex w-full justify-between gap-4 text-sm sm:order-none sm:w-auto sm:justify-start">
            {nav.map((id) => (
              <a key={id} href={`#${id}`} className="hover:text-accent">
                {t(`nav.${id}`)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <nav aria-label={t('common.language')} className="flex text-sm uppercase">
              {routing.locales.map((l) => (
                <Link
                  key={l}
                  href={`/${l}`}
                  aria-current={l === locale ? 'page' : undefined}
                  className="rounded px-2 py-1 text-muted aria-[current=page]:font-semibold aria-[current=page]:text-accent">
                  {l}
                </Link>
              ))}
            </nav>
            <ThemeToggle label={t('common.theme')} />
          </div>
        </div>
        <div aria-hidden className="hud-part xp" />
      </header>

      <main id="top" className="wrap">
        <section className="hero">
          <div aria-hidden className="floor" />
          <h1 className="font-pixel title-shadow flex min-h-[3.5em] items-center text-lg leading-relaxed sm:text-2xl md:text-4xl md:leading-relaxed">
            <Typewriter words={['Pedro Gabriel', t('hero.role')]} />
          </h1>
          <p className="mt-1 flex flex-wrap items-center justify-center gap-3 font-medium">
            <span className="font-pixel rounded-sm bg-gold px-2 py-1 text-[0.65rem] text-on-gold">
              {t('hero.level', { age: age() })}
            </span>
          </p>

          <GameMenu label={t('hero.menu')}>
            <div className="portrait">
              <div className="corners float p-4">
                <Image src="/avatar.jpg" alt={t('hero.photo')} width={288} height={288} priority className="size-48 md:size-60" />
              </div>
            </div>
            {nav.map((id) => (
              <a key={id} href={`#${id}`} className={`option option-${id}`}>
                {t(`nav.${id}`)}
              </a>
            ))}
          </GameMenu>

          <a href="#about" className="scroll-cue">
            {t('hero.scroll')}
            <span aria-hidden>▼</span>
          </a>
        </section>

        <section id="about" className="pb-8">
          <div data-reveal className="panel mx-auto max-w-2xl p-6">
            <p className="text-lg">{t('hero.intro')}</p>
            <p className="mt-3 text-muted">{t('hero.goal')}</p>
            <a href="/curriculoPedroGabriel.pdf" target="_blank" className="button mt-6 bg-gold text-on-gold">
              <FileText className="size-4" />
              {t('hero.resume')}
            </a>
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="title">{t('projects.title')}</h2>
          <ProjectList
            items={items}
            systems={systems}
            labels={{
              filter: t('projects.filter'),
              all: t('projects.all'),
              web: t('projects.web'),
              ai: t('projects.ai'),
              mobile: t('projects.mobile'),
              code: t('projects.code'),
              live: t('projects.live'),
              private: t('projects.private'),
              screens: t('projects.screens'),
              close: t('projects.close'),
              prev: t('projects.prev'),
              next: t('projects.next'),
              details: t('projects.details'),
              features: t('projects.features'),
              tech: t('projects.tech'),
              customTitle: t('custom.title'),
              customNote: t('custom.note'),
            }}
          />
        </section>

        <section id="experience" className="section">
          <h2 className="title">{t('experience.title')}</h2>
          <div className="grid gap-12 md:grid-cols-2">
            <Timeline heading={t('experience.work')} entries={t.raw('experience.jobs')} />
            <Timeline heading={t('experience.education')} entries={t.raw('experience.studies')} />
          </div>
        </section>

        <section id="skills" className="section">
          <h2 className="title">{t('skills.title')}</h2>
          <dl className="grid gap-8 sm:grid-cols-2">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group} data-reveal className="panel p-5">
                <dt className="font-pixel mb-4 text-[0.7rem] leading-relaxed">{t(`skills.${group}`)}</dt>
                <dd className="flex flex-wrap gap-2">
                  {list.map((s, i) => (
                    <span key={s} className="tag slot" style={{ animationDelay: `${i * 70}ms` }}>
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-2xl text-muted">{t('skills.soft')}</p>
        </section>

        <section id="contact" className="section">
          <h2 className="title">{t('contact.title')}</h2>
          <p className="max-w-xl">{t('contact.intro')}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {contacts.map(({ icon: Icon, label, href }) => (
              <li key={href} data-reveal>
                <a href={href} target="_blank" rel="noopener noreferrer" className="panel tilt flex items-center gap-3 p-4 break-all hover:text-accent">
                  <Icon className="size-5 shrink-0 text-accent" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
