# What Shows and What Hides: Content Rules for the a12san Portfolio

This document decides what appears on the portfolio of a12san (GitHub: sainimal1ba-hue) and what stays off it. The public record is specific: one shipped product (CECUREUS — a mobile security app with progressive inline OTP verification, a hardened backend, and an app/dev/deploy PR trail), 22 merged upstream PRs across pandas, jq, Microsoft PyRIT, wgsl-analyzer and six other projects, 29 PRs in review at ray, cpython, aspnetcore, electron and others, and 96 public repos that are mostly forks. The rule throughout: every visible element must survive a roughly six-second scan and turn attention into verifiable evidence — one click from any claim to a PR, release, or live product.

## 1. SHOW — in priority order

Ordering logic: three audiences — a recruiter who scans, a hiring manager who skims case studies, an engineer who verifies. Eye-tracking sets the budget: The Ladders measured initial resume scans at roughly six seconds (Sources 4-6), and NN/g's "How Users Read on the Web" has shown since 1997 that people scan rather than read (Source 7). HN hiring managers add reality: the first filter is often non-technical, and "links to personal sites/projects/github" are called helpful (Sources 1-3).

1. **Hero: name, one-line claim, availability, one primary action.** "a12san — systems and product engineer. Go, Python, Rust, C/C++, TypeScript," a current availability line, and one primary CTA — a mailto link. Reason: the six-second budget is spent here; the claim line is the only copy most visitors read. Evidence: Ladders scan timing, NN/g scanning.
2. **Three to four case studies.** CECUREUS leads as the product story; the strongest upstream fixes follow as engineering case studies. Reason: hiring managers open exactly these; vague, unverifiable claims are their stated top red flag, and linked projects are what they actually click (Source 1).
3. **The upstream ledger: merged PRs, linked.** The verification layer for engineers. 22 merged PRs presented as a table with PR URLs. This is the site's differentiator — see Section 4.
4. **An "under review" column.** The strongest open PRs (ray, sherpa-onnx, gofr), honestly labeled. Reason: live review threads at major foundations signal an active contributor, not a past one.
5. **Contact block.** A dedicated professional email on the portfolio domain, city/region only, plus GitHub and one or two professional profile links. Reason: recruiters bounce off form-only contact pages; the email must be copyable in one click.
6. **About page.** Short, first person (Section 5).
7. **Resume download.** A dated PDF whose content mirrors the site, without photo, address, or birth date. Reason: ATS pipelines still demand a file; the site is the narrative, the PDF is the artifact.
8. **Live GitHub-synced counters, small.** "22 merged upstream PRs · 10 projects · last sync Dec 2026," with a cached static fallback. Reason: liveness signals maintenance — but as a footnote widget, never main content; raw activity is not evidence of quality.

## 2. HIDE — never visible

Each item below stays off the site, with the risk it creates if shown.

- **Street address, phone number, birth date.** Doxxing, phishing, and identity-fraud surface area; birth date invites age bias. Zero hiring value.
- **Personal email.** A personal mailbox gets scraped and spammed; publish a dedicated address on the portfolio domain instead, and keep private accounts unlisted.
- **NDA-bound or unshipped client work.** Deliverables, screenshots, or client names can breach contracts. If the story is strong, describe the problem domain and results abstractly, with permission, no client identifiers.
- **The 96-repo dump.** Most are forks; a portfolio that mirrors the GitHub profile reads as zero curation. Curate to 4 named projects.
- **Full commit feeds and activity embeds.** Activity volume is not judgment; it is noise that slows the six-second scan.
- **Skill percentage bars.** "97% Rust" is an unmeasurable self-grade; engineers treat these bars as a hiring red flag, not a data point.
- **Tech-logo walls.** Thirty icons with no attached work claim nothing verifiable; a technology should appear inside a case study, with a link.
- **Salary history.** Never relevant to visitors; it hands the other side a negotiation advantage before contact even starts.
- **Private social accounts.** Link only professional handles (GitHub, LinkedIn, and similar). Personal feeds leak the personal data this list keeps off the site.
- **Unfinished experiments.** Half-built ideas signal non-completion. If they must exist, quarantine them under a labeled "lab" with a stated purpose, not as peer projects.
- **The ten beginner practice PRs (March 2026, one-line exercise fixes).** Filter them out of every contribution widget; never let them into a case study. A hiring manager who opens one of these first concludes "tutorial contributor" and stops clicking — they poison the 22 real upstream merges sitting next to them.
- **Account metadata as identity claims.** Eight followers and a September 2025 account age are public on GitHub, but the site never repeats them; merged PRs into 50,000-star projects are the counter-evidence, and the copy leads with those instead.

