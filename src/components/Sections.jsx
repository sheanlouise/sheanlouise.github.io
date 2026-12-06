import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { useState } from 'react';
import { LuGauge, LuRocket, LuSparkles, LuSquareTerminal } from 'react-icons/lu';
import { profile, experience, education, skills, projects, wordpress, wordpressSitesLabel, interests } from '../data/resume';

function Section({ id, index, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="reveal">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-display text-sm font-semibold text-clay-500">{String(index).padStart(2, '0')}</span>
        <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <span className="h-px flex-1 self-center bg-stone-200 dark:bg-stone-800" />
      </div>
      {children}
    </section>
  );
}

function Tag({ children }) {
  return (
    <li className="rounded-full bg-clay-50 px-3 py-1 text-xs font-medium text-clay-700 ring-1 ring-clay-100 dark:bg-clay-900/30 dark:text-clay-200 dark:ring-clay-800/60">
      {children}
    </li>
  );
}

export function About({ index }) {
  return (
    <Section id="about" index={index} title="About">
      <p className="text-xl leading-relaxed text-stone-800 sm:text-2xl sm:leading-relaxed dark:text-stone-200">
        {profile.summary}
      </p>
      <div className="no-print mt-8 flex flex-wrap gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-clay-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-clay-500/25 transition hover:-translate-y-0.5 hover:bg-clay-600"
        >
          Get in touch <FiArrowUpRight aria-hidden="true" />
        </a>
        <a
          href="#portfolio"
          className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-800 transition hover:border-clay-400 hover:text-clay-600 dark:border-stone-700 dark:text-stone-200 dark:hover:text-clay-300"
        >
          See my work
        </a>
      </div>
    </Section>
  );
}

export function Experience({ index }) {
  return (
    <Section id="experience" index={index} title="Experience">
      <ol className="relative space-y-12 border-l border-stone-200 pl-8 dark:border-stone-800">
        {experience.map((job) => (
          <li key={`${job.role}-${job.period}`} className="relative">
            <span className="absolute -left-[37px] top-1.5 size-[9px] rounded-full bg-clay-500 ring-4 ring-paper dark:ring-night" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay-600 dark:text-clay-300">{job.period}</p>
            <h3 className="mt-2 text-xl font-semibold">
              {job.role} <span className="text-stone-400">·</span> {job.company}
            </h3>
            {job.place && <p className="text-sm text-stone-500">{job.place}</p>}
            <ul className="mt-4 space-y-2">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3 leading-relaxed">
                  <FiCheck className="mt-1.5 shrink-0 text-clay-500" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {job.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {job.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Education({ index }) {
  return (
    <Section id="education" index={index} title="Education">
      <div className={`grid gap-4 ${education.length > 1 ? 'sm:grid-cols-2' : ''}`}>
        {education.map((e) => (
          <article
            key={e.school}
            className="rounded-2xl border border-stone-200 bg-white/60 p-6 dark:border-stone-800 dark:bg-stone-900/40"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay-600 dark:text-clay-300">{e.period}</p>
            <h3 className="mt-3 text-lg font-semibold">{e.school}</h3>
            <p className="mt-1 text-sm">{e.degree}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Skills({ index }) {
  return (
    <Section id="skills" index={index} title="Skills">
      <div className="grid gap-10 sm:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-stone-800 transition hover:border-clay-300 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Projects({ index }) {
  return (
    <Section id="projects" index={index} title="Projects">
      <ul className="grid gap-4">
        {projects.map((p) => {
          const body = (
            <>
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                {p.url ? (
                  <FiArrowUpRight
                    className="mt-1 size-5 shrink-0 text-stone-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay-500"
                    aria-hidden="true"
                  />
                ) : (
                  <span className="shrink-0 rounded-full bg-stone-200 px-2.5 py-1 text-xs font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                    {p.status}
                  </span>
                )}
              </div>
              <p className="mt-2 leading-relaxed">{p.description}</p>
              {p.url && <p className="mt-2 text-sm font-medium text-clay-600 dark:text-clay-300">{p.url.replace(/^https?:\/\//, '')}</p>}
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Built with">
                {p.stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </ul>
            </>
          );
          const cls =
            'block h-full rounded-2xl border border-stone-200 bg-white/60 p-6 dark:border-stone-800 dark:bg-stone-900/40';
          return (
            <li key={p.name}>
              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group ${cls} transition hover:-translate-y-0.5 hover:border-clay-300 hover:shadow-lg hover:shadow-clay-900/5 dark:hover:border-clay-700`}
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
    </Section>
  );
}

// Hide "dev" in site names (e.g. staging copies like "tfonlinedev").
const cleanSiteName = (name) =>
  name
    .replace(/[\s._-]*\bdev\b[\s._-]*/gi, ' ')
    .replace(/dev$/i, '')
    .trim();

export function Portfolio({ index }) {
  const [open, setOpen] = useState(wordpress.sectors[0]?.name ?? null);
  const active = wordpress.sectors.find((s) => s.name === open);

  return (
    <Section id="portfolio" index={index} title="WordPress portfolio">
      <div className="rounded-3xl bg-stone-900 p-8 text-stone-200 sm:p-10 dark:bg-stone-900/70">
        <p className="font-display text-6xl font-bold text-clay-400 sm:text-7xl">{wordpressSitesLabel}</p>
        <p className="mt-3 max-w-prose text-lg leading-relaxed">{wordpress.summary}</p>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">Browse by industry</p>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Industries">
          {wordpress.sectors.map((s) => {
            const isOpen = s.name === open;
            return (
              <li key={s.name}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : s.name)}
                  aria-expanded={isOpen}
                  aria-controls="portfolio-sites"
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition ${
                    isOpen
                      ? 'border-clay-500 bg-clay-500 text-white'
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
            <ul key={active.name} className="mt-6 grid gap-x-6 gap-y-2 border-t border-stone-800 pt-6 sm:grid-cols-2">
              {active.sites.map((site) => (
                <li key={site} className="flex items-center gap-3 text-stone-100">
                  <span className="size-1.5 shrink-0 rounded-full bg-clay-400" aria-hidden="true" />
                  {cleanSiteName(site)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}

const interestIcons = { ai: LuSparkles, rocket: LuRocket, terminal: LuSquareTerminal, gauge: LuGauge };

export function Interests({ index }) {
  return (
    <Section id="interests" index={index} title="Interests">
      <ul className="grid gap-4 sm:grid-cols-2">
        {interests.map((item) => {
          const Icon = interestIcons[item.icon] ?? LuSparkles;
          return (
            <li key={item.title} className="flex gap-4 rounded-2xl bg-clay-50/70 p-5 dark:bg-stone-900/60">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-clay-500 text-white">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
