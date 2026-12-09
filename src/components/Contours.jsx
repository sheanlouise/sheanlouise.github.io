// Topographic contour lines drawn behind the page: a nod to the Bukidnon highlands.
// The rings are generated once from fixed numbers, so they look the same on every visit.

const STEPS = 140;

function ring(cx, cy, r, wobble, seed) {
  const pts = [];
  for (let i = 0; i < STEPS; i += 1) {
    const t = (i / STEPS) * Math.PI * 2;
    const k =
      1 +
      wobble *
        (0.55 * Math.sin(3 * t + seed) +
          0.3 * Math.sin(5 * t + seed * 1.7) +
          0.15 * Math.sin(9 * t + seed * 0.6));
    pts.push(`${(cx + Math.cos(t) * r * k * 1.25).toFixed(1)},${(cy + Math.sin(t) * r * k).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}

function peak(cx, cy, rings, gap, seed) {
  return Array.from({ length: rings }, (_, i) => ring(cx, cy, 26 + i * gap, 0.08 + i * 0.012, seed + i * 0.35));
}

const paths = [...peak(1180, 160, 16, 34, 1.3), ...peak(180, 930, 13, 38, 4.1), ...peak(760, 620, 6, 30, 2.4)];

export default function Contours() {
  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        className="size-full text-clay-500/[0.13] dark:text-clay-300/[0.07]"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {paths.map((d, i) => (
            <path key={i} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </svg>
      <div className="absolute -top-40 right-0 size-[36rem] rounded-full bg-clay-200/30 blur-3xl dark:bg-clay-900/20" />
      <div className="absolute -bottom-40 left-1/4 size-[30rem] rounded-full bg-amber-100/40 blur-3xl dark:bg-transparent" />
    </div>
  );
}