## 3. Project presentation

**How many projects: four.** No study fixes an exact number; the honest basis is attention. At a six-second first scan and F-pattern skimming (Source 8), only the top three or four entries get real attention, and every extra card steals depth from those. Award-level portfolio case studies (Codrops, Source 10) unify a few deep project pages rather than spreading thin. Four is the floor of credibility and the ceiling of attention.

**Which four, in order:**

1. **CECUREUS — the flagship product.** The three merged PR tracks (CECUREUS, CECUREUS_DEV, CECUREUS_DEPLOY) read as a complete product lifecycle: features, development, deployment. One case study — progressive inline OTP verification, brand UI, hardened backend, deployment pipeline — with repo and live-deployment links. The only item that demonstrates end-to-end product ownership, which most OSS contributors cannot show.
2. **pandas CategoricalIndex fix (GH#72247).** A merged correctness fix in the most-used Python data library: pandas holds 50,770 GitHub stars and roughly 712 million PyPI downloads per month (pypistats, December 2026; Sources 14-16). Frame honestly as "a bug fix shipped inside software with this reach," never as co-authorship.
3. **wgsl-analyzer parser fix (@if attributes in for-loop headers).** Parser-level work in a language tooling project. Niche credibility with exactly the engineers who review systems candidates; pairs well with the Rust story.
4. **PyRIT static-analysis soundness fixes (microsoft/PyRIT, 5,290 stars).** Security-tooling work under the Microsoft org; reinforces the security narrative CECUREUS starts.

The jq docs, docling-serve docs, opencode.nvim, deja-vu, gortex, and repowise merges stay in the upstream ledger (Section 4) — visible, linked, not deep-dived.

**Case-study template (each field mandatory):**

- **Header:** project name, one-line role and outcome, links row (live site / repo / PR / release).
- **Problem:** what was broken or missing, and who it hurt. Link the issue. Example: "CategoricalIndex produced wrong results in case X (GH#72247)."
- **Constraints:** upstream review standards, compatibility range, CI matrix, maintainer expectations. Example: "Must hold across all supported Python versions and pass the full CI matrix."
- **Decisions:** what you chose, what you rejected, why. One or two sentences per decision. This is the section hiring managers actually read — where judgment becomes visible.
- **Outcome:** merged date, release it shipped in, and reach with a number and its source and date. Example: "Merged upstream; pandas ships ~712M downloads/month (pypistats.org, Dec 2026)."
- **Evidence links:** PR URL, review thread, release notes. Every claim one click from proof.

## 4. OSS presentation strategy

The 22 merged and 29 open PRs are the site's centerpiece. Present them as a ledger, not a wall.

**Structure: two columns, one table each.**

- **"Shipped upstream" (merged).** One row per PR: project, title, one-line impact, link. Cap the display at the 10 strongest; the GitHub PR-author page carries the rest. Group by ecosystem (Python data stack, language tooling, Go networking, security) rather than chronologically.
- **"Under review" (open).** Visually distinct — outline styling instead of filled, an explicit "in review at ray-project since Nov 2026" label, and the PR link. Pick the six strongest: ray (44,466 stars; Parquet row-group pruning), sherpa-onnx (16,472; VAD API rework), gofr (20,765; JetStream duplicate-delivery fix), plus the best of cpython/aspnetcore/electron. Honesty rules: never badge an open PR as merged, and say plainly that review at large projects is slow — reviewer bandwidth, not code quality, usually sets the clock. An open PR with active review discussion in a 44,000-star project is evidence of ongoing senior-level work; honest presentation beats hiding it.

**Impact framing with real numbers (all checked December 2026):**

- pandas: 50,770 stars; ~712,478,457 PyPI downloads/month (pypistats).
- jq: 36,639 stars; packaged in 250+ distribution repositories tracked by Repology (Sources 16-17) — a docs fix lands inside tooling installed by default across the Linux world.
- ray: 44,466 stars; ~16.6M PyPI downloads/month.
- cpython: 78,025 stars (open PR).
- A 2021 Linux Foundation survey reported by Ars Technica found 97% of hiring managers prioritize open source skills (Source 9) — the practice the market says it buys.

Framing rule: "the pandas bug you fixed ships at the scale of ~712M downloads a month" — attached to the specific PR, never inflated to "I built pandas."

**Live-sync mechanics:** fetch from GitHub's REST API at build time or client-side (issues search by author, filtered to the curated repo list), cache one to six hours (unauthenticated limit: 60 requests/hour), and ship a static JSON fallback for rate-limited requests. The practice PRs and fork activity are excluded by query allowlist, not display filtering. Sync badge: "GitHub-synced, Dec 2026."

**Avoiding the noisy wall:** no avatars, no commit graphs, no green squares, no 29-row open list. Two tables, ~16 rows, every row linking out. The firehose is one link away on GitHub; the portfolio's job is curation.

## 5. About page

120-180 words, first person, four beats: what I build (systems-level correctness work across Go, Python, Rust, C/C++, TypeScript), how I work (upstream-first — reproduce, fix, test, push it back to the project that has the bug), where I'm based (city or region), and what I'm open to. One paragraph of personality at most — a concrete preference ("I like fixing bugs other people route around") beats three paragraphs of hobbies. Tone: the voice of a good PR description — plain, specific, unhurried.

Photo policy: optional. If used, one neutral-background headshot, current, the same photo across LinkedIn and the site. If privacy is a concern, omit it — strong engineering portfolios work without photos, and the resume PDF should never contain one (bias risk in several hiring markets). No illustrated avatars next to professional claims; the mismatch reads as template work.

## 6. Copy and tone rules

- First person singular, always. "I fixed," never "a fix was implemented."
- Show, don't claim: every capability sentence carries a link or a number. A hiring manager in Source 1 put it flatly: avoid adjectives — replace "good communicator" with the thing that demonstrates it.
- Ban list on top of the standard cliches: "passionate," "results-driven," "detail-oriented," "rockstar/ninja/guru," "10x," "code wizard," and vague outcome speech. Source 1 flags unverifiable marketing language as the top resume red flag — the same readers click through to portfolios.
- Numbers are dated and sourced ("712M downloads/month, pypistats.org, Dec 2026") or cut.
- Resume-ese vs human voice test: read it aloud; if it survives a PR description, keep it; if it only survives a job board, rewrite it.
- Short sentences. F-pattern scanning (Source 8) means the first words of each paragraph carry the meaning; front-load.

## 7. Anti-pattern gallery

1. **The Repo Dump.** All 96 repos as cards. Curation is the first judgment a reviewer makes; a fork of every trending project says "collector," not "engineer."
2. **The Fork Farm.** A GitHub profile link presented as the portfolio itself, 90% forks. Same failure, outsourced to GitHub.
3. **The Skill Bar Chart.** "96% Go, 71% Rust." Fails because the number is self-invented and engineers know it.
4. **The Logo Wall.** Forty tech icons with zero attached work. Fails for the same reason with better graphic design.
5. **The Activity Theater.** Embedded commit heatmap and event feed. Volume is not judgment, and it buries the 22 merged PRs that are the actual evidence.
6. **The Practice-PR Ledger.** One-line tutorial fixes presented with the same weight as the pandas merge. Inverts the signal-to-noise ratio — hence the March 2026 practice PRs are filtered out entirely.
7. **The Splash-Only Site.** Three minutes of WebGL intro, no content until scroll four. Fails the six-second test; Awwwards juries may score it, hiring managers close it.
8. **The PDF Website.** An embedded resume. Fails because no links, no live data, no case studies — nothing verifiable.
9. **Under Construction.** TODO sections and dead links. Announces non-completion as a personality trait.
10. **The Password Gate.** "Client work — ask for the password." Unopenable evidence is no evidence; write the anonymized case study instead.
11. **The Adjective Bio.** "Passionate, results-driven, detail-oriented." The exact copy hiring managers say they skip (Source 1), and indistinguishable from generated filler.
12. **The Form-Only Contact.** No email, no handles, just a form of unknown destination. Busy recruiters do not fill out contact forms.
13. **The Stale Badge.** "Available for work!" dated 2025 in a December 2026 world. The site's most checkable claim, made false.

## 8. Sources

1. Ask HN: What do you want to see in a resume / GitHub profile? (hiring managers on links, adjectives, vague claims): https://news.ycombinator.com/item?id=23780236
2. Ask HN: Do employers actually look at your GitHub (screening order; recruiters asking for GitHub): https://news.ycombinator.com/item?id=10463253
3. Ask HN: Do you have a personal website? (mixed reports; sites as door-openers): https://news.ycombinator.com/item?id=24426312
4. The Ladders eye-tracking study PDF: https://www.theladders.com/static/images/basicSite/pdfs/TheLadders-EyeTracking-StudyC2.pdf
5. Press coverage of the six-second scan finding (HuffPost, 2012): http://www.huffingtonpost.com/2012/05/09/resume-design-eye-tracking-study-6-seconds_n_1503037.html
6. WEF agenda post on the same eye-tracking research: https://agenda.weforum.org/2014/11/what-recruiters-look-your-CV-resume/
7. Nielsen Norman Group, "How Users Read on the Web" (scanning, not reading): https://www.nngroup.com/articles/how-users-read-on-the-web/
8. Nielsen Norman Group, "F-Shaped Pattern of Reading: Misunderstood, But Still Relevant": https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
9. Ars Technica on the 2021 Linux Foundation hiring survey (97% of hiring managers prioritize FOSS): https://arstechnica.com/information-technology/2021/09/linux-foundation-says-companies-are-desperate-for-open-source-talent/
10. Codrops, "Case Study: Chang Liu Portfolio V4" (deep project pages over many cards): https://tympanus.net/codrops/2019/10/16/case-study-chang-liu-portfolio-v4/
11. Dribbble Stories, "5 Design Portfolio Mistakes That'll Send Clients Running": https://dribbble.com/stories/2021/05/18/5-design-portfolio-mistakes-that-ll-send-clients-running-in-the-wrong-direction
12. dev.to, "I Built a Portfolio Like a System, Not a Resume": https://dev.to/itslokeshx/i-built-a-portfolio-like-a-system-not-a-resume-1kh9
13. dev.to, "The Anthology of a Creative Developer: A 2026 Portfolio" (current section structure: identity, workshop, lab): https://dev.to/nk2552003/the-anthology-of-a-creative-developer-a-2026-portfolio-56jp
14. pandas PyPI download statistics (checked Dec 2026): https://pypistats.org/packages/pandas
15. ray PyPI download statistics (checked Dec 2026): https://pypistats.org/packages/ray
16. jqlang/jq repository (stars via GitHub API, Dec 2026): https://github.com/jqlang/jq
17. Repology jq packaging data (250+ repositories): https://repology.org/project/jq/versions
18. dev.to, "Beyond the Linear CV" (seen in dev.to's portfolio tag feed): https://dev.to/pascal_cescato_692b7a8a20/beyond-the-linear-cv-3fik

Star counts for pandas (50,770), ray (44,466), cpython (78,025), sherpa-onnx (16,472), gofr (20,765), PyRIT (5,290) and wgsl-analyzer (737) come from the GitHub search API, checked the day of writing; the 97% FOSS figure rests on the Ars Technica headline and the six-second scan on 2012-2014 press coverage, so both stay framed as reported claims.
