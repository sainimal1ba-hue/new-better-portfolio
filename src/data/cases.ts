// cases.ts — the four audit reports. Every fact traced to portfolio-facts.md
// (resume, December 2026). No invented numbers; where a metric exists it keeps
// its number and the outcome names the source event.
export interface CaseStudy {
  id: string;
  no: string;
  name: string;
  verdict: string;
  verdictKind: 'win' | 'live' | 'finalist' | 'shipped';
  line: string;
  problem: string;
  decisions: { label: string; text: string }[];
  outcome: string;
  stack: string[];
  links: { label: string; url: string }[];
  since?: string; // ISO date for a live day-counter, only where the facts date it
}

export const CASES: CaseStudy[] = [
  {
    id: 'accessaudit',
    no: '01',
    name: 'AccessAudit',
    verdict: '1st place — Blaze a Trail 3.0',
    verdictKind: 'win',
    line: 'A WCAG auditing platform that scans real URLs, simulates color blindness and low vision, and writes the fix.',
    problem:
      'Accessibility checking was manual: a person opens the page, runs axe-core by hand, eyeballs the color pairings, writes up each fix. Teams skip it, and the violations ship to the users they exclude.',
    decisions: [
      {
        label: 'D1',
        text: 'Scan real URLs, not pasted markup — Playwright drives a real browser, so the audit sees what a visitor sees.',
      },
      {
        label: 'D2',
        text: 'Simulate the disability, not just the rule — color-blindness and low-vision lenses re-render the page itself, the same feColorMatrix method this portfolio performs on itself.',
      },
      {
        label: 'D3',
        text: 'Generate the fix, not just the finding — Gemini 2.5 Flash turns each WCAG 2.1/2.2 violation into a code patch you can read before applying.',
      },
    ],
    outcome:
      'First place at Blaze a Trail 3.0. Built with React, TypeScript, Express, Playwright and MongoDB Atlas; axe-core under the hood.',
    stack: ['React', 'TypeScript', 'Express', 'Playwright', 'MongoDB Atlas', 'axe-core', 'Gemini 2.5 Flash'],
    links: [{ label: 'github — sainimal1ba-hue', url: 'https://github.com/sainimal1ba-hue' }],
  },
  {
    id: 'cecureus',
    no: '02',
    name: 'CecureUs',
    verdict: 'in production — since jun 2026',
    verdictKind: 'live',
    line: 'A cross-platform security app with a local LLaMA assistant and WhatsApp notifications.',
    problem:
      'Two native codebases doubled every fix. Support questions arrived faster than a human could answer them. Users missed time-sensitive alerts in channels they did not keep open.',
    decisions: [
      {
        label: 'D1',
        text: 'One React Native + TypeScript codebase instead of two native apps — development time cut 50% against the two-codebase baseline.',
      },
      {
        label: 'D2',
        text: 'A locally hosted LLaMA powers the support assistant, so conversations stay on our infrastructure — average response under 20 seconds.',
      },
      {
        label: 'D3',
        text: 'WhatsApp Business API for real-time notifications, because users already live there — engagement and response rate up 10%.',
      },
    ],
    outcome:
      'Shipped and running. The CECUREUS / CECUREUS_DEV / CECUREUS_DEPLOY pull-request trail is public on GitHub.',
    stack: ['React Native', 'TypeScript', 'LLaMA (local)', 'WhatsApp Business API'],
    links: [{ label: 'linkedin — sainimal g e', url: 'https://linkedin.com/in/sainimal-g-e-503345387' }],
    since: '2026-06-01',
  },
  {
    id: 'decision-engine',
    no: '03',
    name: 'Decision Engine CRM',
    verdict: 'finalist — Speedathon ’26, SRM',
    verdictKind: 'finalist',
    line: 'An AI-native CRM that prices on its own, from what each customer actually does.',
    problem:
      'Static discounts treat every shopper the same. Purchase histories, wishlists and search patterns sit in the database, unused, while the pricing decision waits for a human.',
    decisions: [
      {
        label: 'D1',
        text: 'An autonomous dynamic-pricing algorithm that reads purchase histories, wishlists and search patterns per customer.',
      },
      {
        label: 'D2',
        text: 'Real-time personalized discount strategies — computed continuously, not per campaign.',
      },
    ],
    outcome: 'Finalist at Speedathon ’26, hosted at SRM Institute of Science and Technology.',
    stack: ['AI-native CRM', 'dynamic pricing', 'real-time personalization'],
    links: [{ label: 'linkedin — sainimal g e', url: 'https://linkedin.com/in/sainimal-g-e-503345387' }],
  },
  {
    id: 'cp-auto-tracker',
    no: '04',
    name: 'CP Auto-Tracker',
    verdict: 'shipped — a cohort runs on it daily',
    verdictKind: 'shipped',
    line: 'One Apps Script library, distributed across accounts, tracking three judge platforms every day.',
    problem:
      'Competitive-programming tracking meant manual data entry — LeetCode, Codeforces, AtCoder, by hand, daily, for a whole engineering cohort. And a central Apps Script hits execution timeouts and API rate limits the moment it grows.',
    decisions: [
      {
        label: 'D1',
        text: 'Track LeetCode, Codeforces and AtCoder automatically, every day, with no human in the loop.',
      },
      {
        label: 'D2',
        text: 'Distribute one central library across client accounts to bypass Apps Script execution timeouts and API rate limits — the tracker scales by splitting itself.',
      },
    ],
    outcome: 'Manual data entry eliminated for an engineering cohort.',
    stack: ['Google Apps Script', 'LeetCode', 'Codeforces', 'AtCoder'],
    links: [{ label: 'github — sainimal1ba-hue', url: 'https://github.com/sainimal1ba-hue' }],
  },
];
