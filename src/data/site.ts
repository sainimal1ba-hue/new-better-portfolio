// site.ts — the single source of truth for identity + links.
// FACTS (email, urls, location, name) verified in portfolio-facts.md; do not
// change them without re-verification. Format changes are allowed; facts are not.
export const SITE = {
  name: 'Sainimal G E',
  wordmark: 'SAINIMAL',
  role: 'engineer · accessibility auditor · automation builder · upstream contributor',
  email: 'sainimal1ba@gmail.com',
  github: 'https://github.com/sainimal1ba-hue',
  linkedin: 'https://linkedin.com/in/sainimal-g-e-503345387',
  resume: '/resume.pdf',
  location: 'Chennai, Tamil Nadu, India',
  timezone: 'Asia/Kolkata',
  version: 'v2.0 · instrument no. 22',
  claim: 'I build software that audits software. This page is running its own audit, live, in your browser.',
  availability: 'Open to product-engineering roles — interning at CecureUs',
  claimParts: [
    'I build software that audits software.',
    'This page is running its own audit, live, in your browser.',
  ],
};

// The color pairs the specimen panel measures LIVE from this page's own
// computed styles. Each entry points at a real element pair by data attribute,
// so the ratio shown is the ratio of the actual pixels, not a copy of a token.
export const SPECIMENS = [
  { id: 'body-ink', label: 'body text · ink on chart paper', fgEl: '[data-spec="body-ink"]', pair: ['ink', 'paper'] },
  { id: 'secondary', label: 'secondary text · steel on paper', fgEl: '[data-spec="secondary"]', pair: ['steel', 'paper'] },
  { id: 'verdict', label: 'verdict ink · vermillion on paper', fgEl: '[data-spec="verdict"]', pair: ['verm', 'paper'] },
  { id: 'ledger', label: 'log text · paper on ink', fgEl: '[data-spec="ledger"]', pair: ['paper', 'ink'] },
  { id: 'ledger-acc', label: 'log verdict · vermillion-on-ink', fgEl: '[data-spec="ledger-acc"]', pair: ['verm-ink', 'ink'] },
  { id: 'stamp', label: 'stamp fill · paper on vermillion', fgEl: '[data-spec="stamp"]', pair: ['stamp-paper', 'verm'] },
];
