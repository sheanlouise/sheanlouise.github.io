import { useState } from 'react';
import {
  LuArrowUpRight,
  LuBriefcaseBusiness,
  LuCheck,
  LuFolderOpen,
  LuGauge,
  LuGlobe,
  LuGraduationCap,
  LuLayers,
  LuMail,
  LuMapPin,
  LuPhone,
  LuRocket,
  LuSparkles,
  LuSquareTerminal,
  LuUser,
} from 'react-icons/lu';
import {
  profile,
  experience,
  education,
  skills,
  projects,
  wordpress,
  wordpressSitesLabel,
  interests,
  yearsExperience,
} from '../data/resume';
import { formatTime, useNow } from '../hooks';
import { SocialIcon } from './Icons';

const shots = import.meta.glob('../assets/projects/*.webp', { eager: true, import: 'default' });
const shotFor = (name) => shots[`../assets/projects/${name}.webp`];

// One tile of the bento grid. The number in the corner is the card's order on the page.
function Card({ id, index, icon: Icon, title, subtitle, className = '', tone = 'light', children }) {
  const tones = {
    light:
      'border-stone-200/80 bg-white/80 shadow-[0_18px_40px_-24px_rgba(61,29,19,0.25)] dark:border-stone-800 dark:bg-stone-900/70',
    dark: 'border-stone-800 bg-stone-900 text-stone-300 shadow-[0_18px_40px_-20px_rgba(28,25,23,0.6)] dark:bg-stone-900/90',
  };
  const isDark = tone === 'dark';
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`reveal relative flex scroll-mt-24 flex-col overflow-hidden rounded-[1.75rem] border p-6 backdrop-blur sm:p-7 ${tones[tone]} ${className}`}
    >
      <header className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-clay-500 text-white shadow-md shadow-clay-500/30">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <h2
            id={`${id}-title`}
            className={`text-base font-bold uppercase tracking-[0.14em] ${isDark ? 'text-white' : ''}`}
          >
            {title}
          </h2>
        </div>
        <span
          aria-hidden="true"
          className={`font-display text-sm font-semibold tabular-nums ${isDark ? 'text-stone-500' : 'text-stone-300 dark:text-stone-600'}`}
        >
          {String(index).padStart(2, '0')}
        </span>
      </header>
      {subtitle && (
        <p className={`mt-3 text-sm ${isDark ? 'text-stone-400' : 'text-stone-500 dark:text-stone-400'}`}>{subtitle}</p>
      )}
      <div className="mt-6 flex flex-1 flex-col">{children}</div>
    </section>
  );
}

function Chip({ children }) {
  return (
    <li className="rounded-full bg-clay-50 px-2.5 py-0.5 text-xs font-medium text-clay-700 ring-1 ring-clay-100 dark:bg-clay-900/30 dark:text-clay-200 dark:ring-clay-800/60">
      {children}
    </li>
  );
}

const github = profile.socials.find((s) => s.icon === 'github');

