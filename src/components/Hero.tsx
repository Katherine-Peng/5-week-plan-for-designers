import { motion } from 'framer-motion';
import { COURSE } from '../content/course';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-x pt-16 pb-24 md:pt-28 md:pb-36">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow"
        >
          A self-directed program · 5 weeks · ~3 hrs/week
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="display mt-6 text-[clamp(2.75rem,9vw,6rem)]"
        >
          Take the <em className="italic font-normal">seat.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-2xl text-[1.0625rem] md:text-lg prose-body"
        >
          {COURSE.promise}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#commit"
            className="inline-flex items-center gap-2 h-14 px-7 rounded-full bg-accent text-ink font-medium hover:-translate-y-px transition-all duration-150 ease-out-quint"
          >
            Lock your demo date
            <span aria-hidden>→</span>
          </a>
          <a
            href="#weeks"
            className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink transition-colors"
          >
            See what you'll build
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-16 grid grid-cols-3 gap-4 max-w-xl border-t border-line pt-8"
        >
          <Stat n="5" label="weeks" />
          <Stat n="~3" label="hours / week" />
          <Stat n="1" label="real demo" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="display text-4xl">{n}</div>
      <div className="eyebrow mt-2">{label}</div>
    </div>
  );
}
