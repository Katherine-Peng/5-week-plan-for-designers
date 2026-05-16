import * as Accordion from '@radix-ui/react-accordion';
import { clsx } from 'clsx';
import { ReactNode } from 'react';
import { Week } from '../content/weeks';
import { TaskItem } from './TaskItem';
import { YourLine } from './YourLine';
import { ProgressDots } from './ProgressDots';
import { useWeekProgress } from '../hooks/useProgress';
import { useLocalStorage } from '../hooks/useLocalStorage';

type Props = { week: Week };

export function WeekSection({ week }: Props) {
  const { completed, total } = useWeekProgress(week.n);
  const isComplete = completed === total && total > 0;

  return (
    <Accordion.Item
      id={`week-${week.slug}`}
      value={`week-${week.n}`}
      className="border-b border-line scroll-mt-20"
    >
      <Accordion.Header asChild>
        <h3>
          <Accordion.Trigger
            className={clsx(
              'group w-full text-left py-6 md:py-8 flex items-center gap-5 md:gap-8 transition-colors duration-200',
            )}
          >
            <span
              className={clsx(
                'shrink-0 display text-4xl md:text-5xl w-10 md:w-14 transition-colors',
                isComplete ? 'text-ink' : 'text-subtle group-hover:text-ink',
              )}
              aria-hidden
            >
              {week.n.toString().padStart(2, '0')}
            </span>

            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="display text-2xl md:text-3xl">{week.title}</span>
                <span className="text-sm text-subtle italic">— {week.tagline}</span>
              </div>
              <div className="mt-2 flex items-center gap-4 text-xs text-subtle flex-wrap">
                <span>{week.hours}</span>
                <span aria-hidden>·</span>
                <span>{week.reads.length} reads · 1 build · 1 recall</span>
                {isComplete && (
                  <span className="inline-flex items-center gap-1.5 text-ink font-medium">
                    <span aria-hidden>✓</span>
                    Complete
                  </span>
                )}
              </div>
            </div>

            <div className="hidden sm:block">
              <ProgressDots completed={completed} total={total} />
            </div>
            <Chevron />
          </Accordion.Trigger>
        </h3>
      </Accordion.Header>

      <Accordion.Content className="accordion-content">
        <WeekBody week={week} />
      </Accordion.Content>
    </Accordion.Item>
  );
}

function Chevron() {
  return (
    <svg
      className="shrink-0 w-5 h-5 text-subtle group-hover:text-ink transition-all duration-200 group-data-[state=open]:rotate-180"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 7.5l5 5 5-5" />
    </svg>
  );
}

function WeekBody({ week }: { week: Week }) {
  const [done, setDone] = useLocalStorage<boolean>(`takeseat:week-complete:${week.n}`, false);

  function markComplete() {
    setDone(true);
    const keys = [
      `takeseat:task:week-${week.n}:build`,
      `takeseat:task:week-${week.n}:recall`,
      ...week.reads.map((_, i) => `takeseat:task:week-${week.n}:read-${i}`),
    ];
    keys.forEach((k) => {
      window.localStorage.setItem(k, 'true');
      window.dispatchEvent(new StorageEvent('storage', { key: k, newValue: 'true' }));
    });
  }

  return (
    <div className="pb-12 md:pb-16 pt-2 grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-14">
      <div>
        <Field label="Objective">
          <p className="text-[1.0625rem] text-ink leading-relaxed">{week.objective}</p>
        </Field>

        <Field label="Read">
          <ul className="-mx-3">
            {week.reads.map((r, i) => (
              <TaskItem
                key={r.href}
                storageKey={`takeseat:task:week-${week.n}:read-${i}`}
                label={
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line underline-offset-4 hover:decoration-ink"
                  >
                    {r.label}
                  </a>
                }
                meta={
                  <>
                    <Tier tier={r.tier} />
                    <span className="ml-3">{r.minutes} min</span>
                    {r.source && <span className="ml-3 text-subtle">· {r.source}</span>}
                  </>
                }
              />
            ))}
          </ul>
        </Field>

        <Field label="Build">
          <TaskItem
            storageKey={`takeseat:task:week-${week.n}:build`}
            label={week.build.task}
            meta={<>{week.build.minutes} min</>}
            detail={week.build.detail}
          />
        </Field>

        <Field label="Recall">
          <TaskItem
            storageKey={`takeseat:task:week-${week.n}:recall`}
            label={week.recall.task}
            meta={<>{week.recall.minutes} min</>}
            detail={week.recall.detail}
          />
        </Field>
      </div>

      <aside className="space-y-6">
        <div className="rounded-xl border border-line bg-white p-5 md:p-6">
          <p className="eyebrow">Demo candidate</p>
          <p className="prose-body mt-3 text-ink">{week.demoCandidate}</p>
        </div>

        <div className="rounded-xl border border-dashed border-line p-5 md:p-6 bg-[var(--accent-2)]/40">
          <p className="eyebrow">Lite path</p>
          <p className="prose-body mt-3 text-ink">{week.litePath}</p>
        </div>

        <YourLine
          weekN={week.n}
          prompt={`After week ${week.n}, the one thing you don't want to forget:`}
        />

        <button
          onClick={markComplete}
          className={clsx(
            'w-full h-12 rounded-full font-medium transition-all duration-150 ease-out-quint',
            done
              ? 'bg-accent-soft text-ink border border-line cursor-default'
              : 'bg-accent text-ink hover:-translate-y-px',
          )}
          disabled={done}
        >
          {done ? '✓ Week complete' : `Mark week ${week.n} complete`}
        </button>
      </aside>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="mt-8 first:mt-0">
      <p className="eyebrow mb-4">{label}</p>
      {children}
    </section>
  );
}

function Tier({ tier }: { tier: 'must' | 'recommended' | 'optional' }) {
  const styles =
    tier === 'must'
      ? 'bg-ink text-white'
      : tier === 'recommended'
      ? 'bg-[var(--accent-2)] text-ink'
      : 'bg-bg text-muted border border-line';
  const labels = { must: 'Must', recommended: 'Recommended', optional: 'Optional' };
  return (
    <span
      className={clsx(
        'inline-flex items-center h-5 px-2 rounded-full text-[0.65rem] tracking-eyebrow uppercase font-medium',
        styles,
      )}
    >
      {labels[tier]}
    </span>
  );
}
