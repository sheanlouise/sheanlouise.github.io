import { LuMail, LuMoon, LuSun } from 'react-icons/lu';
import { profile } from '../data/resume';
import { formatTime, useNow, useTheme } from '../hooks';
import { SocialIcon } from './Icons';
import photo from '../assets/profile.webp';

const roundBtn =
  'grid size-10 place-items-center rounded-full border border-stone-200 bg-white text-stone-700 shadow-sm transition hover:-translate-y-0.5 hover:border-clay-300 hover:text-clay-600 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-clay-500 dark:hover:text-clay-300';

function ThemeToggle() {
  const [dark, toggle] = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`no-print ${roundBtn}`}
    >
      {dark ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
    </button>
  );
}

function Socials() {
  return (
    <ul className="no-print flex gap-2">
      {profile.socials.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={roundBtn}>
            <SocialIcon name={s.icon} className="size-4" />
          </a>
        </li>
      ))}
      <li>
        <a href={`mailto:${profile.email}`} aria-label="Email" className={roundBtn}>
          <LuMail className="size-4" aria-hidden="true" />
        </a>
      </li>
      <li>
        <ThemeToggle />
      </li>
    </ul>
  );
}

function Portrait({ className }) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      <img
        src={photo}
        alt="Portrait of Shean Louise Margallo"
        width="480"
        height="480"
        className="size-full rounded-[2rem] object-cover shadow-xl shadow-clay-900/15 ring-4 ring-white dark:ring-stone-800"
      />
      {/* The S monogram, the same mark as the favicon */}
      <span
        aria-hidden="true"
        className="absolute -bottom-2 -right-2 grid size-9 place-items-center rounded-xl bg-clay-500 font-display text-lg font-bold text-white shadow-lg ring-4 ring-paper dark:ring-night"
      >
        S
      </span>
    </div>
  );
}

// Live local time, so clients overseas can see when I'm around.
function LocalTime() {
  const now = useNow();
  const [home] = profile.timezones;
  return (
    <div className="rounded-2xl border border-stone-200/80 bg-white/70 p-4 text-sm backdrop-blur dark:border-stone-800 dark:bg-stone-900/60">
      <p className="flex items-center gap-2 font-medium text-stone-900 dark:text-stone-100">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
        </span>
        Open to remote work
      </p>
      <p className="mt-1 text-stone-500 dark:text-stone-400">
        It's <time className="font-semibold tabular-nums text-clay-600 dark:text-clay-300">{formatTime(now, home.zone)}</time> in{' '}
        {home.city}
      </p>
    </div>
  );
}

export function MobileHeader({ sections, active }) {
  return (
    <>
      <div className="flex items-center gap-4 px-5 pt-8 sm:px-8 lg:hidden">
        <Portrait className="size-20" />
        <div className="min-w-0">
          <p className="font-display text-2xl font-bold leading-tight text-ink dark:text-stone-50">
            {profile.firstName} <span className="text-clay-500 dark:text-clay-400">{profile.lastName}</span>
          </p>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {profile.role} · {profile.stack}
          </p>
        </div>
      </div>
      <div className="mt-4 px-5 sm:px-8 lg:hidden">
        <Socials />
      </div>
      <header className="no-print sticky top-0 z-30 mt-5 border-y border-stone-200/70 bg-paper/85 backdrop-blur-md lg:hidden dark:border-stone-800 dark:bg-night/85">
        <nav aria-label="Sections" className="flex items-center gap-1 overflow-x-auto px-4 py-2.5 [scrollbar-width:none]">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === s.id ? 'true' : undefined}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition ${
                active === s.id
                  ? 'bg-clay-600 text-white'
                  : 'text-stone-600 hover:text-clay-600 dark:text-stone-400 dark:hover:text-clay-300'
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}

export function Sidebar({ sections, active }) {
  return (
    <aside className="no-print fixed inset-y-0 left-0 hidden w-72 flex-col overflow-y-auto px-7 py-9 [scrollbar-width:none] lg:flex">
      <div className="flex flex-col items-center text-center">
        <Portrait className="size-28" />
        <p className="mt-6 font-display text-2xl font-bold tracking-tight text-ink dark:text-stone-50">
          {profile.firstName} <span className="text-clay-500 dark:text-clay-400">{profile.lastName}</span>
        </p>
        <p className="mt-1 text-sm font-medium text-stone-700 dark:text-stone-300">{profile.role}</p>
        <p className="text-xs text-stone-500 dark:text-stone-400">{profile.stack}</p>
        <div className="mt-5">
          <Socials />
        </div>
      </div>

      <div className="my-6 h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent dark:via-stone-700" />

      <nav aria-label="Sections">
        <ul className="space-y-1">
          {sections.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-2 text-[15px] font-medium transition ${
                    isActive
                      ? 'bg-white text-ink shadow-sm ring-1 ring-stone-200 dark:bg-stone-900 dark:text-stone-50 dark:ring-stone-800'
                      : 'text-stone-500 hover:bg-white/60 hover:text-ink dark:text-stone-400 dark:hover:bg-stone-900/60 dark:hover:text-stone-50'
                  }`}
                >
                  <Icon
                    className={`size-[18px] transition ${isActive ? 'text-clay-500' : 'group-hover:text-clay-500'}`}
                    aria-hidden="true"
                  />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto pt-8">
        <LocalTime />
      </div>
    </aside>
  );
}
