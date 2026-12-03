# BUILD REPORT — Late Again: Funniest One-Line Excuse

- Bounty: `u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c`
- Title: Late Again: Funniest One-Line Excuse
- Category: Growth, free entry, winner-take-all $2 (1st place only)
- Deadline: Thu 3 Dec 2026 23:30 WIB (16:30 UTC)
- Kit: downloaded fresh 3 Dec 2026, `bounties/late-again/kit/`
- Repo: `bounties/late-again/repo/` (main.ts, LICENSE MIT, README.md,
  package.json, .makefun/owner.json with wallet
  7ZpexZWkFZV4jwicRDNddTH6KXankEgL5bEH2Rpw3gN2)

## Chosen line (105 characters, 1 line — gate is 1–159 chars)

> A pigeon stole my badge at the station, and security would only accept a written apology from the pigeon.

Why it won: it reads as a real excuse for being late to work, earns its
laugh in the words themselves, keeps a straight face (something you could
actually say to a boss), uses a premise the field is unlikely to use (no
alarm, no traffic, no dog), and stays tight. The scene is concrete and
specific (badge, station, security); the punchline twists on security
demanding a written apology *from the pigeon*.

## Rejected runners-up (and why)

1. GPS wedding (100 chars) — "My GPS rerouted me through a wedding, and I
   stayed because the bride's father thanked me personally."
   Rejected: vivid and specific, but the final beat is soft — being thanked
   is pleasant, not a punchline twist. Loses to the pigeon line's absurd
   demand.
2. Printer resignation (101 chars) — "The printer printed my resignation
   by itself, so I spent the morning convincing it I still work here."
   Rejected: good twist, but it explains a morning at the office, not
   arriving late to work — weaker on criterion 1 (reads as an excuse for
   being late).
3. Goose bike lane (82 chars) — "I got stuck behind a goose in the bike
   lane and, legally, I could not overtake it."
   Rejected: tight and funny, but the joke is mostly the word "legally";
   less vivid/specific than the pigeon line and the scene is thinner.

Other candidates considered and dropped: coffee machine files a complaint
with HR (104); office plant sends a calendar invite (114); barista cup
taken as a legally binding day off (90); revolving door wins on points
(87); satnav shortcut through a farmers' market, hired to sell jam (96);
Roomba declares the hallway a separate country (88); fire drill, candle
with seniority (77). All original; none copied from the kit's house texts.

## Verification

- `node repo/main.ts` run locally: writes exactly the chosen line to
  `/output/entry.txt` — 105 chars, 1 line, UTF-8, no trailing newline.
  Deterministic, no network, no input. (Node v24.22.1.)
- Kit check (`node cli/makefun.mjs check --kit . --repo <repo> --worktree`,
  run 3 Dec 2026 ~16:02 WIB):
  - PASS: competition_open, snapshot (5 files, 2,841 bytes),
    license_osi (MIT), entrypoint (main.ts, node22)
  - SKIP: strategy_note (not asked), committed_secret, all transcript
    checks (no transcripts yet — parent's step)
  - FAIL: transcripts_present only — expected; transcripts are bundled
    and submitted by the parent, not by the builder.
  - At submission: repo_public, repo_owner (.makefun/owner.json is in
    the worktree), repo_created_after_open, commit_in_repo,
    duplicate_snapshot — all need the GitHub push (parent's step).
  - Verdict printed: "not ready: fix transcripts_present, then check again"
- grade-local: not applicable to this bounty. The check output states:
  "grading is the server's, not check's: there is no local grade of this
  competition, the server grades every entry."

## Status

Build verified and ready for mock-judging. NOT submitted, NOT pushed to
GitHub, no logins, no API keys used.
