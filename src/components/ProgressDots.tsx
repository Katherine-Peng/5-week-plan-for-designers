import { clsx } from 'clsx';

type Props = {
  completed: number;
  total: number;
  className?: string;
};

export function ProgressDots({ completed, total, className }: Props) {
  return (
    <div className={clsx('flex items-center gap-1.5', className)} aria-label={`${completed} of ${total} tasks complete`}>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={clsx(
            'w-1.5 h-1.5 rounded-full transition-colors duration-200',
            i < completed ? 'bg-ink' : 'bg-line',
          )}
          aria-hidden
        />
      ))}
    </div>
  );
}
