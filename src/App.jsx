import {
  LuBriefcaseBusiness,
  LuFolderOpen,
  LuGlobe,
  LuGraduationCap,
  LuHouse,
  LuLayers,
  LuMail,
  LuSparkles,
  LuUser,
} from 'react-icons/lu';
import { MobileHeader, Sidebar } from './components/Sidebar';
import Hero from './components/Hero';
import Contours from './components/Contours';
import { About, Contact, Education, Experience, Interests, Portfolio, Projects, Skills } from './components/Cards';
import { useActiveSection, useReveal } from './hooks';
import { profile } from './data/resume';

// Navigation, in page order. Each card's grid size is set in `span` (12 columns on wide screens):
// Projects sits beside About + Interests, and Experience beside WordPress + Education.
const sections = [
  { id: 'home', label: 'Home', icon: LuHouse },
  { id: 'projects', label: 'Projects', icon: LuFolderOpen, Component: Projects, span: 'xl:col-span-8 xl:row-span-2' },
  { id: 'about', label: 'About', icon: LuUser, Component: About, span: 'xl:col-span-4' },
  { id: 'interests', label: 'Interests', icon: LuSparkles, Component: Interests, span: 'xl:col-span-4' },
  { id: 'portfolio', label: 'WordPress', icon: LuGlobe, Component: Portfolio, span: 'xl:col-span-5' },
  { id: 'experience', label: 'Experience', icon: LuBriefcaseBusiness, Component: Experience, span: 'xl:col-span-7 xl:row-span-2' },
  { id: 'education', label: 'Education', icon: LuGraduationCap, Component: Education, span: 'xl:col-span-5' },
  { id: 'skills', label: 'Skills', icon: LuLayers, Component: Skills, span: 'xl:col-span-12' },
  { id: 'contact', label: 'Contact', icon: LuMail, Component: Contact, span: 'xl:col-span-12' },
];
const ids = sections.map((s) => s.id);

export default function App() {
  const active = useActiveSection(ids);
  useReveal();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-clay-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Contours />
      <Sidebar sections={sections} active={active} />
      <MobileHeader sections={sections} active={active} />

      <main id="main" className="px-5 pb-12 pt-10 sm:px-8 lg:ml-72 lg:pl-4 lg:pr-10 lg:pt-12">
        <div className="mx-auto max-w-6xl">
          <Hero />

          <div className="mt-8 grid gap-4 xl:grid-cols-12">
            {sections
              .filter((s) => s.Component)
              .map(({ id, Component, span }, i) => (
                <Component key={id} index={i + 1} className={span} />
              ))}
          </div>

          <footer className="mt-12 flex flex-col gap-2 border-t border-stone-200 pt-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800">
            <p>
              © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
            </p>
            <p>The lines behind this page are contour lines, for the Bukidnon highlands I work from.</p>
          </footer>
        </div>
      </main>
    </>
  );
}
