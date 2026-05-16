import { COURSE, STRIPE_COFFEE_2_99, STRIPE_COFFEE_CUSTOM } from '../content/course';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x py-20 md:py-28">
        <p className="display text-[clamp(2rem,5vw,3.25rem)] max-w-3xl leading-[1.05]">
          Take the seat <em className="italic text-muted">— before the meeting takes it for you.</em>
        </p>

        <div className="mt-16 grid md:grid-cols-2 gap-10 md:gap-16 items-end">
          <div>
            <p className="eyebrow">Built by</p>
            <p className="mt-3 text-ink">
              <a
                href={COURSE.author.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 hover:decoration-ink transition-colors"
              >
                {COURSE.author.name}
              </a>
              <span className="text-muted"> · {COURSE.author.role}</span>
            </p>
            <p className="prose-body mt-4 max-w-md">
              I made this program because nothing on the market was the thing I wished I'd had a year ago.
              If it helped, the kindest thing you can do is send it to one other designer.
            </p>
          </div>

          <div className="md:justify-self-end md:text-right w-full md:w-auto">
            <p className="eyebrow">Buy me a coffee</p>
            <p className="prose-body mt-3 max-w-xs md:ml-auto">
              The program is free. If it was worth it, a coffee is the loop back.
            </p>
            <div className="mt-5 flex md:justify-end gap-3 flex-wrap">
              <a
                href={STRIPE_COFFEE_2_99}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-ink text-white font-medium hover:-translate-y-px transition-all duration-150 ease-out-quint"
              >
                £2.99
              </a>
              <a
                href={STRIPE_COFFEE_CUSTOM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-transparent border border-line text-ink font-medium hover:bg-white hover:-translate-y-px transition-all duration-150 ease-out-quint"
              >
                Choose your own
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-3 text-xs text-subtle">
          <span>© {new Date().getFullYear()} {COURSE.author.name}. Made for designers who'd rather build than talk about it.</span>
          <span>Your progress lives in your browser only.</span>
        </div>
      </div>
    </footer>
  );
}