export function Projects({ index, className }) {
  return (
    <Card
      id="projects"
      index={index}
      icon={LuFolderOpen}
      title="Projects"
      subtitle="Apps I designed, built and run myself."
      className={className}
    >
      <ul className="mb-6 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => {
          const host = p.url?.replace(/^https?:\/\//, '');
          const shot = p.image && shotFor(p.image);
          const body = (
            <>
              <div className="overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-stone-700">
                <div className="flex items-center gap-1.5 border-b border-stone-200 bg-stone-50 px-3 py-2 dark:border-stone-700 dark:bg-stone-800">
                  <span className="size-2 rounded-full bg-[#ff5f57]" />
                  <span className="size-2 rounded-full bg-[#febc2e]" />
                  <span className="size-2 rounded-full bg-[#28c840]" />
                  <span className="ml-2 truncate text-[11px] text-stone-400">{host ?? p.status}</span>
                </div>
                {shot ? (
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={shot}
                      alt={`Screenshot of ${p.name}`}
                      width="800"
                      height="500"
                      loading="lazy"
                      className="size-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10]" style={{ background: p.accent ?? '#e7e5e4' }} />
                )}
              </div>
              <div className="px-1 pb-1 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-lg font-semibold">
                    <span className="size-2.5 rounded-full" style={{ background: p.accent }} aria-hidden="true" />
                    {p.name}
                  </h3>
                  {p.url ? (
                    <LuArrowUpRight
                      className="size-5 shrink-0 text-stone-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay-500"
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="rounded-full bg-stone-200 px-2.5 py-0.5 text-xs font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                      {p.status}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed">{p.description}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Built with">
                  {p.stack.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </ul>
              </div>
            </>
          );
          const cls =
            'block h-full rounded-2xl border border-stone-200/80 bg-stone-50/70 p-2.5 dark:border-stone-800 dark:bg-stone-950/40';
          return (
            <li key={p.name}>
              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group ${cls} transition hover:-translate-y-1 hover:border-clay-300 hover:shadow-xl hover:shadow-clay-900/10 dark:hover:border-clay-700`}
                >
                  {body}
                </a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/80 pt-5 text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
          {projects.filter((p) => p.url).length} apps live · designed, built and hosted by me
        </span>
        {github && (
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-stone-700 transition hover:text-clay-600 dark:text-stone-200 dark:hover:text-clay-300"
          >
            <SocialIcon name="github" /> More on GitHub <LuArrowUpRight aria-hidden="true" />
          </a>
        )}
      </p>
    </Card>
  );
}

export function About({ index, className }) {
  const stats = [
    { value: `${yearsExperience}+`, label: 'years in web development' },
    { value: wordpressSitesLabel, label: 'WordPress sites' },
    { value: String(projects.length), label: 'apps of my own' },
  ];
  return (
    <Card id="about" index={index} icon={LuUser} title="About" subtitle="Who I am and how I work." className={className}>
      <p className="leading-relaxed">{profile.summary}</p>
      <dl className="mt-6 grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-clay-50 p-3 text-center dark:bg-clay-900/20">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-3xl font-bold text-clay-600 dark:text-clay-300">{s.value}</dd>
            <dd className="mt-1 text-[11px] leading-snug text-stone-500 dark:text-stone-400" aria-hidden="true">
              {s.label}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 flex items-start gap-2 text-sm text-stone-500 dark:text-stone-400">
        <LuMapPin className="mt-0.5 shrink-0 text-clay-500 dark:text-clay-400" aria-hidden="true" />
        {profile.location}
      </p>
    </Card>
  );
}

// Hide "dev" in site names (e.g. staging copies like "tfonlinedev").
const cleanSiteName = (name) =>
  name
    .replace(/[\s._-]*\bdev\b[\s._-]*/gi, ' ')
    .replace(/dev$/i, '')
    .trim();

export function Portfolio({ index, className }) {
  const [open, setOpen] = useState(wordpress.sectors[0]?.name ?? null);
  const active = wordpress.sectors.find((s) => s.name === open);

  return (
    <Card
      id="portfolio"
      index={index}
      icon={LuGlobe}
      title="WordPress"
      subtitle="Client sites, by industry. Tap one to see the sites."
      tone="dark"
      className={className}
    >
      <p className="font-display text-6xl font-bold text-clay-300">{wordpressSitesLabel}</p>
      <p className="mt-2 max-w-prose leading-relaxed">{wordpress.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Industries">
        {wordpress.sectors.map((s) => {
          const isOpen = s.name === open;
          return (
            <li key={s.name}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : s.name)}
                aria-expanded={isOpen}
                aria-controls="portfolio-sites"
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${
                  isOpen
                    ? 'border-clay-600 bg-clay-600 text-white'
                    : 'border-stone-700 text-stone-200 hover:border-clay-400 hover:text-white'
                }`}
              >
                {s.name}
                <span className={`text-xs ${isOpen ? 'text-clay-100' : 'text-stone-500'}`}>{s.sites.length}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div id="portfolio-sites" aria-live="polite">
        {active && (
          <ul key={active.name} className="mt-5 grid gap-x-6 gap-y-2 border-t border-stone-800 pt-5 sm:grid-cols-2">
            {active.sites.map((site) => (
              <li key={site} className="flex items-center gap-3 text-sm text-stone-100">
                <span className="size-1.5 shrink-0 rounded-full bg-clay-400" aria-hidden="true" />
                {cleanSiteName(site)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}

export function Experience({ index, className }) {
  return (
    <Card
      id="experience"
      index={index}
      icon={LuBriefcaseBusiness}
      title="Experience"
      subtitle={`${yearsExperience}+ years, from my first Laravel apps to WordPress work for Australian agencies.`}
      className={className}
    >
      <ol className="relative space-y-7 border-l border-dashed border-stone-300 pl-6 dark:border-stone-700">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span
              className={`absolute -left-[31px] top-1 size-3 rounded-full ring-4 ring-white dark:ring-stone-900 ${
                i === 0 ? 'bg-clay-500' : 'bg-stone-300 dark:bg-stone-600'
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold">
                {job.company} <span className="font-sans text-sm font-normal text-stone-500">· {job.role}</span>
              </h3>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-600 dark:text-clay-300">{job.period}</p>
            </div>
            {job.place && <p className="text-sm text-stone-500">{job.place}</p>}
            <ul className="mt-2 space-y-1.5 text-sm">
              {job.points.map((point) => (
                <li key={point} className="flex gap-2.5 leading-relaxed">
                  <LuCheck className="mt-1 shrink-0 text-clay-500 dark:text-clay-400" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {job.tags.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
                {job.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Card>
  );
}

export function Skills({ index, className }) {
  return (
    <Card id="skills" index={index} icon={LuLayers} title="Skills" subtitle="What I work with, end to end." className={className}>
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group}>
            <h3 className="mb-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
              {g.group}
            </h3>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-sm text-stone-800 transition hover:border-clay-300 dark:border-stone-700 dark:bg-stone-800/60 dark:text-stone-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  );
}

const interestIcons = { ai: LuSparkles, rocket: LuRocket, terminal: LuSquareTerminal, gauge: LuGauge };

export function Interests({ index, className }) {
  return (
    <Card id="interests" index={index} icon={LuSparkles} title="Interests" subtitle="What I do when no one's asking." className={className}>
      <ul className="divide-y divide-stone-200/70 dark:divide-stone-800">
        {interests.map((item) => {
          const Icon = interestIcons[item.icon] ?? LuSparkles;
          return (
            <li key={item.title} className="flex gap-3.5 py-3.5 first:pt-0 last:pb-0">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-clay-500 dark:text-clay-400 shadow-sm ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-700">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-semibold">{item.title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

export function Education({ index, className }) {
  return (
    <Card id="education" index={index} icon={LuGraduationCap} title="Education" className={className}>
      <ul className="space-y-4">
        {education.map((e) => (
          <li key={e.school}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay-600 dark:text-clay-300">{e.period}</p>
            <h3 className="mt-2 text-xl font-semibold">{e.degree}</h3>
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{e.school}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function Contact({ index, className }) {
  const now = useNow();
  return (
    <Card
      id="contact"
      index={index}
      icon={LuMail}
      title="Contact"
      subtitle="Have a site to build or fix, or an idea for an app? Let's talk."
      tone="dark"
      className={`bg-gradient-to-br from-stone-900 via-stone-900 to-clay-900 ${className}`}
    >
      <div className="flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">
      <div>
      <a
        href={`mailto:${profile.email}`}
        className="group inline-flex flex-wrap items-center gap-2 font-display text-2xl font-bold text-white transition hover:text-clay-300 sm:text-3xl"
      >
        <span className="break-all">{profile.email}</span>
        <LuArrowUpRight className="shrink-0 text-clay-400 transition group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
      </a>

      <div className="mt-6 flex flex-wrap gap-2">
        <a
          href={`tel:${profile.phone.replace(/\s/g, '')}`}
          className="inline-flex items-center gap-2 rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-200 transition hover:border-clay-400 hover:text-white"
        >
          <LuPhone aria-hidden="true" /> {profile.phone}
        </a>
        {profile.socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-200 transition hover:border-clay-400 hover:text-white"
          >
            <SocialIcon name={s.icon} /> {s.label}
          </a>
        ))}
      </div>
      </div>

      <ul className="grid shrink-0 grid-cols-2 gap-8 border-t border-white/10 pt-6 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0" aria-label="Local times">
        {profile.timezones.map((tz) => (
          <li key={tz.city}>
            <p className="text-xs uppercase tracking-[0.16em] text-stone-500">{tz.city}</p>
            <p className="font-display text-3xl font-bold tabular-nums text-white">{formatTime(now, tz.zone)}</p>
          </li>
        ))}
      </ul>
      </div>
    </Card>
  );
}
