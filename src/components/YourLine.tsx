import { useLocalStorage } from '../hooks/useLocalStorage';

type Props = {
  weekN: number;
  prompt: string;
};

export function YourLine({ weekN, prompt }: Props) {
  const key = `takeseat:line:week-${weekN}`;
  const [value, setValue] = useLocalStorage<string>(key, '');
  return (
    <div className="rounded-xl bg-accent-soft border border-line p-5 md:p-6">
      <p className="eyebrow">Your line</p>
      <label className="block mt-3">
        <span className="block text-[0.97rem] text-ink mb-3">{prompt}</span>
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={2}
          placeholder="Write one line. It saves automatically."
          className="w-full bg-white/70 border border-line rounded-md px-4 py-3 text-ink placeholder:text-subtle resize-y focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/10 transition-colors"
        />
      </label>
    </div>
  );
}
