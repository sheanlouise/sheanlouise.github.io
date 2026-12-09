import { LuArrowUpRight, LuCode } from 'react-icons/lu';
import {
  SiClaude,
  SiCloudflare,
  SiFedora,
  SiGithub,
  SiLaravel,
  SiPhp,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiWoocommerce,
  SiWordpress,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { profile, tools } from '../data/resume';

// Brand icon and colour for each tool in the strip.
const toolIcons = {
  'Claude Code': [SiClaude, '#d97757'],
  'VS Code': [VscVscode, '#2f80ed'],
  Laravel: [SiLaravel, '#ff2d20'],
  React: [SiReact, '#149eca'],
  WordPress: [SiWordpress, '#21759b'],
  WooCommerce: [SiWoocommerce, '#7f54b3'],
  PHP: [SiPhp, '#777bb4'],
  Supabase: [SiSupabase, '#3ecf8e'],
  Cloudflare: [SiCloudflare, '#f38020'],
  Vite: [SiVite, '#9135ff'],
  'Tailwind CSS': [SiTailwindcss, '#38bdf8'],
  TypeScript: [SiTypescript, '#3178c6'],
  GitHub: [SiGithub, 'currentColor'],
  Fedora: [SiFedora, '#51a2da'],
};

function ToolList({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {tools.map((name) => {
        const [Icon, color] = toolIcons[name] ?? [LuCode, 'currentColor'];
        return (
          <li
            key={name}
            className="flex items-center gap-2.5 whitespace-nowrap border-r border-stone-200 px-6 text-sm font-medium text-stone-700 dark:border-stone-800 dark:text-stone-300"
          >
            <Icon className="size-[18px]" style={{ color }} aria-hidden="true" />
            {name}
          </li>
        );
      })}
    </ul>
  );
}

export default function Hero() {
  const [lineOne, lineTwo] = profile.headline;
  return (
    <section id="home" aria-labelledby="home-title" className="scroll-mt-24">
      <div className="flex items-start justify-between gap-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-clay-200 bg-clay-50/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-clay-700 dark:border-clay-800 dark:bg-clay-900/30 dark:text-clay-200">
          {profile.role} · Bukidnon, PH
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="no-print hidden shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-ink/20 transition hover:-translate-y-0.5 hover:bg-clay-600 sm:inline-flex dark:bg-stone-100 dark:text-ink dark:hover:bg-clay-300"
        >
          Get in touch <LuArrowUpRight className="text-clay-400 dark:text-clay-600" aria-hidden="true" />
        </a>
      </div>

      <h1 id="home-title" className="mt-6 text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl xl:text-7xl">
        {lineOne}
        <span className="relative mt-1 block w-fit text-clay-500 dark:text-clay-400">
          {lineTwo}
          {/* Hand-drawn underline */}
          <svg
            aria-hidden="true"
            viewBox="0 0 300 16"
            preserveAspectRatio="none"
            className="absolute -bottom-3 left-0 h-3 w-full text-clay-300 dark:text-clay-700"
          >
            <path
              d="M2 11 C 60 3, 120 3, 170 8 S 260 14, 298 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-400">{profile.intro}</p>

      <div className="mt-10 flex flex-col overflow-hidden rounded-3xl border border-stone-200/80 bg-white/70 shadow-sm backdrop-blur sm:flex-row sm:items-center dark:border-stone-800 dark:bg-stone-900/50">
        <div className="shrink-0 border-b border-stone-200 px-6 py-4 sm:border-b-0 sm:border-r dark:border-stone-800">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clay-600 dark:text-clay-300">Daily stack</p>
          <p className="font-display text-lg font-bold text-ink dark:text-stone-50">Tools I build with</p>
        </div>
        <div className="marquee relative flex min-w-0 flex-1 overflow-hidden py-4">
          <div className="marquee-track flex">
            <ToolList />
            <ToolList hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
