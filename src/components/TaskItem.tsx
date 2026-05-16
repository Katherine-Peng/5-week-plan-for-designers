import { clsx } from 'clsx';
import { ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

type Props = {
  storageKey: string;
  label: ReactNode;
  meta?: ReactNode;
  detail?: ReactNode;
};

export function TaskItem({ storageKey, label, meta, detail }: Props) {
  const [done, setDone] = useLocalStorage<boolean>(storageKey, false);
  return (
    <label
      className={clsx(
        'flex items-start gap-3 p-3 -mx-3 rounded-lg cursor-pointer',
        'hover:bg-bg/80 transition-colors duration-150',
      )}
    >
      <span className="pt-0.5">
        <input
          type="checkbox"
          checked={done}
          onChange={(e) => setDone(e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden
          className={clsx(
            'block w-5 h-5 rounded-md border transition-all duration-150',
            done ? 'bg-ink border-ink' : 'bg-white border-line peer-hover:border-ink/40',
          )}
        >
          <svg
            viewBox="0 0 20 20"
            className={clsx(
              'w-full h-full text-accent transition-opacity duration-150',
              done ? 'opacity-100' : 'opacity-0',
            )}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4.5 10.5l3.5 3.5 7.5-8" />
          </svg>
        </span>
      </span>

      <span className="flex-1 min-w-0">
        <span
          className={clsx(
            'block text-[0.97rem] leading-snug transition-colors',
            done ? 'text-subtle line-through' : 'text-ink',
          )}
        >
          {label}
        </span>
        {meta && <span className="block text-xs text-subtle mt-1">{meta}</span>}
        {detail && (
          <span className={clsx('block text-sm prose-body mt-2', done && 'opacity-60')}>{detail}</span>
        )}
      </span>
    </label>
  );
}
