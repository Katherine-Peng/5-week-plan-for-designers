import { COURSE } from '../content/course';

export function Nav() {
  return (
    <header className="sticky top-0 z-30 bg-bg/85 backdrop-blur-md border-b border-line">
      <div className="container-x flex h-14 items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="display text-[1.4rem] italic leading-none">take the seat</span>
          <span className="hidden sm:inline text-xs text-subtle">— a 5-week program</span>
        </a>
        <nav className="flex items-center gap-5 text-sm text-muted">
          <a href="#weeks" className="hover:text-ink transition-colors">Weeks</a>
          <a href="#faq" className="hover:text-ink transition-colors">FAQ</a>
          <a
            href={COURSE.newsletterUrl}
            className="hidden sm:inline-flex items-center gap-1 text-ink underline decoration-line underline-offset-4 hover:decoration-ink transition-colors"
          >
            Newsletter
          </a>
        </nav>
      </div>
    </header>
  );
}
