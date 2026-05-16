import { clsx } from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  raised?: boolean;
} & HTMLAttributes<HTMLDivElement>;

export function Card({ children, className, raised, ...rest }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-xl border border-line bg-surface',
        raised && 'shadow-hairline',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
