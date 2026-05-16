import { useState, useEffect, FormEvent } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { todayPlusDaysISO, formatDisplayDate } from '../lib/formatDate';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { COURSE } from '../content/course';

type Commit = {
  where: string;
  date: string;
  buddy: string;
  committedAt: string;
};

const EMPTY: Commit = { where: '', date: '', buddy: '', committedAt: '' };

export function CommitmentBox() {
  const [commit, setCommit] = useLocalStorage<Commit>('takeseat:commit', EMPTY);
  const [editing, setEditing] = useState(false);
  const isSaved = Boolean(commit.where && commit.date && commit.buddy && !editing);

  const [where, setWhere] = useState(commit.where);
  const [date, setDate] = useState(commit.date || todayPlusDaysISO(COURSE.duration.totalDays));
  const [buddy, setBuddy] = useState(commit.buddy);

  useEffect(() => {
    if (editing) {
      setWhere(commit.where);
      setDate(commit.date || todayPlusDaysISO(COURSE.duration.totalDays));
      setBuddy(commit.buddy);
    }
  }, [editing, commit.where, commit.date, commit.buddy]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setCommit({ where, date, buddy, committedAt: new Date().toISOString() });
    setEditing(false);
  }

  return (
    <section id="commit" className="container-x py-20 md:py-28">
      <div className="grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16 items-start">
        <div>
          <p className="eyebrow">Step 1</p>
          <h2 className="display text-[clamp(2rem,4.5vw,2.75rem)] mt-3">
            Commit before you start.
          </h2>
          <p className="prose-body mt-5 max-w-md">
            The program ends with a demo on a real date, in a real channel, watched by a real
            person. Lock the three details now. They live in your browser — nothing leaves your
            machine.
          </p>
        </div>

        <Card raised className="p-6 md:p-8">
          {isSaved ? (
            <SavedBanner commit={commit} onEdit={() => setEditing(true)} />
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-5">
              <Input
                label="Where will you ship the demo?"
                name="where"
                placeholder="e.g. #design at work, my LinkedIn, my team standup"
                value={where}
                onChange={(e) => setWhere(e.target.value)}
                required
              />
              <Input
                label="On what date?"
                name="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                hint={`Default is 35 days from today — ${formatDisplayDate(
                  todayPlusDaysISO(COURSE.duration.totalDays),
                )}`}
                required
              />
              <Input
                label="Who will be watching?"
                name="buddy"
                placeholder="A name — your manager, a friend, a Slack channel"
                value={buddy}
                onChange={(e) => setBuddy(e.target.value)}
                required
              />
              <div className="flex items-center gap-3 pt-2">
                <Button type="submit" size="lg">
                  Commit
                </Button>
                {editing && (
                  <Button type="button" variant="ghost" size="lg" onClick={() => setEditing(false)}>
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
}

function SavedBanner({ commit, onEdit }: { commit: Commit; onEdit: () => void }) {
  return (
    <div>
      <div className="inline-flex items-center gap-2 px-3 h-7 rounded-full bg-accent-soft border border-line">
        <span className="w-1.5 h-1.5 rounded-full bg-ink" aria-hidden />
        <span className="text-xs tracking-eyebrow uppercase text-ink font-medium">Locked in</span>
      </div>

      <p className="display text-[clamp(1.5rem,3.4vw,2rem)] mt-5 leading-snug">
        You're shipping at <em className="italic">{commit.where}</em> on{' '}
        <em className="italic">{formatDisplayDate(commit.date)}</em>.<br />
        <span className="text-muted">{commit.buddy} is watching.</span>
      </p>

      <div className="mt-6 flex items-center gap-4">
        <button
          onClick={onEdit}
          className="text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink transition-colors"
        >
          Change a detail
        </button>
        <span className="text-xs text-subtle">Saved in your browser only.</span>
      </div>
    </div>
  );
}
