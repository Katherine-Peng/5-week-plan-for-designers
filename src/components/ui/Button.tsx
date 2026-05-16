import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-150 ease-out-quint hover:-translate-y-px active:translate-y-0 active:duration-75 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap';

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.95rem]',
  lg: 'h-14 px-7 text-base',
};

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-ink hover:brightness-95',
  secondary: 'bg-ink text-white hover:bg-[#262625]',
  ghost: 'bg-transparent text-ink border border-line hover:bg-white',
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant = 'primary', size = 'md', className, children, ...rest }: ButtonProps) {
  return (
    <button className={clsx(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}

type LinkButtonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

export function LinkButton({ variant = 'primary', size = 'md', className, children, ...rest }: LinkButtonProps) {
  return (
    <a className={clsx(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </a>
  );
}
