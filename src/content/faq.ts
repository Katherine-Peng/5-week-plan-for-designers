export type FaqItem = { q: string; a: string };

export const FAQ: FaqItem[] = [
  {
    q: 'Is this for me if I have never used AI tools beyond ChatGPT?',
    a: "Yes — that's the target reader. Week 1 assumes you've typed into a chat box once or twice and nothing more. By week 3 you'll be doing things most senior designers on your team aren't.",
  },
  {
    q: "How much does it cost?",
    a: "The program is free. You'll need a paid plan on one chat product (Claude.ai or ChatGPT — £18–£20/month) and ideally one AI IDE (Cursor or Claude Code — same price). That's it. The free tiers cap out fast and will skew your sense of what these tools can do.",
  },
  {
    q: "What if I miss a week?",
    a: "Slide the dates. The structure matters more than the schedule. The only week you can't skip is week 5 — the demo is the whole point. Everything before it is the means.",
  },
  {
    q: 'Do I need to know how to code?',
    a: 'No. You will read code that AI wrote, and you will sometimes change a colour or a label. You will not be expected to debug a stack trace or run npm install. If a tool requires a terminal, the lite path lets you skip it.',
  },
  {
    q: "Why a demo? Why not a certificate?",
    a: "Because nobody hires you, promotes you, or moves you to a more interesting project because of a certificate. They do it because they saw you do something. The demo is the artifact that survives the program.",
  },
  {
    q: 'Can my team do this together?',
    a: "Yes — and it works better in pairs. Use the buddy field on the commitment box. The two best things you can do are (1) ship your demos to each other on the same day, and (2) meet for 30 minutes at the end of each week to compare prompts.",
  },
  {
    q: "What happens after week 5?",
    a: "Nothing, from me. The program is finite on purpose. If it worked, you don't need a curriculum — you need a habit, and you'll already have one. If you want to stay in touch, the newsletter is the only follow-up.",
  },
];
