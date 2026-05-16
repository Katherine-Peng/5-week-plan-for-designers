import { WEEKS } from '../content/weeks';
import { ProgressDots } from './ProgressDots';
import { useWeekProgress } from '../hooks/useProgress';

export function WeekOverview() {
  return (
    <section id="weeks" className="container-x py-20 md:py-28 border-t border-line">
      <div className="flex items-end justify-between gap-6 mb-10 md:mb-14">
        <div>
          <p className="eyebrow">The arc</p>
          <h2 className="display text-[clamp(2rem,4.5vw,2.75rem)] mt-3 max-w-xl">
            Five weeks, each one builds on the last.
          </h2>
        </div>
        <p className="hidden md:block text-sm text-subtle max-w-[18rem]">
          Tap a week to expand its reading list, exercises, and demo candidate.
        </p>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
        {WEEKS.map((w) => (
          <OverviewCard key={w.n} n={w.n} slug={w.slug} title={w.title} tagline={w.tagline} hours={w.hours} />
        ))}
      </ol>
    </section>
  );
}

function OverviewCard({
  n,
  slug,
  title,
  tagline,
  hours,
}: {
  n: number;
  slug: string;
  title: string;
  tagline: string;
  hours: string;
}) {
  const { completed, total } = useWeekProgress(n);
  return (
    <li>
      <a
        href={`#week-${slug}`}
        className="group block h-full rounded-xl border border-line bg-surface p-5 transition-all duration-200 ease-out-quint hover:-translate-y-0.5 hover:border-ink/30"
      >
        <div className="flex items-center justify-between">
          <span className="eyebrow">Week {n}</span>
          <span className="text-xs text-subtle">{hours}</span>
        </div>
        <h3 className="display text-2xl mt-4 leading-tight">{title}</h3>
        <p className="text-sm text-muted mt-2 leading-snug">{tagline}</p>
        <div className="mt-6 flex items-center justify-between">
          <ProgressDots completed={completed} total={total} />
          <span className="text-xs text-subtle group-hover:text-ink transition-colors">Open →</span>
        </div>
      </a>
    </li>
  );
}
