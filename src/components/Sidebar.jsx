import { FiMail, FiMapPin, FiMoon, FiPhone, FiSun } from 'react-icons/fi';
import { profile } from '../data/resume';
import { useTheme } from '../hooks';
import { SocialIcon } from './Icons';
import photo from '../assets/profile.webp';

function ThemeToggle() {
  const [dark, toggle] = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="no-print grid size-10 place-items-center rounded-full border border-stone-300 text-stone-600 transition hover:border-clay-400 hover:text-clay-600 dark:border-stone-700 dark:text-stone-300 dark:hover:border-clay-400 dark:hover:text-clay-300"
    >
      {dark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}

export function MobileNav({ sections, active }) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-stone-200/70 bg-paper/85 backdrop-blur-md lg:hidden dark:border-stone-800 dark:bg-night/85">
      <nav aria-label="Sections" className="flex items-center gap-1 overflow-x-auto px-4 py-3 [scrollbar-width:none]">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={active === s.id ? 'true' : undefined}
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition ${
              active === s.id
                ? 'bg-clay-500 text-white'
                : 'text-stone-600 hover:text-clay-600 dark:text-stone-400 dark:hover:text-clay-300'
            }`}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export function Sidebar({ sections, active }) {
  return (
    <aside className="flex flex-col pt-12 lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:py-12 lg:[scrollbar-width:none]">
      <div className="flex items-start justify-between">
        <img
          src={photo}
          alt="Portrait of Shean Louise Margallo"
          width="480"
          height="480"
          className="size-24 rounded-3xl object-cover shadow-lg shadow-clay-900/10 ring-4 ring-white lg:size-32 dark:ring-stone-800"
        />
        <div className="flex gap-2">
          <ul className="no-print flex gap-2">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full bg-stone-900 text-stone-50 transition hover:-translate-y-0.5 hover:bg-clay-500 dark:bg-stone-800 dark:hover:bg-clay-500"
                >
                  <SocialIcon name={s.icon} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </div>

      <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">
        {profile.firstName}
        <span className="block text-clay-500">{profile.lastName}</span>
      </h1>
      <p className="mt-3 text-lg font-medium text-stone-900 dark:text-stone-100">{profile.role}</p>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{profile.stack}</p>

      <ul className="mt-5 space-y-2 text-sm">
        <li className="flex items-center gap-2">
          <FiMapPin className="text-clay-500" aria-hidden="true" />
          {profile.location}
        </li>
        <li className="flex items-center gap-2">
          <FiMail className="text-clay-500" aria-hidden="true" />
          <a href={`mailto:${profile.email}`} className="underline-offset-4 hover:text-clay-600 hover:underline dark:hover:text-clay-300">
            {profile.email}
          </a>
        </li>
        <li className="flex items-center gap-2">
          <FiPhone className="text-clay-500" aria-hidden="true" />
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="underline-offset-4 hover:text-clay-600 hover:underline dark:hover:text-clay-300">
            {profile.phone}
          </a>
        </li>
      </ul>

      <nav aria-label="Sections" className="no-print mt-10 hidden lg:block">
        <ul className="space-y-1">
          {sections.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group flex items-center gap-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                    isActive ? 'text-ink dark:text-stone-50' : 'text-stone-500 hover:text-ink dark:hover:text-stone-50'
                  }`}
                >
                  <span
                    className={`h-px transition-all duration-300 ${
                      isActive ? 'w-16 bg-clay-500' : 'w-8 bg-stone-400 group-hover:w-16 group-hover:bg-clay-400'
                    }`}
                  />
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

    </aside>
  );
}
