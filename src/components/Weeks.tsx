import * as Accordion from '@radix-ui/react-accordion';
import { WEEKS } from '../content/weeks';
import { WeekSection } from './WeekSection';

export function Weeks() {
  return (
    <section className="container-x py-12 md:py-20 border-t border-line">
      <Accordion.Root type="multiple" className="w-full">
        {WEEKS.map((w) => (
          <WeekSection key={w.n} week={w} />
        ))}
      </Accordion.Root>
    </section>
  );
}
