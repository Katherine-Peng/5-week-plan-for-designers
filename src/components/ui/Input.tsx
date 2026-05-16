import { clsx } from 'clsx';
import type { InputHTMLAttributes } from 'react';

type InputProps = {
  label?: string;
  hint?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function Input({ label, hint, className, id, ...rest }: InputProps) {
  const inputId = id ?? rest.name;
  return (
    <label className="block" htmlFor={inputId}>
      {label && (
        <span className="eyebrow block mb-2">{label}</span>
      )}
      <input
        id={inputId}
        className={clsx(
          'w-full h-12 px-4 rounded-md bg-white border border-line text-ink',
          'placeholder:text-subtle',
          'focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/10',
          'transition-colors duration-150',
          className,
        )}
        {...rest}
      />
      {hint && <span className="block mt-1.5 text-xs text-subtle">{hint}</span>}
    </label>
  );
}
