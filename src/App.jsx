import { FiArrowUp } from 'react-icons/fi';
import { MobileNav, Sidebar } from './components/Sidebar';
import { About, Education, Experience, Interests, Portfolio, Projects, Skills } from './components/Sections';
import { useActiveSection, useReveal } from './hooks';
import { profile } from './data/resume';

const sections = [
  { id: 'about', label: 'About', Component: About },
  { id: 'experience', label: 'Experience', Component: Experience },
  { id: 'projects', label: 'Projects', Component: Projects },
  { id: 'skills', label: 'Skills', Component: Skills },
  { id: 'portfolio', label: 'WordPress', Component: Portfolio },
  { id: 'education', label: 'Education', Component: Education },
  { id: 'interests', label: 'Interests', Component: Interests },
];
const ids = sections.map((s) => s.id);

export default function App() {
  const active = useActiveSection(ids);
  useReveal();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-clay-500 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <MobileNav sections={sections} active={active} />

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-20 lg:px-12">
        <Sidebar sections={sections} active={active} />

        <main id="main" className="space-y-24 py-16 lg:space-y-32 lg:py-24">
          {sections.map(({ id, Component }, i) => (
            <Component key={id} index={i + 1} />
          ))}

          <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-8 text-sm text-stone-500 dark:border-stone-800">
            <p>
              © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
            </p>
            <a href="#about" className="no-print inline-flex items-center gap-1.5 hover:text-clay-600 dark:hover:text-clay-300">
              Back to top <FiArrowUp aria-hidden="true" />
            </a>
          </footer>
        </main>
      </div>
    </>
  );
}
