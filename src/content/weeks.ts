export type Resource = {
  label: string;
  href: string;
  minutes: number;
  tier: 'must' | 'recommended' | 'optional';
  source?: string;
};

export type Week = {
  n: 1 | 2 | 3 | 4 | 5;
  slug: string;
  title: string;
  tagline: string;
  hours: string;
  objective: string;
  reads: Resource[];
  build: { task: string; minutes: number; detail?: string };
  recall: { task: string; minutes: number; detail?: string };
  demoCandidate: string;
  litePath: string;
};

export const WEEKS: Week[] = [
  {
    n: 1,
    slug: 'partner-with-ai',
    title: 'Partner with AI',
    tagline: 'Hire the teammate',
    hours: '~3 hrs',
    objective:
      "Stop treating the model like a search box. By the end of the week you can run a real working session with Claude or ChatGPT — set context, hand off a task, iterate, and know when to stop. This is the muscle every later week is built on.",
    reads: [
      {
        label: 'Anthropic — Prompt engineering overview',
        href: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview',
        minutes: 15,
        tier: 'must',
        source: 'docs.claude.com',
      },
      {
        label: 'Andrej Karpathy — How I use LLMs (talk)',
        href: 'https://www.youtube.com/watch?v=EWvNQjAaOHw',
        minutes: 45,
        tier: 'must',
        source: 'YouTube',
      },
      {
        label: 'Anthropic — Be clear, direct, and detailed',
        href: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/be-clear-and-direct',
        minutes: 10,
        tier: 'recommended',
        source: 'docs.claude.com',
      },
    ],
    build: {
      task: 'Set up your working environment',
      minutes: 45,
      detail:
        "Open paid accounts on one frontier chat product (Claude.ai or ChatGPT) and one AI-native IDE (Cursor or Claude Code). Pin them to your dock. Free tiers will hold you back — pay the £20.",
    },
    recall: {
      task: "Write your 'how I work' system prompt",
      minutes: 60,
      detail:
        "One page. Your role, your team, what kinds of work you bring the model, the tone you want back, the things you never want it to do (no em-dashes, no 'certainly!', etc). Save it somewhere you can paste it at the start of every new chat.",
    },
    demoCandidate:
      "Three before/after pairs: a prompt you would have written in week 0, and the version you'd send today. Screenshot the outputs side by side.",
    litePath:
      "If you only do one thing this week: spend 30 minutes pair-thinking with Claude on a real work problem you have right now. Just talk. Notice what kinds of questions get good answers and what kinds don't.",
  },
  {
    n: 2,
    slug: 'prototype-with-ai',
    title: 'Prototype with AI',
    tagline: 'Make it real before the meeting',
    hours: '~3 hrs',
    objective:
      "Move from describing an idea to handing your team something they can click. By Friday you can take a Figma frame or a paragraph of intent and ship a working prototype in under an hour using v0, Lovable, or Cursor.",
    reads: [
      {
        label: 'v0 — Getting started',
        href: 'https://v0.app/docs',
        minutes: 15,
        tier: 'must',
        source: 'v0.app',
      },
      {
        label: "Lovable — How to prompt",
        href: 'https://docs.lovable.dev/tips-tricks/prompting',
        minutes: 15,
        tier: 'must',
        source: 'lovable.dev',
      },
      {
        label: 'Cursor — Quickstart',
        href: 'https://cursor.com/docs/get-started/welcome',
        minutes: 20,
        tier: 'recommended',
        source: 'cursor.com',
      },
    ],
    build: {
      task: 'Ship one working prototype of a real flow',
      minutes: 90,
      detail:
        "Pick something live in your backlog — an onboarding step, a settings page, a search-results state. Build it once with v0 (or Lovable). Push past the first ugly draft: iterate three rounds, fix the type ramp, fix the empty state, fix the loading state.",
    },
    recall: {
      task: 'Compare the AI prototype to your Figma version',
      minutes: 30,
      detail:
        'Write a short note (200 words) on what the AI got right, what it got wrong, and where the prototype was more useful for your team than the Figma file. Be honest in both directions.',
    },
    demoCandidate:
      "A 60-second Loom of your prototype with a voiceover: 'here's the brief, here's how long it took, here's the conversation that got me here.'",
    litePath:
      "Just ship one screen. Open v0, paste in two sentences of intent, accept the first reasonable result. The point is to break the seal — you can polish next week.",
  },
  {
    n: 3,
    slug: 'research-with-ai',
    title: 'Research with AI',
    tagline: 'Think faster, not louder',
    hours: '~3 hrs',
    objective:
      "Use AI as a research partner, not a transcription machine. Synthesize interviews, pressure-test your own thinking, and produce a one-pager you'd actually send to your PM — in a fraction of the time it used to take.",
    reads: [
      {
        label: 'Maggie Appleton — A brain in a vat',
        href: 'https://maggieappleton.com/llms-brain-in-vat',
        minutes: 15,
        tier: 'must',
        source: 'maggieappleton.com',
      },
      {
        label: 'Anthropic — Long context tips',
        href: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/long-context-tips',
        minutes: 10,
        tier: 'must',
        source: 'docs.claude.com',
      },
      {
        label: 'Ethan Mollick — Working with AI: two paths to prompting',
        href: 'https://www.oneusefulthing.org/p/working-with-ai-two-paths-to-prompting',
        minutes: 12,
        tier: 'recommended',
        source: 'One Useful Thing',
      },
    ],
    build: {
      task: 'Synthesize a real research artifact',
      minutes: 75,
      detail:
        "Take 3–5 interview transcripts, support tickets, or open-ended survey responses from a current project. Drop them into a single Claude conversation. Ask for themes, then push back on every theme — 'show me the quote', 'where's the counter-example', 'which of these is most actionable for a designer'.",
    },
    recall: {
      task: 'Write the one-pager',
      minutes: 45,
      detail:
        "Turn the synthesis into a one-page memo your PM would actually open: top insight, three supporting findings, one recommendation, one open question. You write the structure, the model fills the blanks, you edit.",
    },
    demoCandidate:
      'The one-pager itself, plus a 2-paragraph note on the workflow — what the model did, what you did, what you would never let it do alone.',
    litePath:
      "Pick one interview transcript. Ask Claude for the three things that surprised it. That's it — you've just done AI research.",
  },
  {
    n: 4,
    slug: 'systems-and-agents',
    title: 'Systems & agents',
    tagline: 'Automate the boring half of your job',
    hours: '~3 hrs',
    objective:
      "Stop doing the same prep work every week. Build one small agent or automation that runs without you — a weekly digest, a design-review checklist, a Figma-to-ticket pipeline. This is where AI stops feeling like a tool and starts feeling like leverage.",
    reads: [
      {
        label: 'Anthropic — Building effective agents',
        href: 'https://www.anthropic.com/engineering/building-effective-agents',
        minutes: 25,
        tier: 'must',
        source: 'anthropic.com',
      },
      {
        label: 'Claude Code — Overview',
        href: 'https://docs.claude.com/en/docs/claude-code/overview',
        minutes: 15,
        tier: 'must',
        source: 'docs.claude.com',
      },
      {
        label: 'Simon Willison — Agentic coding recommendations',
        href: 'https://simonwillison.net/2025/Oct/5/parallel-coding-agents/',
        minutes: 20,
        tier: 'recommended',
        source: 'simonwillison.net',
      },
    ],
    build: {
      task: 'Ship one small agent that runs without you',
      minutes: 90,
      detail:
        "Pick one repeating chore: a weekly competitor scan, an inbox triage, a design-review checklist applied to every PR, a daily summary of Slack channels you skim. Build it in Claude Code, a Zapier/n8n workflow, or a scheduled prompt. Make it actually run on a schedule before Friday.",
    },
    recall: {
      task: 'Write the operating manual',
      minutes: 30,
      detail:
        "A short doc — what the agent does, what it costs you per week to run, what to do when it breaks. If you can't explain it to your manager in one page, you don't understand it yet.",
    },
    demoCandidate:
      "A screenshot or short Loom of the agent's output landing somewhere real — a Slack channel, your inbox, a Notion page — every Monday morning.",
    litePath:
      'Skip the schedule. Just write the prompt that does the chore, save it as a snippet, and run it manually for one week. Automation can come later.',
  },
  {
    n: 5,
    slug: 'ship-the-demo',
    title: 'Ship the demo',
    tagline: 'Take the seat',
    hours: '~3 hrs',
    objective:
      "Package the strongest artifact from the last four weeks into a public demo: a Loom or a live walkthrough you'd share with your team, your manager, or a hiring panel. Then actually share it. The program ends with you in the room — not with a certificate.",
    reads: [
      {
        label: 'Hilary Gridley — Become an AI power user',
        href: 'https://www.hilarygridley.com/p/become-an-ai-power-user',
        minutes: 12,
        tier: 'must',
        source: 'hilarygridley.com',
      },
      {
        label: 'Julie Zhuo — The looking glass: AI and the craft of design',
        href: 'https://www.lookingglass.zhuo.org/p/ai-design-craft',
        minutes: 15,
        tier: 'recommended',
        source: 'The Looking Glass',
      },
    ],
    build: {
      task: 'Record the demo',
      minutes: 90,
      detail:
        "Pick the strongest artifact from weeks 1–4. Record a 3–5 minute Loom: the problem, the workflow, the output, what you'd do differently. No slides. No script you read off. Just you, the screen, and one cut.",
    },
    recall: {
      task: 'Ship it where you said you would',
      minutes: 30,
      detail:
        "Send the link to the person you wrote down in week 0. Same day. Post it in the channel you committed to. The whole program lives or dies on this step — don't sit on the file.",
    },
    demoCandidate:
      'The Loom itself, plus the message you sent with it. Save both — this is the artifact you take into your next 1:1, your next interview, your next round of work.',
    litePath:
      "If a Loom feels too heavy: write a 300-word LinkedIn post with three screenshots. The format doesn't matter. The shipping does.",
  },
];
