# Night blocks — index

Unattended blocks: one file per block, newest first. These are lab-journal entries and are
**append-only** — a report records what was true on the day it was written and is never rewritten.

This index exists because `reports/night/` sat outside every guard until ONE-TRUTH-2 stage 5: a
report here could be orphaned, or an index link could dangle, with nothing noticing.
`node scripts/check-index.mjs --dir=reports/night --index=reports/night/INDEX.md` now checks both
directions.

- [MORNING-WEBSITE-CONTRACT-2.md](MORNING-WEBSITE-CONTRACT-2.md) — the morning sheet for
  WEBSITE-CONTRACT-2 (2026-12-07): the website contract's missing pieces built by the race itself —
  the way back, the chat frame's sandbox, test rounds and their deletion, the health address, the
  §12 checklist, the forks and the owner's questions.

- [MORNING-GOING-ONLINE-PREP-1.md](MORNING-GOING-ONLINE-PREP-1.md) — the morning sheet for
  GOING-ONLINE-PREP-1 (2026-11-13): the owner's decisions D1-D6 for the first online install (website
  mode); the security contact, the legal pages in website mode, the backup copies to OneDrive, and the
  GOING ONLINE row rewritten.

- [MORNING-WEBSITE-EXTRAS-1.md](MORNING-WEBSITE-EXTRAS-1.md) — the morning sheet for WEBSITE-EXTRAS-1
  (2026-11-12/13): open registrations on the website (7a, OWNER-4) and the website chat (7b, OWNER-5),
  the website's facts with lines, the forks, the tests, the real-website check.

- [MORNING-WEBSITE-EMBED-1.md](MORNING-WEBSITE-EMBED-1.md) — the morning sheet for WEBSITE-EMBED-1 (2026-11-11/12):
  RaceArena under the website's path and accounts, done / running / open / needs the owner, per piece.

- [MORNING-2026-10-12.md](MORNING-2026-10-12.md) — the morning sheet for the owner's AUDIT-1
  decisions of 2026-10-12: the GitHub settings, pieces 1-4, the review branch, the handover.

- [MORNING-2026-10-09.md](MORNING-2026-10-09.md) — the morning sheet for AUDIT-1 and the hardening
  set of 2026-10-09: done / running / open / needs the owner, appended after every piece.

- [MORNING-2026-10-08.md](MORNING-2026-10-08.md) — the morning sheet for the chain of 2026-10-08:
  done / running / open / needs the owner, and every refused step with its exact text.

- [MORNING-2026-10-07.md](MORNING-2026-10-07.md) — the morning sheet for SOAK-1 and its follow-on block of 2026-10-07:
  done / running / open / needs the owner, appended after every step.

- [MORNING-2026-10-06.md](MORNING-2026-10-06.md) — the morning sheet for the 2026-10-06 night chain:
  done / running / open / needs the owner, updated after every piece on that piece's branch.

- [MORNING-2026-10-04.md](MORNING-2026-10-04.md) — the morning sheet for the 2026-10-04 night chain:
  done / running / open / needs the owner's word, updated after every piece on that piece's branch.

- [MORNING-2026-10-03.md](MORNING-2026-10-03.md) — the morning sheet for the 2026-10-03 chain:
  done / running / open / needs the owner's word, updated after every piece on that piece's branch.

- [MORNING-2026-10-02.md](MORNING-2026-10-02.md) — the morning sheet for the 2026-10-02 night chain:
  done / running / open / needs the owner's word, updated after every piece on that piece's branch.

- [BREAKAWAY-COUNT-2026-09-20.md](BREAKAWAY-COUNT-2026-09-20.md) — **★★★ 16 in 100, and every
  previous count measured the wrong distance** (2026-09-20, `diag/breakaway-count-1`; **a count, no
  engine source, nothing minted**). ★★ **In the last 30% of the race a breakaway by the OWNER'S
  definition — back of the leading group to the FRONT of the field — happens in 16.0% of races
  (48 of 300)**; the same 300 races measured leader-to-second, which is what every prior count in this
  project used, give **2.7%**. A six-fold difference, and `BREAKAWAY-RECOUNT-1.md:25` shows the
  original harness was `live[0].t - live[1].t` — leader minus second. ★ **It is usually a GROUP**:
  only 16.7% of qualifying races have one racer alone in front; pairs (31.3%) and trios (29.2%)
  dominate. ★ Held above half its peak for a median **11.10 s**, and **31.3% are never closed** before
  the finish. ★★ **The gap brake did not reduce his number**: whole-race leader-to-second is 22.7%
  with the brake on against 21.0% recorded two days before it shipped. ★ Strongly threshold-sensitive
  — 48.0% at 0.5 canvas widths, 16.0% at his 0.698, 2.0% at 1.0. ★★ §6 resolves the contradiction
  between two of today's reports: SHAPE-UNCAST's "N=25 over 300 races" was 30 races, its per-track
  figures are superseded, and its "more than every cast role combined" claim is retracted.

- [BREAKAWAY-ACTION-2026-09-20.md](BREAKAWAY-ACTION-2026-09-20.md) — **★★★ no arm wins, and stage 1
  would have said one did** (2026-09-20, `diag/breakaway-action-2026-09-20` pieces 1 and 2;
  **measurement only, nothing minted**). Eight arms — the 3×2 grid of `choreoOutcomeStart`
  0.60/0.65/0.70 against stages `quiet` and `wild`, plus `medium` and a no-stage lever pair. ★★ At
  N=300 the three `wild` arms sit within **1.4 px** on the fixed [0.70, finish] window — 80.8 / 82.2 /
  81.0 — while **at N=30 the same arms read 100.0 → 83.7 → 71.0**, a 29% "improvement" that was
  noise. ★ Lead changes rise slightly with the boundary (60 → 64 whole-race) but are **flat at 2.0
  inside the headline window**. ★★ **The action STAGE moves both questions and the boundary moves
  neither**: `wild` has a smaller last-30% gap than `quiet` (80.8 vs 88.8) and more lead changes (60
  vs 55). ★★ **STANDING QUESTION ANSWERED — `searound` 88.3% and `luger-hill` 91.4% band arrival at
  N=300, neither fails the gate**; `luger-hill` is the best of the ten. ★ Three conservative readings
  are named at the top: `sim-fairness.mjs` at 176 s/race was infeasible, the two gate routes did not
  demonstrably agree (so the band figures are labelled the author's), and **the start-row half of the
  gate could not be measured at all** — the racer objects on this path carry no `startRowIndex`.

- [SHAPE-UNCAST-2026-09-20.md](SHAPE-UNCAST-2026-09-20.md) — **the uncast share holds across ten
  tracks, and the contested fight is unfinished work** (2026-09-20,
  `diag/breakaway-action-2026-09-20` piece 3; **read-only, nothing changed**). ★ **52.0%** of
  breakaways in the shipped world have an UNCAST leader across all ten tracks (N=25 breakaways over
  300 races), against SHAPE-CENSUS-1's 55.6% on one — the headline holds. ★★ But it is **not
  uniform** (river-run 6.3%, luger-hill 100%), and at the larger N=201 `sovereign-lead` ALONE (95)
  exceeds uncast (85), so "more than every cast role combined" is true of the small sample and false
  of the large one. ★★ `relationalWaypoints` (heroCurveGenerator.js:383) is never cast because
  **nothing can call it**: it returns a PAIR while every seam is single-racer, and the five
  parameters it needs are produced by **no function in the repository** — there is no
  `relationalTiming` beside `feasibleTiming`/`heldTiming`/`attackerTiming`. **Unfinished work, not
  config and not a cast site.**

- [MORNING-2026-09-20.md](MORNING-2026-09-20.md) — the morning sheet for 2026-09-20: done / running /
  open / needs his word, with the stage-1 grid and the three things that were not what the brief
  assumed — `sim-fairness.mjs` at 176 s/race being infeasible, the two gate routes not demonstrably
  agreeing, and the whole-race breakaway maximum falling in a phase no arm touches.

- [BREAKAWAY-LEVER-1.md](BREAKAWAY-LEVER-1.md) — **★★★ the racer in second is braked to his drawn
  place, and the command arrives** (2026-09-19, `diag/breakaway-lever-1`; **measurement only — no
  engine source, no key, no default, nothing minted**). The follow-up to BREAKAWAY-GROWTH-1: while the
  gap grows, ★★ **the rank servo commands the second-place racer SLOWER on 86.5% of growing frames**
  (N=300, 59,999 frames; 85.8% at N=30). ★★★ **The cause is upstream of the servo — he is almost never
  the racer the plan drew to be second**: his drawn place is a median 4th, and on the 67.2% of frames
  where it is 3rd or worse he is braked on **99.8%**. ★ **It is not a delivery fault**: commanded
  0.92458 against 0.92368 in force, the ease restarted on 5.8% of frames having travelled a median
  0.032 — which qualifies SERVO-FAULT-1 rather than confirming it here. Drafting reaches him on
  **20.4%** at ×1.04; the gap re-roll tilt would push him **UP on 79.8%** and is swamped; nothing
  tightens his ceiling. ★ **The `--smallg-diag` tie case never occurs — 0 of 6,150 and 0 of 59,999.**
  ★★ And a guard finding: **`engine-reach --check` reports an UNTRACKED file as outside the hull**, so
  a new file must be committed before the guard can speak about it.

- [PLANNED-COMEBACK-ONLY-1.md](PLANNED-COMEBACK-ONLY-1.md) — **★★★ only a planned comeback is shown,
  and the drawn winner turns out not to be a `pursuer`** (2026-09-19, `feat/planned-comeback-only`
  commit 1; **nothing merged, nothing minted, no shipped default touched**). ★★ **Two lines of
  behaviour**: the drawn-winner cast site stops emitting `comebacker`, and `comebackDetector.best()`
  refuses instead of falling back to the B1 pool. ★★★ **Measured over 200 races per arm**: every
  unplanned COMEBACK_ZOOM is gone — **29 on the drawn winner, 13 on a racer cast in no role at all,
  1 on a pursuer** — while the racer whose comeback WAS planned **gains 20 shots he was being crowded
  out of**; net 153 → 130, races with no comeback shot 47 → 70, and **179.8 s of freed screen time
  goes to four states that already existed** (BATTLE_ZOOM 41%, LEAD_CHANGE 32%, LEADER_ZOOM 14%,
  OVERVIEW 12%) — **nothing was built to fill the gap**. ★★ **The race does not move: 300/300 races,
  all 12,000 finishing times, worst delta 0 ms**; world and world-off unmoved, camera and render
  moved and **NOT minted**. ★ **He is `sovereign-lead`, not a `pursuer`** — he leads in 90.7% of races
  and holds the race's peak gap in 30.2%, against the pursuer's 64.2% and 8.9%, so the pair at that
  site collapses to one existing name and no new concept enters the tree.

- [ARRIVAL-BRAKE-1.md](ARRIVAL-BRAKE-1.md) — **★★★ the standing red browser test is not the gap brake;
  it is an assertion its own author replaced fifteen hours later** (2026-09-19,
  `chore/2026-09-19-clean` piece 5; **read-only, no assertion touched, no default moved**).
  ★★ **Measured on both settings of the same fixture** (dirt-oval, seed 41003, 20 racers, `quiet`):
  with `gapBrakeEnabled` **off** the test still fails, **0.812 against a 0.5 bar**; with it on, 0.890.
  The brake's command is the one obeyed on the held racer in **0** of 1,303 braked frames — what it
  changes is who is LEADING, not his multiplier. ★★★ **What it is instead:** his drawn place is 4 and
  the block is rank ≤ 5, so nearly every sampled frame has him better than his drawn place and the
  servo pulls him back — braked in 227/332 at rank 2, 893/1016 at rank 3. Band steering after arrival
  was **deliberately removed by `17193be6` ARRIVAL-STEERED-AGAIN-1 at 17:07 on 2026-09-13**, fifteen
  hours after the spec was written; that commit **turned the node test around and did not touch the
  browser spec**, and the browser suite is night work so nothing ran it. ★ The spec's own comment two
  lines above the assertion already says the shipped behaviour brakes him "about seven frames in ten"
  — measured at **69.6%**. **NO REPAIR: which of the two is right is the owner's.**

- [PROD-BROWSER-1.md](PROD-BROWSER-1.md) — **★★★ the production browser arm already existed, and
  running it whole for the first time found NO bundle defect** (2026-09-19, `night/2026-09-19` piece
  4; **nothing wired, no source changed**). ★★ **`scripts/serve-production.mjs` is the wrong thing to
  wire**, with three addresses: it injects no runtime config, so the page would resolve its API to
  `http://localhost:4000` — the owner's — which is the exact isolation failure `e2e-env.js`'s header
  records; and it REPLACES `%LOCALAPPDATA%\racearena-preview` on every run, the directory serving
  4173. ★ **`client/playwright.prod.config.js` (PROD-ARM-1) already runs the same specs against the
  built bundle in the shipping shape** — and nobody had ever run it whole: **115 passed, 10 failed,
  35.0 min**. ★★★ **Every one of the ten classified by re-running it on BOTH arms: one pre-existing
  (`arrival-shape`, fails on dev too), two flake, and SEVEN a single cascade** from the arm's server
  becoming unreachable mid-run — failing in 2–7 s where the dev arm takes 2–4 min. ★ **The one real
  arm difference is the SHAPE, not the bundle**: one process serves the API and the page, so when it
  goes the page goes too. ★ Side finding: **103 leftover e2e data directories, 262 MB**, never cleaned
  up and documented nowhere.

- [RACE-PARAMS-2.md](RACE-PARAMS-2.md) — **★★ the knowingly-transcribed race-parameter derivation has
  one home, and BOTH mirrors are gone** (2026-09-19, `night/2026-09-19` piece 5; **nothing minted, no
  behaviour changed**). `RaceScreen/index.jsx:554-613` held the step between a track/world/racer-type
  and the twenty fields `createRaceFromIdentity` takes; `scripts/camera-replay.mjs` called itself a
  **transcription** in its own header and `scripts/parity/goldenRunner.mjs`'s arm C assembled the
  arguments by hand while claiming to be "the REAL browser core". ★ **`buildRaceCoreParams` in the
  module that already owned half of this** (`raceParams.js`, ONE-HOME-RACE-PARAMS-1) — nothing new
  computes anything; `deriveSpriteGeometry`, `W_REF_MAX` and `normalSpeedFrom` are all reused.
  ★★ **All four fingerprints unmoved and both golden races byte-identical**, which is the direct check
  on the runner this piece rewrote. ★ Eight further hand-assembled call sites are listed with the
  reason each was left — **the two fingerprint instruments are a RULE, not a backlog item**.

- [INSTALL-GAPS-1.md](INSTALL-GAPS-1.md) — **★★★ a fresh install cannot create its first admin by
  following the documents** (2026-09-19, `night/2026-09-19` piece 6; **read-only — builds, configures
  and registers nothing**). ★★ **`README.md:32-34,39` and `docs/SETUP.md:58-60,65` both say to copy
  `RA_BOOTSTRAP_TOKEN` out of `docker-compose.yml`, and INSTALL-SECRETS-1 deleted it from there on
  2026-09-08.** `npm run configure`, the only supported source, appears in no local-install document;
  the override file is called "optional" and since that change is required; and the example file
  copying is recommended still carries no token. ★ **Also blocking:** no document ever says
  `cd server && npm install`, which both of SETUP's non-Docker paths need. ★ **Undocumented but
  working:** no upgrade procedure anywhere, no backup procedure while `server/data/README.md` says
  loudly that nothing backs it up, `npx playwright install chromium` named only inside the ship
  ceremony, `scripts/migrate-teams.mjs` named in no document at all. ★★ **What breaks without his
  data directory: NOTHING** — measured; the three unseeded directories are empty in his install too,
  and his three extra backgrounds are referenced by no track.

- [STAMP-CLOSURE-1.md](STAMP-CLOSURE-1.md) — **★★★ two of the three measured-stamp stamps were stale
  in their DIGITS and the guard reported zero** (2026-09-19, `night/2026-09-19` piece 3; **nothing
  re-stamped, nothing minted**). All three measurements re-run: `tracking-lag` **six of six frame
  counts moved** (8415/1509/13133/7573/4005/2089 → 7399/2249/13210/8335/3238/1973), `straggler-truth`
  **eight of eight numbers moved**, `ENGINE_INPUT_MODULES` **holds at eleven**. ★★ **THE CAUSE: both
  stale stamps declare `depends=client/src/modules/camera/…` while their measurements drive a WHOLE
  RACE** — and what moved them is the gap leader brake in `defaults.js`, which neither names. The rule
  was right and the hand-written set was too small. ★ **A `via=` field now names what produced the
  stamp and the same question is asked over its REAL IMPORT CLOSURE** (`closureOf`, reused not
  written): **3 of 3 verdicts match the re-measurement, for +0.7 s** against ~7 minutes to re-measure
  one stamp. Proven both ways on a controlled fixture. ★ Also: a commit that re-stamps AND changes the
  dependency **invalidates itself and `--staged` cannot see it**; and the guard's own test file could
  only run while the guard PASSED — both named and the second fixed.

- [BLIND-WINDOW-1.md](BLIND-WINDOW-1.md) — **★★ the two indifferent instruments, and it was never the
  cast** (2026-09-19, `night/2026-09-19` piece 2; **nothing minted, no shipped default touched**).
  ★★★ **BLIND-SABOTAGE-1's diagnosis was wrong**: the plan IS delivered, the roles ARE cast, and
  **`COMEBACK_ZOOM` never fires on either fixture at all** — so the delivery could never have been the
  blindness. Each instrument had its own. ★ **`check-ending-frame.mjs` claimed the ending WINDOW and
  rendered ONE frame** at the last crossing; it now walks the whole `finishHoldAfterLastMs +
  finishPauseMs` window — **20 frames over 5,000 ms, 0.5 s → 0.7 s**. ★ **`finish-band-truth.mjs`
  claimed "the shots he actually watches" and pinned `CAM_SEED = 1439767152`**, a camera the product
  cannot produce; it now derives it as the browser does, and the table moves on **2 of 10 tracks**.
  ★★ **Both proven by PRODUCT-side sabotage in both directions** — a scrim from the second ending
  frame (old guard PASSES, new one FAILS) and a broken `CAMERA_SEED_SALT` (old table identical, new
  one differs). ★ Honest limit: the second detector moves **two rows of ten**. All four fingerprints
  measured before and after and **unmoved**.

- [COMEBACKER-READERS-1.md](COMEBACKER-READERS-1.md) — **★★ one production reader of the role name,
  and it is the camera; the assumption that the camera already ignores the fall-back racer is FALSE**
  (2026-09-18, `read/comebacker-readers-1` off master `fe12fa95`; **read-only, no source changed,
  nothing minted or merged**). ★ **`git grep -i comeback` over all tracked files: 2,493 hits in 311
  files**; the literal-comparison pattern returns **13, of which ONE is production code** —
  `comebackDetector.js:86`. ★ **The race never reads a role at all**: `git grep role` over
  `raceCore.js`, `raceStep.js` and `raceBehavior.js` is **empty**, and the generator's only role tests
  are against `'attacker-b2'` (`:792`, `:818`), its own comment at `:789` saying to read `held` from
  the curve "not from the role name". ★★ **MEASURED, N=200 races / 157 COMEBACK_ZOOM entries**: the
  camera shoots the **fall-back-cast** racer at **21.11 per 100 such racers** against an **uncast**
  racer's **0.04** — about **500×** — taking **19 of 157 shots**, so the assumption is refuted. The
  **staged** racer is favoured at **77.94**, but by the measured catch-up, not the name: all three
  write sites (`:616`, `:657`, `:672`) emit the identical string, so all three enter `_cast`.
  ★ **The role name selects the POOL** (`_cast` else `_b1`, `comebackDetector.js:170`; the forced shot
  gated at `CameraDirector.js:889`) **and a measured catch-up selects the racer within it**.
  ★★ **Under a rename the race stays byte-identical and `world`/`world-off` CANNOT move** —
  `fingerprint-default.mjs` builds no director and delivers no plan — **but `camera` and `render`
  DO**, since both build one and deliver a plan; in **14 of 200 races** the fall-back racer is the only
  `'comebacker'`-roled racer, so `_cast` would empty and `best()` would fall to `_b1`. ★ Eight tests
  pin the literal, five diagnostic counters would drop, ten living docs name it, and the **sim
  observers are immune** because `hero-adherence.mjs:29-34` derives the role from geometry.
  ★ **No name proposed, nothing built.**
- [BREAKAWAY-GROWTH-1.md](BREAKAWAY-GROWTH-1.md) — **★★★ where a breakaway's growth comes from: the
  racer BEHIND is held back, the leader does not run away** (2026-09-19, `feat/pursuer-rename` commit
  2; **read-only, nothing minted**). Ten tracks, seeds 1–30, **300 races**, 40 racers, the Quick-Test
  roster, `wild`, brake ON at shipped values. **242 races open a lead above the brake's allowance.**
  ★★★ **Pooled over the growing frames the leader's own acceleration is −0.9% of the growth; the
  racer behind slowing is 59.5% and a difference already present is 41.4%** — the leader is faster
  than his own pre-gap baseline in only **84 of 234** races. Distribution: never-closed **88**, field
  decelerates **78**, leader accelerates **30**, unattributed **38**, no baseline **8**.
  ★★ **The seven-factor split is exact and `governorMult` and `areaBonusMult` are identically inert
  in this window**: `baseSpeed` **66.5%**, `trajectoryMult` (the plan's own channel, and the brake's)
  **38.3%**, drafting **−17.4%**. ★ **The brake is engaged on ~90% of the growing frames and is the
  binding command on 23%** — the servo is already asking for less. ★ An **eighth, additive term** —
  the hard-separation push at `raceBehavior.js:1414` — is named, measured and contributes **exactly
  zero** here (two independent probes agree to the unit). ★ **Part two is the branch handover**:
  both arms run from unmodified checkouts, comeback shots on the renamed racer **30 → 1**, the one
  survivor being exactly the `luger-hill` seed 19 the rename's own commit named — and two Quick-Test
  seeds to look at (**city-circuit 10**, **seatrack 27**) plus a staged-comebacker control
  (**city-circuit 3**). Data and harnesses in `breakaway-growth-data/`.
- [GATE-THREE-SEEDS-1.md](GATE-THREE-SEEDS-1.md) — **★★★ the gate at three fixed seeds: last night's
  regression does not reproduce, and the brake is exonerated** (2026-09-18, `night/2026-09-18` piece
  1; **measurement only**). Seeds **12345, 777, 31337**, both arms, the pinned N, **18,000 races**;
  control a probe copy at the same commit differing in one key. ★★★ **The control arm flagged 0, 0
  and 3 rows on the three draws** — so last night's *"control is clean"* was one draw, and at seed
  31337 the brake-OFF tree flags MORE tracks than the shipped one. ★★ **Pooled over 900 races per
  track the control is Holm-unfair on 4 tracks against the shipped arm's 2**; `ice-track`, half of
  last night's headline, **reverses** — pooled it flags on the control and is fair shipped.
  ★ **`searound` is flagged on the shipped arm in all three seeds**, which by the rule's letter is the
  first line — **but it fails on the control too, so it is not brake-caused.** ★★ **The rows settle
  it**: on every flagged track the two arms' per-row win shares agree to within about a point —
  luger-hill pooled runs 16.3/17.1/18.0/22.1/**26.4**% shipped against 14.9/18.1/18.0/22.6/**26.4**%
  on the control, expected 20.0. The brake changes who wins in a fifth of races and not which start
  row they come from; it reached every seed (~50% of races differ, ~19% winner changes). ★ **What IS
  wrong is `searound` and `luger-hill` on both arms** — the standing bias on record since
  2026-07-31. **Nothing reverted; the brake stands.** ★ luger-hill's control-arm front row at
  **14.9%** against 20.0% expected is a sixth measurement against the D25 sign sentence.
- [BLIND-SABOTAGE-1.md](BLIND-SABOTAGE-1.md) — **★★ the six blind instruments are in THREE states,
  not two, and only one of the three "fixed" ones can be proven by sabotage** (2026-09-18,
  `night/2026-09-18` piece 6; **the real tree was never instrumented** — every sabotage ran in a
  detached probe worktree). Confirmed at the tree first by `grep -c 'makeCameraPlanDelivery'`: three
  at **2** calls, three at **0** with one header comment each naming the helper and the reason.
  ★ **`exp-anchor-truth-ab` CAUGHT the sabotage** — `e1e833b69d656084` → `76aae5fde8a0fb3e` when the
  delivery is replaced by the pre-fix no-op. ★ **`check-ending-frame` and `finish-band-truth` did
  NOT** — identical output both ways (17 fillRects and PASS; 33 lines byte-identical).
  ★★★ **Those nulls are findings because the mutation was proven REACHABLE**: re-armed to throw, both
  die on the line (`check-ending-frame.mjs:296`, `finish-band-truth.mjs:324`), and the one instrument
  that moved is the positive control that licenses the other two. ★★ **Correction of emphasis**: the
  record's *"fixed, byte-identical"* reads as reassurance; sharper, **the fix buys nothing measurable
  there — they were never blind to anything THEY measure**, and a green from either is neither more
  nor less trustworthy than before. The fix should stay anyway. ★ Its baseline moved since the record
  (`ae72523ffb80e39c` → `e1e833b69d656084`) — **that is the brake shipping, not a regression**, shown
  side by side. ★ The three structural ones were **not** fixed and each would be a rebuild, with what
  it would take named per instrument.
- [VERIFY-POINTS-1.md](VERIFY-POINTS-1.md) — **two of the four are already done and on master; one I
  could not identify and one I could not confirm** (2026-09-18, `night/2026-09-18` piece 5; **nothing
  built**). ★ **Point 1, the client build inside the check run: DONE on master** as `cae917c8` —
  before it, **nothing built the client** (zero matches for `vite build`/`npm run build` in `verify`
  or `ci.yml`), and the bundle audit now runs as **step 2 of the same guard** so it cannot race the
  artefact it judges. **It removed no coverage; it added some.** ★ **Point 2, the unit-suite
  environment: DONE on master** as `dd963859` — **232 s → 172 s**, **70 of 261** test files carrying
  `// @vitest-environment node` at the tree tonight, the jsdom default unchanged so a new file is safe
  by construction. ★★ **The brief's figures for point 2 describe the PROPOSAL, not the change**
  (*"137 files, 176 → 86 s"* against 69 files and 232 → 172 s) — the candidate set was cut by a
  two-pass membership test whose second pass required the identical passing AND skipped counts in both
  environments. ★ **Point 3, the nine warm-up races: NOT IDENTIFIED** — searches listed; the only
  warm-up in the tree is `phys-bench.mjs:70`, **300 physics steps, not nine races**. ★ **Point 4, the
  production arm: NOT CONFIRMED** — two plausible readings naming different work, and picking one
  would change what a gate covers.
- [COMEBACK-RERACE-1.md](COMEBACK-RERACE-1.md) — **★★ the comebacker branch re-raced on BRAKED
  master: it still costs breakaways, and the brake does not absorb it** (2026-09-18,
  `night/2026-09-18` piece 2; **nothing merged, tagged or deleted** — master was merged into a probe
  copy and never pushed). Ten tracks, seeds 1–30, **300 races per arm**, shipped defaults, brake ON,
  ★ **no instrumentation in either tree**: the cast split is read from `getHeroRoles()` /
  `getHeldRelease()` / `getTargetRank()`, so the branch's own "instrumented build" was not needed.
  ★ **The control reproduces the ship's mint to the digit** (8 of 300 over 124 px, worst lead 187.5 px).
  ★ **The two KEPT cast sites do not move** (0.61→0.61, 0.70→0.72) and **only the removed column goes
  to zero** (0.41→0.00); comebackers/race **1.72→1.32**, races with none **13→30 of 300**.
  ★★ **THE COST: >124 px late gaps 8→15 (nearly double), worst lead 187.5→197.6 px, p90
  127.7→133.0 px, median almost still (86.5→88.3)** — the brake's own signature running backwards.
  Contested finishes unchanged (125→124); **176 of 300 byte-identical, 81 winner changes (27%)**.
  ★★ **The brake is NOT absorbing it** — it fires **6% MORE** on the branch arm (160,864→170,881) and
  the tail still grows. ★ But it IS working: the branch's own fixture showed the worst lead growing
  **107 px**, here it grows **10.1**. **The reason it was not landed still holds.**
- [D25-SIGN-1.md](D25-SIGN-1.md) — **★★ the luger-hill sentence has the sign backwards, and
  correcting it does not overturn the decision but does remove the reason it was comfortable**
  (2026-09-18, `night/2026-09-18` piece 4; **nothing changed in `BACKLOG.md` or `FAIRNESS.md`** — the
  correction is a proposal in the report). `BACKLOG.md:2421` and `FAIRNESS.md:156` say luger-hill's
  **FRONT** rows are favoured and tell a dissenting reader to check themselves against that sentence.
  ★ **Four sources say the rear is**: `ROW-BONUS-TIMING-1.md:117` (first row **58.211 s**, last
  **57.924 s** — and row 0 is the row that gets no bonus, so the rear finishes sooner =
  OVER-compensation), `ROW-ADVANTAGE-1.md:24` (*"THE ADVANTAGE RUNS BACKWARDS"*), `LUGER-BIAS-1.md:34`
  (front 13.0%, back 25.0%), `PINNED-GATE-1.md:230` (17.7 → 22.7% across rows). ★★ **The new part is
  what it does to the decision**: the verdict ACCEPTABLE is a judgement about SIZE and **no magnitude
  moves (0.49% of a 58 s race), so D25 stands** — but *"flat on nine, one harmless exception"* becomes
  **"all ten lean the same way"** (the same table's *"all ten differences are positive"*), it stops
  disagreeing with the other report D25 cites, and ★ **the selection-effect question D25 parked gets
  HARDER**: on luger-hill both UNCONDITIONED measures now agree with the conditioned tilt, and a
  selection effect does not do that. **Re-affirm on the magnitude, not on the sign.** The proposed fix
  is two appended dated lines, never an edit.
- [DOC-DIFF-1.md](DOC-DIFF-1.md) — **what the 17.9. documentation pass changed, and why none of it
  was on master** (2026-09-18, `night/2026-09-18` piece 3; built from the actual diff, not from the
  report that summarised it). ★★ **Both commits (`fc4d4143`, `e29b428d`) are contained in
  `origin/night/2026-09-17` and nowhere else**, so every named item was **still wrong on master
  tonight**; they were cherry-picked onto this branch rather than retyped. **The six statements with
  their evidence**: `FORCE-MAP.md:459` `OUTCOME 0.55–0.95` (**`corridorEnd` is 1.0**,
  `racePlanner.js:87`); `:465` `PULK [0.15,0.5)` (**upper bound is `choreoOutcomeStart` = 0.6**,
  `defaults.js:1070`); `racePlanner.js:1594` "SIM-ONLY" (**contradicted by its own sibling at
  `:389-390`**); `raceCore.js:372` and `:598` "default OFF" (**`pulkLeadRotationOn = racePlanEnabled`
  at `:376`**, `defaults.js:1017` says SHIPPED ON); `check-runin-frame.mjs:161` "until
  `feat/finish-framed` lands" (**not at origin — tag only**). ★ **A SEVENTH change was CODE and the
  summary did not say so**: `raceCore.js:700`'s diagnostic `vt` omitted `governorMult` while
  `raceStep.js:131` multiplies by it — **proven inert tonight, all four fingerprints matching the
  record with nothing written.** ★ Two completeness gaps closed (FORCE-MAP row **A14**; five
  DevScreen controls). ★ **Corrects the brief**: its line numbers are stale, and FORCE-MAP's "four
  stale windows" is **two** plus one missing row.
- [COMEBACKER-ROLE-TRUTH-1.md](COMEBACKER-ROLE-TRUTH-1.md) - **the contradiction resolves against the
  brief's premise, and against two of my own sentences** (2026-09-10, `night/2026-09-09`; REPORT ONLY,
  nothing changed, no races run). ★ **`heroCurveGenerator.js:412` IS ONE OF TWO ASSIGNMENT SITES.** It
  casts the assigned winner (final rank 1) and accounts for **67 of 179 cast comebackers, 37.4%**. The
  other **112 (62.6%)** come from **`:447`**, the B1-band pool, whose gate is `finalRanks <= BAND_EDGES[0]`
  = final rank **<= 5**, not **= 1**. Measured: final rank 1 x67, 2 x29, 3 x42, 4 x21, 5 x20, **>5 x0**.
  So a median drawn place of 27 is NOT in contradiction with the source - the reading that stopped at
  the first site was. `framingRule.js:112`'s `anchor: 'comebacker'` is a framing ANCHOR name in a
  different namespace, not a role. ★ **THE MEASUREMENT COUNTED THE RIGHT POPULATION**:
  `comeback-beats.mjs:242` filters `h.role === 'comebacker'` on `getCameraPlan().heroes` - byte-for-byte
  the predicate `comebackDetector.js:86` uses to build `_cast`, which `:157` offers. Not `getHeroRoles()`,
  not the whole B1 cast. ★★ **BUT TWO SENTENCES OF COMEBACK-SAME-RACER-1 DO NOT SURVIVE**: (a) **the
  MECHANISM given for the collision is WRONG** - neither site reads the drawn place, both gate on
  POST-CHAOS rank (`:411`, `:447` over `postChaos`), so "the plan casts comebackers from racers who START
  DEEP" was asserted, not established, and "structurally opposed" overstates it; the 1.1% stands as a
  measurement with its mechanism unexplained. (b) ★ **"reached the top 5 in 95 of 96" is
  NEAR-TAUTOLOGICAL** - every cast comebacker has an authored final rank <= 5 BY CONSTRUCTION (179 of
  179 measured), so that number restates the rule that selected him rather than showing what the hold
  arm did; **the no-hold control on the same cast racer was never run**. Unaffected: the 96/96 overlap,
  the 35 shots (81%), and all four arms. Also named: in the **4 of 100** races that cast no comebacker
  the detector falls back to `_b1`, a WIDER population, and those races are outside every figure.

- [COMEBACK-SAME-RACER-1.md](COMEBACK-SAME-RACER-1.md) - **the held racer and the plan's comebacker
  become the same racer** (2026-09-10, `night/2026-09-09`; measurement only, all arms REMOVED, all
  four fingerprints UNMOVED, nothing recommended). ★ **THE OVERLAP IS FIXED: 96 of 96**, against 0 of
  10 at drawn place 3. It is a MEASUREMENT and not an assumption because `racePlanner.js:684` runs the
  hero generator ONE FRAME AFTER THE CHOREO BOUNDARY on live post-chaos ranks - the cast is not known
  at the start line, and the arm steers before the boundary, so each race runs TWICE (discovery, then
  measured) and `heldStillCast` asks the question in the run that counts. ★ **THE COLLISION, AND IT IS
  STRUCTURAL**: of 179 cast comebackers, **2 (1.1%) are drawn inside the top 5**; the median drawn
  place is **27**, with 78% drawn 21st or worse. The plan casts comebackers from racers who START
  DEEP - that is what makes a comeback - so the owner's top-5 rule and the plan's casting select from
  nearly disjoint populations. **Neither is overruled.** ★ **AND THIS ACCOUNTS FOR THE 42-of-100
  NOBODY HAD EXPLAINED**: at 1.1% a drawn-place-3 arm should coincide almost never, so the 42 cannot
  have come from a top-5 selection. **STEP 2**: he reaches the top 5 in **95 of 96** (best rank median
  1); **35 comeback shots on him**, 81% of all comeback shots, clustered just after the 0.70 release
  (median progress 0.727). Also named: **4 of 100 races cast NO comebacker**, against COMEBACK-DEF-1's
  0 of 200. ★ **STEP 3 - HIS PRECEDENCE QUESTION, FOUR ARMS AT N=30 THEN N=100.** The director already
  had the mechanism (`transitionDecision.js:89-95`, before the hold gate) but an interrupt alone only
  re-opens the weighted draw, so C and D FORCE the state. **Firings 1.70/race (C) and 1.15/race (D) -
  one or two, not restless.** ★ **THE SHORTER HOLD CUTS THE PICTURE FAR MORE THAN EITHER PRECEDENCE**:
  switches/min today **11.3**, mild **11.7**, hard **11.9**, shorter hold ★ **14.6** - and B buys FEWER
  shots than C (73 vs 136). The precedence is the calmer lever and the hold length is the wild one,
  which is the opposite of how the two changes look. ★ **THE TRADE IS ARM C's ALONE: it cuts a
  LEAD_CHANGE short 30 times in 96 races; arm D never does (0)**, at a cost of 52 of C's 136 shots.

- [RACER-TYPES-SPLIT-1.md](RACER-TYPES-SPLIT-1.md) - **the registry the engine reads stops carrying
  the network** (2026-09-10, day chain, piece 4). HULL-FIX-1 named the over-report and stopped,
  because the fix was product code; this is the separation. `serverRacerTypes.js` takes every caller
  of `services/racerApi.js` and every use of `API_BASE_URL`; the registry keeps a three-function seam
  and **the sprite URL is built by the CALLER**, because building it in the registry would import
  `services/api.js` straight back. It is **NOT re-exported** - every importer names the half it needs.
  ★ **STOP CONDITION NOT TRIPPED: all four fingerprints measured and UNMOVED**, golden races pass,
  1,075 client tests pass. ★ **HULL 197 -> 196, AND ONLY ONE FILE LEFT, NOT THREE** - HULL-FIX-1's
  attribution was incomplete: `services/api.js` and `apiClient.js` have a SECOND path through
  `storage/surfaceClassLoader.js -> services/surfaceClassApi.js`, which `RaceScreen` imports. Same
  shape, different module, **named and left**. ★ **THE FIRST SABOTAGE WAS A FALSE GREEN**: pointing an
  importer at the wrong half left its test green because the test **mocked the very module the
  sabotage pointed at** - and chasing that down exposed a real consequence, the mock was still aimed
  at `index.js` while the component now imports the server half. The second sabotage, the same change
  against the client BUILD, is **RED**: `[MISSING_EXPORT] "loadServerRacerTypes" is not exported by
  "src/modules/racer-types/index.js"`. Also recorded: the first cut **overshot**, taking
  `_setLoadedRacerTypeForTesting` with it, and 13 tests caught it.

- [COMEBACK-CEILING-1.md](COMEBACK-CEILING-1.md) - **how often the camera even looks, and the
  ceiling that bounds everything else** (2026-09-10, day chain, piece 2; measurement only, the arm
  REMOVED and the removal proved by byte-identity). Numbers **re-established, not carried**: 429,563
  frames / 13,876 in window / 136 contests / 13 shots / 6.36% - identical to last night. ★ **THE
  DECISION GAP IS TWO DISTRIBUTIONS, NOT ONE, AND A MEAN WOULD HAVE LIED**: **95.4% of gaps are ONE
  FRAME** and only **1.6% are the ~8 s gate**, because a same-state repeat sets
  `_activeStateMinHoldMs = 0` (`CameraDirector.js:1825`) and the gate with it. So "re-decides every
  8 s" is true of 1.6% of its decisions - the camera looks CONSTANTLY while repeating itself and once
  every 8 s after it moves. ★ **`maxStateDuration` IS THE FLOOR IN 5 OF 6 STATES**: `PHOTO_FINISH`
  and `LEAD_CHANGE` each declare a 1,500 ms minimum and are held **8,000 ms - 5.3x what they asked
  for**; `OVERVIEW` is the only state whose own minimum binds, and only because its max is BELOW its
  min. ★ **THE CEILING IS LOWER THAN THE BRIEF EXPECTED**: 136 decision points -> at most 1.36
  shots/race (~10x today) - **and the harder bound, the held racer was in the plan's cast in 0 OF 10
  RACES**, so the ceiling on shots OF HIM is ZERO by construction (`comebackDetector.js:157` iterates
  the cast; `:131` keeps rank history for B1 only). **The hold arm and the camera are aimed at two
  different racers**, which reframes COMEBACK-CAMERA-1's "14 held / 16 someone else". ★ **THE
  ADDENDUM'S TIMING QUESTION IS ANSWERED AT SOURCE**: the director already has a mid-state interrupt
  (`transitionDecision.js:89-95`, evaluated BEFORE the hold gate), so a precedence needs no new
  mechanism - but `_transition` re-runs `_pickNextState`, so an arm must FORCE the state, not re-ask.
  **Arms B/C/D NOT BUILT** (chain time), and the report's section 3 changes what they should measure.

- [IMAGE-CONTEXT-NARROW-1.md](IMAGE-CONTEXT-NARROW-1.md) - **the two leftovers: the build's
  fourteen-thousand-file request, and an e2e premise that was stale on both halves** (2026-09-10, day
  chain, `night/2026-09-09`, piece 1). ★ **(a) FIXED.** `--build-context client=./client` made
  BuildKit scan **14,194 files to COPY 52** (`client/dist`); 13,421 were `node_modules`. A
  `client/.dockerignore` narrows it, **proved honoured** by an inline out-of-repo Dockerfile (probe
  present -> `"not found"`, absent -> builds). ★ **STOP CONDITION CHECKED AT BYTE LEVEL: 6,013 files
  in the image, every md5 identical** before and after - being allowed into a context is not being in
  the image. Guard build **7.0 s -> 3.8 s**. **The original `invalid file request` was NOT
  reproduced** and this is not claimed as a demonstrated repair - it removes the window and 14,142
  files of waste. ★ **(b) REPRODUCED AND NOT FIXED.** The brief's "7 of 10" then "10 of 10" appeared
  exactly - but **all 12 warnings share ONE timestamp in an 11.8-minute run**, and the error is
  `Failed to fetch`, **not** the 3 s timeout. **Two inherited premises are stale**: a missing geometry
  no longer races as a laps race (QUIET-FAILURES-1 wired `selectedGeometryReady` to the refusal at
  `SetupScreen.jsx:263/265/720/899/1786`), and the suite is `workers: 1`, not seven. **Has a spec ever
  failed because of it? YES** - four, 1-in-5, on 2026-08-16, before the guard. **Passed for the wrong
  reason? NO spec is exposed** - of 3 that skip the guard, all 3 write their own geometry. **NOT
  FIXED, deliberately**: a listening API refusing ten connections in one instant is not obviously a
  harness fault, and a harness "fix" would MASK a serving defect. What would settle it is named.

- [COMEBACK-CONTEST-1.md](COMEBACK-CONTEST-1.md) - **he does not lose the contest; he is almost
  never IN it** (2026-09-10, `night/2026-09-09`, piece 4; measurement only, **no weight changed, no
  product file touched, nothing minted, nothing recommended**). ★ **THE BRIEF'S PREMISE IS INVERTED
  BY THE MEASUREMENT.** Over 100 races, of **13,876** frames with a comeback candidate available
  inside the window, the weighted contest ran on **136 - 0.98%**; of those he was chosen **13 times,
  10%**. The draw and the second roll together account for **27 frames of 13,876 - 0.19%**. ★ **THE
  MECHANISM, WITH ITS ADDRESS**: `holdGate = Math.max(minHold, stateCap)` (`CameraDirector.js:960`)
  - a state is held for the LONGER of its minimum hold and its **maximum** duration, so with the
  shipped 5,000/8,000 the director re-decides **every 8 seconds**. The contest runs on 6.36% of all
  frames but only 0.98% of his frames: **six times rarer than chance**, and anti-correlated by
  construction. **73.2% of the frames earlier reports counted as "available" he could not have won
  under any weight.** Who beats him when it IS a contest, n=18: BATTLE_ZOOM 9, LEAD_CHANGE 5,
  OVERVIEW 4 - reported with that N in front of it. **On 74.8% of the frames the pool was built it
  was EMPTY.** ★ **THE WEIGHT AT ITS CEILING (0.6 -> 1.0) BUYS 13 -> 19 SHOTS AND IS SELF-LIMITING**
  - "contest asked with a candidate" FALLS 136 -> 34, because more shots mean more time inside
  COMEBACK_ZOOM's own hold gate. COMEBACK-WEIGHT-1's 13x-weight finding is **explained, not
  contradicted**. ★ **WHAT WAS NOT DONE**: the hold arm at release 0.70 is GONE from the tree
  (`grep` for `_holdArm` returns nothing; COMEBACK-DEF-1 says it was removed), so **27,543 / 30 were
  NOT re-established and no substitute is passed off as them** - the shipped arm gives 13,876 / 13.
  The anatomy does not depend on it. Instrument reused; three director methods wrapped ON THE
  INSTANCE, **proved inert by `--contest=0`: 10 of 10 races byte-identical**.

- [RENDER-OUTCOME-1.md](RENDER-OUTCOME-1.md) — **the second instrument, built and stopped at the
  fork** (2026-09-08, `night/2026-09-08`, piece 6; ★ **NOT MINTED — no minting permission was given**).
  `render-fingerprint.mjs:584` carried the same `isOutcomePhase: false` the camera instrument carried.
  The fix makes the browser's own call; the value was RE-MEASURED rather than carried and reproduced
  MINT-CAMERA-1's probe exactly. ★ **SIX TRACKS MOVE, NOT THE CAMERA'S FOUR** — dirt-oval, garden-path,
  ice-track, luger-hill, searound, seatrack, against the camera's city-circuit, dirt-oval, ice-track,
  space-sprint, overlapping in only two. **The two instruments do not run the same window**: the camera
  stops at all-home plus the ending schedule, the render runs a fixed 5,600 frames and never stops
  physics, so their track lists cannot be compared. ★ **THE PICTURE ACCOUNTS FOR THE HASH WITH NOTHING
  LEFT OVER**: the six moved tracks are exactly the six with differing camera frames (480-1,343 of
  5,600) and the four unmoved have precisely zero; on five of the six the change is a `COMEBACK_ZOOM`
  the old arm never took, 8-22 s a race, while ice-track gains no new state and is a redistribution.
  `verify` is RED on `render-fingerprint` on this branch, deliberately.

- [HULL-REACH-1.md](HULL-REACH-1.md) — **the hull is narrower than "can change a race", in both
  directions** (2026-09-08, `night/2026-09-08`, piece 5; REPORT ONLY — `engine-reach` not changed, hull
  not widened, nothing minted). ★ **OUTSIDE AND STILL REACHING: 2 of 2 sampled moved both golden races**
  — `raceParams.js` (`W_REF_MAX`) and `raceActionStage.js`. ★ **THE MECHANISM IS THE DIRECTION OF THE
  GRAPH, not a dynamic import**: `engine-reach.mjs:45` walks the closure of what `raceCore.js` IMPORTS,
  so modules that PRODUCE raceCore's INPUTS — imported by its callers and passed in as arguments — are
  invisible by construction. ★ **INSIDE AND UNABLE: 3 of the hull's 79 files are never loaded at all**
  (`services/api.js`, `racerApi.js`, `apiClient.js`), pulled in by `racer-types/index.js:75-82`, which
  needs the registry for the engine and carries the HTTP editing layer in the same module; two more
  exports are loaded but inert. ★ **A FAILED SABOTAGE IS NOT A FINDING** — every "did not move" is
  backed by a module-level `throw` reachability probe, after my first round produced two false greens
  from mutations that were inert by construction. Three further under-reports (`baseSpeedConfig.js`,
  `rowLayoutConfig.js`, `racerNames.js`) are ARGUED and explicitly NOT proven — no headless probe in the
  repository imports them.

- [COMEBACK-CAMERA-1.md](COMEBACK-CAMERA-1.md) — **does the camera show him, at the point piece 3
  chose** (2026-09-08, `night/2026-09-08`, piece 4; measurement only, the comeback key ON only inside
  the measurement, its shipped default untouched). Release 0.70 and 0.50 x `comebackUseBeats` OFF/ON,
  100 races per arm. ★ **THE KEY MAKES IT WORSE**: shots 30 -> 7 at 0.70 and 30 -> 5 at 0.50.
  COMEBACK-CONNECT-1's 11 -> 0 reproduces in DIRECTION but not magnitude — the brief's premise that the
  held shape would move the climb into the window is half right. ★ **THE REASON IS THAT THE TWO GATES
  BARELY OVERLAP**: the beats gate opens at the resolve beat (median 0.7800) while
  `comebackMaxCurrentRankPct` withdraws eligibility when he reaches rank <= 8 (median 0.7522 at release
  0.70). The window is EMPTY in 30 of 42 races at 0.70 and 39 of 42 at 0.50. ★ **THE GATE DOES NOT CUT
  THE SHOT SHORT** — contradicting the worry: no shot started after the crossing and most ran past it,
  because eligibility governs STARTING a shot, not sustaining one. ★ **THE BIGGER LOSS IS THE
  DIRECTOR'S CONTEST**: 27,543 candidate frames inside the window produced 30 shots. The held racer is
  shown in 14 of 100 races with the key off and 3-4 of 100 with it on, and **16 of 30 shots are on the
  WRONG racer**. The gate was NOT changed.

- [COMEBACK-RELEASE-1.md](COMEBACK-RELEASE-1.md) — **which release point, on all ten tracks**
  (2026-09-08, `night/2026-09-08`, piece 3; measurement only, nothing minted, nothing built that could
  ship). Five release points 0.50-0.70 x ten tracks x 30 races = **1,500 races**, the held racer drawn
  for place 3 and held at rank 18. ★ **THE CHOICE IS 0.70**, by the owner's stated rule (when similar,
  take the latest) — and it did not need the tie-break: 0.70 is also the highest top-5 rate (90.3%),
  the best mean place (3.00) and the deepest median rank at release (16). **No point is distinguishable
  from it** (all |z| < 1.96 at n=300 per point). ★ **STAGE 2 WAS NOT RUN, as a decision**: 0.70 is
  simultaneously the latest point and the best rate, so no larger N could change the answer. **One race
  in 1,500 released inside the top 5** — the hold holds. ★ **BLOCKED IS EXACTLY 0 ON THE FIVE OPEN
  TRACKS and 19-31% on the five closed ones**, and the zero was PROVEN real rather than assumed: the
  metric fires 677/3,840 frames for the field on river-run, while the held racer's `brakeMatchFactor`
  stays exactly 1.0000 for all ~1,040 climb frames there — on an open track he goes around instead of
  queueing (`raceBehavior.js:880-905`, inside `if (!takeFreeLane)`). ★ **A CORRECTION**: the racer drawn
  for a top-5 place IS a B1 hero, so COMEBACK-QUICK-2's "(not a hero)" cannot hold; excluding heroes
  gave n=0 in every cell. No arithmetic appears anywhere, as instructed.

- [GUARD-CONTEXT-RACE-1.md](GUARD-CONTEXT-RACE-1.md) — **two guards share `client/dist`, and nothing
  knew it** (2026-09-08, `night/2026-09-07`, piece 1 of the night chain; tooling only, nothing minted here).
  `check-image-starts` builds the image from a named `client` build context (`server/Dockerfile:68`) while
  `check-client-build` runs vite, whose first act is `emptyDir(client/dist)` — and `verify` ran up to 14
  guards at once with nothing between them. ★ **The root is a declaration that did not describe what the
  guard reads**: `copySources()` skips every `COPY --from=` line, so the one path read outside the repo
  context was the one path never declared. ★ **The window is ~0.3 s** — BuildKit ingests the context at
  BUILD START, not at the COPY step — which is why it read as flake and why one green run produced a wrong
  diagnosis in [MINT-CAMERA-1](../evolution/MINT-CAMERA-1.md). Fixed in three parts: the declaration
  (`client/` minus `e2e/`), `check-client-build` made `exclusive` (2 s, and it puts the producer before the
  consumer), and the consumer pulling in its producer. All three `--premerge` runs green from `dist`
  present/absent/fresh. ★ **THE SABOTAGE DID NOT REPRODUCE — 4 of 4 passed with the fix reverted**, so the
  mechanism is proven but the exclusivity is NOT demonstrated to be what repaired the original 3-in-5 rate,
  which stays unexplained. ★ **A SECOND DEFECT IS NAMED AND NOT FIXED**: `invalid file request
  dist/assets/racers/*` — BuildKit rejecting a just-written file under parallel load, an adjacency this
  fix created.

- [AUDIT-ADVISORIES-1.md](AUDIT-ADVISORIES-1.md) — **the main line goes green again** (2026-09-08,
  `fix/audit-advisories-1` off master `c5e0cb8b`, **MERGED as `b42ce114`** — the owner asked for it;
  nothing minted). ★ **RE-ESTABLISHED AT SOURCE**: `multer` is a DIRECT PRODUCTION dependency of the
  server with four advisories; `js-yaml` is HIGH but **dev-only**, proven by the chain
  `eslint@9.39.4 -> @eslint/eslintrc@3.3.5 -> js-yaml@4.3.1` with eslint a devDependency. ★ **BOTH BUMPS
  ARE THE SMALLEST THAT CLEAR THE ADVISORY** — multer `^2.2.0 -> ^2.3.0` (MINOR inside major 2; the 2.x
  line ends there and the only later release is a pre-release major) and js-yaml `4.3.1 -> 4.3.2` (PATCH,
  via a client `overrides` entry). Neither is a major, so the brief's stop condition did not fire, and no
  ALLOWLIST entry was added. ★ **THE PRODUCT WAS PROVEN, NOT JUST THE AUDIT**: the upload paths multer
  serves were run specifically — 32 real multipart uploads across tracks/racers/brands, 274 tests — plus
  `verify --premerge` 24/0, both suites, golden races, and **all four fingerprints matching their
  records, run BY HAND because routing skipped all five as "nothing changed"**.

- [COMEBACK-SHAPE-1.md](COMEBACK-SHAPE-1.md) — **what the plan writes and what the camera shows,
  side by side** (2026-09-07, `night/2026-09-06`, unmerged; MEASUREMENT ONLY, comeback key OFF
  throughout, nothing minted). ★ **CARRIES A CORRECTION TO [OUTCOME-WINDOW-1](OUTCOME-WINDOW-1.md):**
  its §1 conclusion that the outcome flag is *inert* is **WITHDRAWN** — `comeback-beats.mjs:170-184`
  already wraps `cd.update` and supplies the browser's value on its default arm, so that piece's
  driver-level change was overridden and could not have differed. The comparison the flag exists for
  (`--outcome=driver`, N=30) gives **7 shots against 1**, COMEBACK_ZOOM 2.60% → 0.37%: **the window is
  decisive.** The rest of that report stands, and COMEBACK-BEATS-1 / -WEIGHT-1 / -CONNECT-1 were all
  measured on the browser's window, which is the right one. ★ **And the camera is not first allowed
  to look at 0.75** — that is the internal fallback; the plan's OUTCOME opens at **0.600** in 40 of 40
  races. ★ **THE SHAPES, N=40 / 74 planned comebackers / 11 shots:** a planned climb runs **0.150 →
  0.780** (median length 0.630 of the race, from rank 8 to rank 2, 5 places); a shot runs a median
  **0.646 → 0.756** (0.107 long) and starts a median **0.134 BEFORE** the plan's landing — the camera
  shows about a sixth of the arc, and the part before it lands. **0 of 74 climbs finish before 0.75.**
  ★ **Shown and never-shown are the same shape** — identical start, finish, length and landing rank;
  medians differ only in places gained, 7 against 5 — **but the deepest climbs were never shown**
  (19, 19, 17, 16, 16, 15 places), and 10 of the 63 unshown gained ten or more. Camera never picked an
  unplanned racer: **0 of 11**. Columns A, B, C and the never-shown rows are tables. **No
  recommendation, no proposal.**

- [OUTCOME-WINDOW-1.md](OUTCOME-WINDOW-1.md) — **the harness camera is not the browser camera**
  (2026-09-07, `night/2026-09-06`, unmerged; MEASUREMENT ONLY, nothing built, **nothing minted**).
  ★ **Two corrections to the premise, both at source.** The window is not CLOSED — the consumer is an
  OR (`CameraDirector.js:1717`), so a hard-coded `false` falls back to `leaderProgress > 0.75` and the
  window opens by a DIFFERENT RULE. And `camera-fingerprint.mjs:270` hard-codes its own `false` in its
  own loop; it does not use `raceDriver` at all. ★ **What the different rule hides, N=40 / 172,013
  frames: the browser calls OUTCOME on 77,488 frames, the fallback on 53,184, and 24,344 frames
  (14.2%, in 40 of 40 races) are opened only by the browser — with a live comeback candidate on 18,932
  of them.** ★ **Yet NO camera state occurs that did not, on ZERO frames**: given the browser's value
  the whole corpus re-runs BYTE-IDENTICAL, shots 11 → 11 — and the arm was proven live first (2,272
  true frames on one track) because a zero from a disconnected lever is worthless. ★ **THE CAMERA
  FINGERPRINT DOES MOVE: `152cf295c4c9ff54` → `75aef5cd474c54e5`, on 4 of 10 tracks** (city-circuit,
  dirt-oval, ice-track, space-sprint), frame counts identical everywhere. **The value is reported and
  NOT minted.** ★ **76 files import that driver** and are named, not repaired — including the SHIP
  GATE (`viewer-invariants.mjs`), the `check-runin-frame` guard, and the two measurements stamped into
  CAMERA_DIRECTOR.md and ENDING-PHASES.md. What blocks adopting the browser's value is not technical:
  it re-bases the camera's whole measurement history and needs a mint. **Nothing is proposed.**

- [IDENTIFIER-DIFF-1.md](IDENTIFIER-DIFF-1.md) — **the identifier carries only what differs**
  (2026-09-07, `night/2026-09-06`, unmerged). `effectiveRacerTypes` was written in FULL — all twenty
  types, every race — while the config block beside it was already a diff, so the mechanism was in
  the file and applied to one of the two halves. It now uses the same `diffFromDefaults`/`applyDiff`
  pair against `CONFIG_SNAPSHOT`, the registry's own frozen copy of its code defaults, so **no engine
  change and no new snapshot were needed.** ★ **Re-measured on this build: 2,547 → 230 at 4 racers,
  2,775 → 458 at 20, 3,068 → 751 at 40 — a CONSTANT 2,317 characters saved** (91% / 83.5% / 75.5%),
  which reproduces Option A's predicted 739 independently. ★ **Old identifiers still work**: `ed`
  present means a diff, `e` means the old full form, and the discriminator is which key exists —
  **no version bump and no migration**, because a bump would refuse every string already copied out.
  ★ **THE COST, STATED AND NOT SOLVED: a diff means whatever the DECODING build's defaults say it
  means.** If a shipped racer-type value moves, an old identifier silently describes a different
  race — demonstrated by a test that decodes one string against a moved base. ★ **The existing
  reproduction test was green for the wrong reason** — it passed no base, so the diff came out as the
  full object and the new path was never exercised; fixed before the sabotage, which then went **2 of
  13 red** only once the catcher pinned an omitted value to a LITERAL, because a same-build round trip
  is blind to a moved default by construction. Nothing minted; golden races pass.

- [COMEBACK-CONNECT-1.md](COMEBACK-CONNECT-1.md) — **the plan's beats reach the camera, and what
  that costs** (2026-09-07, `night/2026-09-06`, unmerged; the key ships OFF). The plan already writes
  per comebacker where the climb lands and `setPlan` was dropping it; the beats now decide WHEN a
  named comebacker may be offered, behind `comebackUseBeats` whose default is today's behaviour
  exactly. Contest, weights, roles and everything that draws are untouched. ★ **THE TWO COLUMNS over
  40 races / 74 written comebackers: shots 11 → 0, races with a comebacker and no shot 29 → 40 of
  40, COMEBACK_ZOOM frame share 3.07% → 0.00% with two thirds of it going to LEADER_ZOOM
  (+2.08).** The arms are proven to have run IDENTICAL races — every camera-independent field equal,
  0 differences in 40. ★ **WHY IT IS ZERO IS THE FINDING:** candidate frames inside the offer window
  fall **7,510 (35 of 40 races) → 45 (2 of 40)** — the authored landing and the camera's admissible
  window barely overlap, because by the time the climb has landed the racer is near the front and the
  detector's own `maxCurrentRankPct` stops calling it a comeback. ★ **The other end is measured too:**
  gating on the PEAK beat instead changes NOTHING (two byte-identical columns), because every
  authored peak (0.18–0.676) is behind the camera before the outcome phase opens. ★ **Two defects in
  the instrument, both caught by disbelieving a zero** — the key was never carried into the timing
  config, and the harness's own gate read omitted the new argument, so two rows were describing a
  detector the run was not using. Sabotage red 2 of 9; the detector had **no test at all** before
  this. Four fingerprints unmoved, golden races pass, nothing minted, **and no value is recommended.**

- [COMEBACK-WEIGHT-1.md](COMEBACK-WEIGHT-1.md) — **what it would cost to show the comebacks**
  (2026-09-06, NIGHT-2026-09-05 piece 1). One lever, `comebackWeight`, over the same 40 races at
  0.6 / 1 / 2 / 4 / 8, nothing else changed and no shipped default written. Shots rise **11 → 13 →
  13 → 18 → 19 of 74**, races with no comeback fall 29 → 21 of 40, and the cost is **+2.24 points of
  frame share for the comeback against −2.16 across the others, two thirds of it paid by
  BATTLE_ZOOM** — which is what COMEBACK-BEATS-1 predicted from the other side. ★ **The shots stay
  EARLY at every setting — 11/11, 13/13, 18/18, 19/19, never once late** — so the lever buys MORE
  comebacks and does not move them to the written moment. ★ **1 and 2 are byte-identical** (
  `_acceptsOffer` saturates at 1), and ★ **the curve flattens: a thirteen-fold rise takes 11 of 74 to
  19 of 74**, leaving 21 of 40 races with no comeback even at 8. Two stages, and stage 1 held an
  artefact the larger corpus corrected — 4 and 8 looked identical at N=30 and are not at N=40. No
  weight is proposed.
- [IDENTIFIER-LENGTH-1.md](IDENTIFIER-LENGTH-1.md) — **what is in the 4,008 characters, and what
  each way of shortening it costs** (2026-09-06, NIGHT-2026-09-05 piece 2). Nothing built, nothing
  recommended. Re-measured with the REAL `buildWorldConfig`: **3,487 / 3,715 / 4,008** at 4 / 20 / 40
  racers. ★ **ONE FIELD IS FOUR-FIFTHS OF IT** — `effectiveRacerTypes` is 2,454 chars, carried in
  full for every racer type whether the race uses it or not, while the config diff the identifier
  exists to carry is **2 characters** on a default machine. ★ **And PLAYABLE-FOUR-1's 743 is
  explained rather than retracted: it was unknowingly a measurement of option A**, which measures
  739 today. Options costed at 4/20/40: **A** (that field as a diff) 218/446/739 and costs nothing;
  **C** (lossless compression) 1,356/1,422/1,494, needs a compressor; **D** (server-stored key) a
  handful of characters but makes repeating a race need the server the offline banner exists for.
  ★ **The opposite direction is priced too: carrying a track's SHAPE adds ~26,400 characters per
  track** — six to eight times the whole identifier.
- [PLAYER-WORDS-1.md](PLAYER-WORDS-1.md) — **the player was told to run `docker compose up`**
  (2026-09-06, NIGHT-2026-09-05 piece 5). Wording only. Five search forms, uncapped, whole tree;
  ★ **form 1 alone would have missed it on a capped read** — the first ten hits for `compose` are
  the word *composes* in CameraDirector's comments. **Five sites found, ONE reaches the player:**
  `apiClient.js:36` is the message of the Error every service call throws, and
  `PlayerGroupPicker.jsx:145` renders it verbatim on the setup screen. It now points at the status
  banner instead of naming a terminal command; the phrase "Server not reachable" is KEPT, because
  four test files match on it and the diagnosis was never the problem. The developer instruction
  moved to the console. The two Dev Screen strings and the `console.warn` in `bgImageCache.js` were
  LEFT — developers read those.
- [SERVER-LINT-1.md](SERVER-LINT-1.md) — **the server was linted by nobody, and now it is red**
  (2026-09-06, NIGHT-2026-09-05 piece 4). `server/package.json` declared four scripts and neither a
  lint nor a format check; CI's Server job runs neither. Both are now built and wired into `verify`
  in the same shape as the client's. ★ **Nothing was installed:** eslint and prettier live only in
  `client/node_modules`, and a bare specifier resolves relative to the file that IMPORTS it, so
  `server/eslint.config.js` imports the CLIENT'S config array and overrides only the environment.
  ★ **The server does NOT pass — 9 lint errors across 7 files and 35 unformatted files — and not one
  line was fixed**, per the order: `verify` is now red for a pre-existing reason and a server-wide
  cleanup is its own decision. Sabotage named a new fault in both guards; `no-undef` firing proves
  the Node override is live. `ci.yml` untouched.
- [GATE-COST-TRUTH-1.md](GATE-COST-TRUTH-1.md) — **the ceremony said the setup dominates; the setup
  is 2%** (2026-09-06, NIGHT-2026-09-05 piece 3). `SHIP-CEREMONY.md` claimed a build, two servers
  and a browser cost **~200 s before any race runs**. Measured with timestamps on a deliberate gate
  run: the build ends at 3.2 s, the stack is up at **5.2 s**, the last race is home at 262.6 s —
  **2% setup, 98% racing**, wrong by a factor of forty and in the direction that mattered. ★ What
  makes extra races cheap is **concurrency** (`viewer-invariants.mjs:814` runs six at a time), not
  setup — which also explains the old table's 1-race 267 s against 2-race 340 s. ★ **Four tracks
  would stay bounded by the slowest race rather than doubling — that bound is measured, the
  four-track figure is NOT**, and no four-track run was made. `GATE_TRACKS` untouched.
- [COMEBACK-BEATS-1.md](COMEBACK-BEATS-1.md) — **the plan writes the comeback, and the camera is
  somewhere else** (2026-09-05, PLAYABLE-FOUR-1 piece A). Ten tracks x seeds 1-4, N=40, race plan ON,
  shipped defaults, nothing changed. The plan named **74 comebackers** and wrote **215 beats**; the
  camera showed **11 comebacks**. ★ **The subject is never wrong — 0 of 11 were on a racer the plan
  had not named** (`_cast` replaces the candidate pool, so it cannot be) — **and the moment is
  always early: 11 of 11**, by a median 0.134 of the race against the `resolve` beat, landing in the
  gap between the plan's peak and its landing. **63 of 74 written comebackers were never shown; 29
  of 40 races contained no comeback shot at all.** ★ The beats do NOT die at the detector (a
  candidate existed in 40 of 40 races) nor for want of an offer window (35 of 40) — they lose the
  DIRECTOR'S weighted contest: during the 7,510 frames a named comeback was live and offerable, the
  camera was on BATTLE_ZOOM 34%, LEADER_ZOOM 21%, LEAD_CHANGE 13%. ★ **AND A METHOD FINDING THAT
  DECIDES THE NUMBERS: `raceDriver.mjs` hands the director `isOutcomePhase: false` as a hard-coded
  literal** where the browser hands it the plan's own OUTCOME phase — measured both ways, that is 11
  shots against 1. Of the 9 files naming the flag, `camera-replay.mjs` alone does it the browser's
  way; **the camera fingerprint is taken with this window closed.** Nothing was changed and nothing
  was minted.
- [CLOSING-CUT-1.md](CLOSING-CUT-1.md) — **what the closing phase interrupts** (2026-09-04, PIECE B).
  The feasibility gate passed: the closing phase's start IS observable from an existing instrument —
  the first frame with the director's `_runInComposingNow`, dumped as `comp`. Ten tracks, seed 9, the
  real browser on the production build. ★ **FOUR different phases are caught at the cut** —
  `LEADER_ZOOM` 4, `OVERVIEW` 3, `LEAD_CHANGE` 2, `BATTLE_ZOOM` 1; there is no "it mostly interrupts
  X". A median **2,492 ms / 59%** of the phase is still ahead, with only 35% of its zoom travel done —
  and the zoom is caught EARLIER than the pan in ALL TEN, so the cut removes the glide. ★ **It was
  never "doing nothing anyway": 0 of 10**, so the cheap version of this change is not available.
  ★ **AND ONE CASE COLLIDES WITH THE ACCEPTANCE:** on city-circuit — a gate track — the interrupted
  phase is a `BATTLE_ZOOM` with **98% still to come**, and behaviour (ii) of ACCEPTED-FINISH-1
  protects exactly that shot. **NEEDS HIS WORD.** One seed only; §6 says what that cannot support.

- [ACTION-LEVERS-1.md](ACTION-LEVERS-1.md) — **what each action lever actually does** (2026-09-04,
  PIECE A, the point of that night's chain). Candidate list re-established at source, not taken from
  ACTION-KEYS-1. ★ **The action dial is NOT unbuilt:** `RACE_ACTION_STAGES` ships a three-position
  host selector accepted 2026-08-24, mapping onto exactly two keys — so the question is whether they
  are the right two. ★ **They move the FRONT FIGHT and nothing else:** `pulkLeaderBrake` and
  `pulkChallengerBoost` move lead changes, passes and the leader's longest hold by 10–38%, 10/10
  tracks, p = 0.002 — and **neither moves how close the field runs or the gap at the line**.
  `pulkLeaderBrake` is about twice the other. ★ **EVERY CAP IN THE PULK MECHANISM IS SLACK:** three
  arms — the realism envelope, the boost headroom and the attacker slots, all raised — give a
  **bit-identical race on all ten tracks**. The game never reaches its own ceilings, so those keys
  can only be turned DOWN; a dial built on them would have a dead half. ★ **And the key the tree
  calls "the future Action-slider backing", `choreoIntensity`, MOVES NOTHING** in either direction.
  Two smaller real levers found (`pulkBoostHeadroom` downward, −15% passes; `pulkLeadRotationAttackerSlots`
  downward, −8%), and two that run BACKWARDS from their names — `chaosSteerGain` (less steer, MORE
  lead changes) and `b2AttackHeroes` (more attackers, FEWER passes and a tighter field, on a window
  different from the one it was shipped on). ★ **`contestWindowStart` excluded with reason: it is a
  RULER, not a lever.** **COMPLETE — 290 cells, 0 failures, 14 levers × 10 tracks × N=30.** §8 records
  what an earlier partial revision of the report got wrong. No default moved, nothing designed.

- [RACESCREEN-MOUNT-1.md](RACESCREEN-MOUNT-1.md) — **a test that mounts `RaceScreen`** (2026-09-04,
  PIECE C). It mounts: three tests render the real component past its `Loading…` placeholder, and the
  run log shows the real `CameraDirector` initialising, so the race is built rather than the chrome
  merely drawn. ★ **It supersedes owner decision D2, which is not withdrawn** — D2 closed the
  question of whether to act; the chain re-opened it because the action dial is about to be built on
  this screen. **No production code changed**; RACESCREEN-SEAM-1's one-line seam was not needed.
  ★ **The Router is the finding:** grepping `index.jsx` for `react-router` says it needs none, and
  that is wrong — `useFadeNavigate()` falls back to `useNavigate()`. Found by running, not reading.
  Sabotage 3/3. ★ **AND THE SABOTAGE THE CHAIN NAMED IS STILL GREEN** — blanking every track
  background still passes 31 files and 405 tests, and cannot be caught here; the backlog item is
  corrected to say so rather than struck.

- [SIM-FAIRNESS-PIN-1.md](SIM-FAIRNESS-PIN-1.md) — **characterisation tests for `sim-fairness.mjs`**
  (2026-09-04, PIECE F). Shape re-established with acorn: 6,195 lines, 340 functions, the longest
  `runSingleRace` at **2,766** — matching the backlog. ★ **Two facts it does not carry decide what is
  testable:** `runSingleRace` is EXPORTED, and the whole sweep sits behind `if (isMain)`, so the file
  can be driven without touching it. 12 tests pin the module's shape, the analysis helpers, and
  `runSingleRace` end to end on real tracks in BOTH regimes, with one golden digest so a change that
  moves only open tracks cannot pass by averaging. ★ **Both return shapes were established by RUNNING
  the code and both first drafts were wrong.** Sabotage: a physics constant CAUGHT by the golden; a
  tie-break NOT caught — and correctly so, because `finalRank` is a strict ordering and the branch is
  unreachable, measured over 15 races. The `isMain` block stays unpinned and is named. World
  fingerprint unmoved.

- [SILENT-ZERO-TRACKS-1.md](SILENT-ZERO-TRACKS-1.md) — **a sweep that measures nothing must not exit
  clean** (2026-09-04, PIECE E of that night's chain). `--tracks=all` matched no geometry, and the
  harness did not merely report zero — **it printed `Every frame of every race swept satisfied all
  five invariants. PASS` and exited 0**, in 43 s, measured by removing the new guard and re-running
  the incident. ★ **The fix already existed in this repository and never travelled:**
  `company-spread-sweep.mjs:160` carries the same guard, written after its own silent zero. Two
  checks added to `viewer-invariants.mjs`, both before the client build. One guard limb was found
  UNREACHABLE by measurement and removed rather than left looking protective. 28 other `--tracks`
  entry points are named and deliberately not guarded, and `sim-fairness.mjs` holds a third variant —
  a silent DEFAULT, not a zero. **Not wired into CI, verify or a hook.**

- [HARNESS-CEILING-LAPS-1.md](HARNESS-CEILING-LAPS-1.md) — **the fixed ceiling and the hardcoded lap
  count** (2026-09-04, PIECE H). ★ **The track records already say how many laps they run** —
  `defaultLaps`, 2 on all five closed tracks — so the driver was ignoring the data, not filling a gap
  in it. Measured over ten tracks at their own defaults: **0 of 10 exceed the 200 s ceiling**, the
  longest being dirt-oval at 93.1 s. The driver now reads the record and THROWS rather than
  substituting, and a truncated race throws instead of being returned as though it were a race.
  **The ceiling is NOT raised** — choosing a new limit is a decision; making the existing one audible
  is not. Sabotage 4/4 with two controls. All four fingerprints unmoved.

- [RENDER-CAMERA-GAP-1.md](RENDER-CAMERA-GAP-1.md) — **the render fingerprint's blind spot, the guard
  half only** (2026-09-04, PIECE G). The instrument builds the frame camera as a three-member literal
  against a six-member contract. ★ **The correction: it costs TWO fields, not three** —
  `anchorRacerIndex` and `runInArrived`, both label behaviours; `camera.state` is no longer read by
  live code and survives only inside the comment recording its removal. **The repair is NOT done — it
  moves the render hash and is therefore a mint and the owner's to order.** A test pins exactly which
  members are missing today, so the gap can no longer widen or change silently. Sabotage 3/3.

- [IMAGE-DATE-FNS-1.md](IMAGE-DATE-FNS-1.md) — **why `date-fns` is in the image** (2026-09-04,
  PIECE J). Pulled by `better-sqlite3-session-store`; it appears in no `package.json` in the tree.
  **27.1 MB measured INSIDE the image — 42% of its dependency tree** — and ★ **the package that
  declares it never imports it**: its only mentions there are its own `package.json` and its TEST
  file, and nothing else in the image imports it either. **Not removed, and that is a judgement
  rather than a rule:** the three clean routes are the ones the piece forbids, and an `rm -rf` would
  leave the image disagreeing with its own manifest — the anonymous-volume defect one layer over.
  NEEDS HIS WORD.

- [BACKLOG-CORRECTIONS-2026-09-04.md](BACKLOG-CORRECTIONS-2026-09-04.md) — **three document
  corrections, each established at source first** (2026-09-04, PIECE K). Player Group Selection was
  unbuilt on 2026-09-02 and **shipped on 2026-09-03**; verified at source and moved to PART TWO, with
  the one requirement that did NOT ship named rather than covered by the tick mark — it asked for a
  FILTER, and what shipped is ADDITIVE selection. Gate item 2 still measures accepted behaviour under
  a different name, now stated plainly in the `GATE_TRACKS` comment — **and it is now two of the three
  excluded tracks, not one**; no exclusion was changed. The `--tracks=all` silent zero is recorded as
  the class's next occurrence.

- [NIGHT-2026-08-25.md](NIGHT-2026-08-25.md) — **the morning sheet for the night of 2026-08-25**
  (the gate that stopped gating, and seven pieces behind it). **Not a findings report: it is the
  running state of that night's chain** — done, running, left, and the three forks that need his word
  with the one question each. Updated after every piece, its own commit on master, so it always says
  what master actually holds.

- [NIGHT-2026-08-23.md](NIGHT-2026-08-23.md) — **the morning sheet for the night of 2026-08-23**
  (the ladder's validation, and everything that needed no word from him). **Not a findings report: it
  is the running state of that night's chain** — what is done, what is running, what is left, and the
  questions that need his word with the one question each. Updated after every piece, its own commit
  on master, so it is the deliverable even if the night is stopped after one piece. The pieces'
  findings live in their own reports in [../evolution/INDEX.md](../evolution/INDEX.md).

- [ACTION-KEYS-1.md](ACTION-KEYS-1.md) — **which candidate keys actually make action** (2026-08-23,
  PIECE 3 of that night's chain, plus the owner's addendum). Answers **D10**: the dial's mapping is
  decided by measurement, and this is the table a design block starts from. **Read-only — no default
  moved, no key wired, no mapping proposed.** 39 arms × 2 contrasting tracks × 30 paired races.
  **The candidates split by WHICH WINDOW of the race they act in**, and that split is the finding:
  `pulkLeaderBrake` dominates the front fight (−62% lead changes on the weaker track at 0, +30% at
  0.15) with `pulkChallengerBoost` doing visibly the same job; the attacker, tempo, choreography and
  gap-reroll keys barely touch the front and move the ENDING instead. **The owner's two added
  candidates were made measurable and are WEAK** — steering more racers, or steering them harder,
  moves action far less than braking the racer currently leading. Two keys are genuinely inert:
  `pulkEnvelopeMaxEffect=0.20` produces byte-identical races (the ±12% clamp is never reached, so
  there is no headroom above the shipped value), and `pulkFrontPool=16` is byte-identical on the
  closed track.
  **TWO WAYS IT NEARLY LIED, both recorded because both produce a CONFIDENT FALSE ZERO:** the
  project's own action measure observes `progress < corridorStart` while gap-reroll fires at
  `>= corrStartFrac` — the SAME constant, so six arms read exactly 0.0% while plainly changing the
  race; and three arms were spelled `--b2AttackHeroes` when the harness parses `--b2-attack-heroes`,
  so they ran the shipped game and reported "no effect". **Nine false zeros in the first version**,
  now guarded by a flag-name check against the harness source and a per-arm race signature.

- [SEED-REAL-RACE-1.md](SEED-REAL-RACE-1.md) — **a real race gets a real seed** (2026-08-23, PIECE 2
  of that night's chain; branch `feat/race-seed`, **NOT MERGED — it waits for his eye**). The normal
  "Start Race" path wrote `racePlanSeed: 0`, so no race the owner watched was reproducible, including
  the ones he judged. It now draws through the SAME module Quick Test uses, shows the seed on the
  **Result screen** he already reads, and keeps it in `localStorage` — both the typed field and the
  seed the last race actually RAN with, because a drawn seed is never written back into the field and
  would otherwise have no record. A stored race with no seed keeps the legacy unseeded 0 and is
  **never back-filled**. **The sabotage run was taken twice and the first was invalid:** reverting
  each sabotage with `git checkout` against an UNCOMMITTED implementation discarded the feature
  itself, so three of the four "red" runs proved nothing. Recorded, because it looks exactly like a
  successful proof.

- [DECISIONS-2026-08-23.md](DECISIONS-2026-08-23.md) — **sixteen owner decisions of 2026-08-23,
  written where they will be found** (PIECE 1 of that night's chain). Recorded as **D10–D24** in
  `docs/BACKLOG.md`; every one of the thirteen rows in PART ONE's "NEEDS HIS WORD" index is now
  answered, so the index was rewritten to carry what is still his (two rows) beside every old row and
  the decision that took it. **Two new standing rules** — R16 (two numbers side by side share one
  identity) and R17 (a re-minting block names what must not move) — plus **R5a, every acceptance is a
  sample**, which retires the "three of ten tracks" framing as a documentation count rather than a
  record of what he watched. **Three corrections nobody asked for:** the host Race Settings panel
  carries three controls and not one, `server/` is NOT audited by nothing (SERVER-AUDIT-1 closed
  that), and the docs map claimed VERIFY-RULES stopped at R11. **And one claim in the engine had gone
  untrue:** the authored `cameraPlan` is not "currently UNCONSUMED" — the roles are consumed and the
  BEATS are discarded by `comebackDetector.setPlan`, so the camera re-infers from rank history what
  the plan already states and the `resolve` beat never reaches it. That is the open point the owner's
  comeback definition leaves, and nothing was proposed about it.

- [NIGHT-2026-08-22.md](NIGHT-2026-08-22.md) — **the morning sheet for the night of 2026-08-22.**
  A chain of independent pieces off master `2c1122e2`, each on its own branch, verified, reported
  and merged before the next begins. **This file is the deliverable even if the night is stopped
  after one piece**: at any hour it answers what is done and merged, what is running, what is left,
  and what needs the owner's word — each with the one question he has to answer. **UNLIKE every
  other entry here it is NOT append-only while the night runs**; it is rewritten after each piece
  and becomes the record when the night ends.

- [CENSUS-CLOSE-2026-08-18.md](CENSUS-CLOSE-2026-08-18.md) — **where the census stands**
  (2026-08-18, the same day's later blocks). Against NIGHT-2026-08-18's 16 waiting findings: **8
  closed outright · 2 partly · 5 made visible where a reader meets them · 1 untouched · 2 opened
  tonight · 8 still his**. Seven merges, each green for its own SHA — and **one went red**
  (`213136f0`, all 4111 tests passing, a vitest teardown race the new console output had made
  likelier), fixed at `4cd1876b` with the cause removed at `e04c19e1`. **Nothing touched the race:**
  all four fingerprints measured at every piece that could reach them and never moved. The biggest
  new finding is that the screen tests were making **real requests to `localhost:4000`** — the
  suite's own `HTTP 401` proved a live server was answering unit tests. Verdict unchanged and
  shorter: the race is not where the problems are, and what is left cannot hurt him today.
- [NIGHT-2026-08-18.md](NIGHT-2026-08-18.md) — **the census, and the answer to his question**
  (2026-08-18). 24 findings · 6 reach a shipped path · 5 he could ever see · 8 fixed · 16 wait for
  him. **Not one touches the race** — four fingerprints measured six times across two branches and
  never moved. The five he could see all need a server that is slow or unreachable, which his
  localhost never is; the sixth he cannot hit because **first-admin setup is broken and he already
  has an account** — the client sends the bootstrap token in the body, the server reads the header
  only, and the server suite contains a passing test asserting exactly that rejection. Verdict: the
  game is sound and the accounting *about the race* is strong; what is thin is everything around it,
  which fails quietly and defaults confidently. Three proposals.
- [TEXT-TRUTH-1.md](TEXT-TRUTH-1.md) — three sentences that were false, and a test that could not
  fail. `SpriteRacerType.js` said it was "not yet wired into the registry" while **twenty shipped
  racer types are instances of it**; `fingerprint-default.mjs` marked a world superseded on
  2026-07-31 as `← current`, in the header of the script that mints the hash; `verify.mjs` pointed
  at a route table VERIFY-ROUTING-2 deleted, inside a branch that is provably unreachable. And
  **four of six assertions in "every shipped value survives its own validation band" cannot fail** —
  proven by sabotage: with `glideDurationMs` at 2000, the new band test fails and the old round-trip
  test passes.
- [MIRROR-CENSUS-1.md](MIRROR-CENSUS-1.md) — the mirror census finished: 29 disagreeing copied
  defaults → 21, eight stale copies now reading the one home, all four fingerprints measured either
  side and byte-identical. **One "UNFIREABLE" verdict was false** — the sim's own `createRacePlan`
  call passes `gapRerollStrength: undefined` on the world-OFF arm, so that fallback ran on every
  race of every ship and resolved to 0.5 against a shipped 1; it was inert only because the
  threshold is null there. The 21 that stay are the `?? false` / `?? 0` shapes, which are a
  convention and therefore the owner's decision, not a sweep's. Also: the guard cannot see
  object-literal fallbacks at all, and two were copying `b2AttackProgress`.
- [NIGHT-2026-08-17.md](NIGHT-2026-08-17.md) — **the red tests, the flakes, and an audit that runs
  by itself** (2026-08-17). Three pieces asked for, four merged. **The 27 hard e2e failures are
  gone — 76/27 → 103/0**, every one repaired against the source and three assertions made STRONGER
  (an old `expect(color).not.toBe('')` was true of every colour; a window bounded on both sides
  around a number the test did not own; a hard-coded lap gap now re-derived). The Base Speed cluster
  was rewritten and now **imports** the defaults instead of restating them in eight places, and the
  previous night's claim that the lap selector "needs a hook the markup does not offer" was WRONG —
  every hook was already there. **The flakes were not leaked state, and the suite's own artefact
  settles it:** `.auth/state.json` carries two entries, so no spec can reach another. The cause is
  that every server-backed loader renders a default first and swallows a failed fetch — and a
  MISSING geometry reads as a CLOSED track, so an open track quick-tested inside that window runs as
  a laps race with nothing logged. Five runs before and five after, same instrument: the two flakes
  aimed at did not recur, two different ones surfaced, **the rate did not change** — and one of the
  new ones was the same page-wide `getByText` defect its sibling had already been repaired for.
  The dependency audit now runs **daily on both trees**, reporting to a GitHub issue that opens,
  dedups and closes itself, in **its own workflow with `--report-only`** so a schedule can never
  turn master red for something nobody triaged — and both issue transitions were **proven at the
  origin** by a `drill` input, because a notification channel nobody has fired is not one.

- [NIGHT-2026-08-16.md](NIGHT-2026-08-16.md) — **six pieces, six reached** (2026-08-16). The e2e
  suite told the truth about itself for the first time: **63 → 75 passing**, repairing only the two
  clusters whose correct assertion the SOURCE could settle (a bare `canvas` selector that now matches
  two elements; `targetDurationSec`, where the closed-track case now asserts its ABSENCE because
  SetupScreen's own payload says exactly one target is meaningful per mode) — and leaving 28 failing
  with a named reason each, because a wrong green is worse than a known red. **The one candidate
  product defect was not one:** Reset-to-Default works, and its test failed because its setup PUT
  went to a HARDCODED `localhost:4000` — the owner's API, which it had been writing overrides into
  and deleting from — and because a page-wide `getByText` aborted on strict mode instead of waiting.
  **Five runs replace the flakiness guess with a number: 27 tests fail in all five, only 4 are flake
  (each 1/5).** The server tree is audited for the first time — **4 highs, exactly one reaching
  production** (ip-address via express-rate-limit), report-only with a stated end date rather than a
  false allowlist entry. The six columns arriving through `...r` are explicit, with the world
  fingerprint **byte-identical on both sides**. And `deploy.yml` — which GitHub listed as *active*
  while its own header said it could never run — is de-registered by rename, proven at the origin.

- [NIGHT-2026-08-15.md](NIGHT-2026-08-15.md) — **one ship and four night pieces, sequential**
  (2026-08-15). JOB A shipped the minimap the owner accepted that day — marks and unraced tail, one
  merge, one tag, one mint, with the fingerprint selection made by each instrument's OWN declared
  closure rather than by `engine-reach`, which has nothing to compare on a committed merge. PIECE 1:
  the hashed fingerprint row may no longer use shorthand property syntax — it PARSES, anchors on the
  call site rather than a name, and its nine shorthand keys are explicit now with both world arms
  re-checked; the `...r` spread that contributes SIX of the sixteen hashed keys is named and not
  fixed. PIECE 2: the language rule and the 2026-08-12 closed quotation exception get a guard with a
  frozen file-plus-count allowlist — **the tree is not clean and it says so: 14 real pre-existing
  violations including three German USER-FACING alerts** — plus two premise corrections (a byte
  grep's "45 German lines" in `sim-fairness.mjs` is really 0, an umlaut-continuation-byte artefact)
  and one lesson, that the guard could not see its own untracked files and CI caught the false local
  green. PIECE 3, read-only: the worktree hook bypass **demonstrated** (relative `core.hooksPath`
  into an untracked directory ⇒ a worktree commit runs no hook at all, silently), **549 commits
  audited and only 3 left prettier-dirty blobs, none of which survives on master** — a clean result
  is a real one.
- [NIGHT-2026-08-13.md](NIGHT-2026-08-13.md) — **five pieces, all five finished, and the floor turned
  out to work for a different reason than anyone thought** (2026-08-13). Piece 1: nothing is lying
  around — both trees clean, no stashes, no unpushed tags — and all four fingerprints reproduce on
  master; six stale documents corrected, five more reported. Piece 2 (`feat/front-group`, NOT merged,
  **his eye owed on 4173**): the endgame floor does not work by holding the width — **100% of the
  racers it saves leave ALONG the track and `corridorGuarantee` only constrains ACROSS** — so the
  narrower version he asked for cuts racers (0.0% -> 12.0%) and ships OFF. Piece 3 (**merged**,
  `v-ship-camera-ending-window`): the camera fingerprint's window is derived from the ending's own
  schedule, CAMERA minted, proved by an off arm that reproduces the predecessor byte-identically.
  Piece 4 (**merged**, `v-guard-stamp-complete`): the stamp guard scans all 57 living docs, proved by
  sabotage in both directions. Piece 5: the 5 s budget is fine — **`goldenRealArm.test.js` is 99% of
  the suite's wall clock**, so capping the fork pool costs 0.2 s and makes the worst TrackEditor test
  2.2x faster.
- [NIGHT-2026-08-12.md](NIGHT-2026-08-12.md) — **four pieces, four branches, and the run died on exit
  without writing its log** (2026-08-12). The work survived and the JSON result did not: exit code 4,
  a 0-byte log, and a complete report on disk. Piece 1 closed the German-quotation exception (merged);
  Piece 2 brought the ending hold forward; Piece 3 put the canvas overlays on one coordinate system —
  **left unmerged, because its own merge condition is "no overlay moved" and independent
  re-measurement showed both move at the owner's 0.81 scale** (logo −3.04 px, state pill −5.33 px);
  Piece 4 mapped the `TrackEditor.loadmode` timeout without touching it. Carries a CORRECTION section
  on the date it was first written under, and the rule it produced: **a date in a lab journal is worth
  exactly what its source is** — this one is read from `git log --date=iso` on the commit that made
  each change.
- [GATE-TRUTH-1.md](GATE-TRUTH-1.md) — **the repair of [GATE-LINES-1](GATE-LINES-1.md): the gate now
  tells the truth** (2026-08-12). **The reader is fixed and cannot go silent again.** The three
  harnesses read through `runawayRateOf()`, which now sits beside `classifyRace` in the observer that
  owns the definition, and it returns a SHAPE rather than a number so the two causes of a zero can
  never look alike: **unusable records are a FAILURE, an honest zero is a RESULT** stated in words. A
  once-per-run control prints on every run of all three and never fails a build. **The proof, one gate
  command before and after** (`--nlist=100`, same world, same seed, machine quiet): pooled **0.0% →
  2.8%** over 400 races — searound 7.0%, luger-hill 3.0%, space-sprint 1.0%, seatrack 0.0% in **both**
  columns, which is exactly how the defect survived. **The budget is written where it belongs**:
  SHIP-CEREMONY step 1a, pooled ≤ 5% and per track, with the owner's verdict quoted verbatim
  (_"3 % ist total ok…"_) and one sentence saying why it is not in FAIRNESS.md — PROJECT-PRINCIPLES §8
  already rules action quality out of the fairness gates. searound is recorded as the known outlier
  rather than averaged away. `exp-fair-arrival` **stops restating the gate** — its "preregistered,
  binding" five-criterion list becomes a SCREEN pointing at the two homes, with no criterion or
  arithmetic changed. **`rowMin` gets one home**: `rowMinOf()` in `fairness-stats.mjs`, reading the
  ENGINE's `BAND_EDGES`, replacing four copies of the expression and four of the edges; identical on
  every track **at full float precision**, not at the rounded percentage. FAIRNESS.md now owns the
  line and states that the code implements **no-regression** while the word "floor" implies an
  absolute — **the disagreement is reported and nothing is changed**, because that would be a change
  to the gate. A dated CORRECTIONS entry in `reports/evolution/INDEX.md` records that four ship
  reports carry a `0%` that was an artefact; those reports are append-only and were not edited.
- [GATE-LINES-1.md](GATE-LINES-1.md) — **`runaway 0%` has never been measured; `rowMin` is sound but
  homeless** (2026-08-12). The owner asked which document is right about the two gate lines
  SHIP-CEREMONY step 1 requires and FAIRNESS.md does not carry. **The question changes on the
  measurement.** The three harnesses that feed the ship gate read `r.runawayParade?.runaway` — a
  property the raw record **does not have** (the classifier's boolean is `runawayWinner`, and the
  file's own `meta.note` names the function to use). `?.` makes it silent, so the answer is always
  exactly `0%`. Proven on the gate's own command, `--nlist=100`, four tracks, 400 races, machine
  quiet: **the gate reads 0.0%; `classifyRace()` on the SAME records says 2.8%** (searound 7%,
  luger-hill 3%, space-sprint 1%, seatrack genuinely 0 — which is why it survived). The same broken
  line is in `exp-flapping-gate`, `exp-fairness-recheck` and `exp-roster-matrix`, while **five other
  harnesses do it correctly** — so a 23.5% and a 0% have coexisted for months in different reports.
  **Historically it could never have gone red**: the filed gate data (`motion.json` N=100,
  `combined.json` N=300) is 0% on every row, and that zero propagated into four ship reports as a
  green result — while the TRUE rate means a literal `0%` gate would have blocked every one of those
  ships. **`rowMin`** is computed correctly (87–91% today, matching the filed ships) but its
  expression and zone edges are **four identical copies in four files**, its only comparison is
  RELATIVE (`c.rowMin >= s.rowMin`) while the checklist says "floor", and it has **never** been the
  reason anything stopped. **A THIRD gate definition was found on the way**: `exp-fair-arrival.mjs`
  carries a "preregistered, binding" gate that omits runaway entirely — no two of the three
  statements list the same criteria. **Recommends**: drop `runaway` from the checklist and do NOT put
  it in FAIRNESS.md (the `corrP1`-is-not-a-fairness-gate ruling already covers this shape), fix the
  reader in its own commit regardless; give `rowMin` one home in code, then let FAIRNESS.md own the
  line and say which KIND of gate it is. Neither document edited — the decision is his.
- [ANCHOR-TRUTH-EYE-1.md](ANCHOR-TRUTH-EYE-1.md) — **is there anything for his eye to judge? Half of
  it, and the other half closes on the measurement** (2026-08-12). CAMERA-ANCHOR-TRUTH-1's eye-test
  debt, measured before spending his time. **§4a, the anchored corridor guarantee: 0.00 points of
  frame on every one of 50,407 frames, ten tracks, both field regimes** — not "too small to see",
  IDENTICAL, because CAMERA-COMPANY-ONLY-3 (the verdict he DID give) retired the corridor from the
  single-anchor states and the surviving PAIR fallback never fires. `corridor-truth.mjs` agrees from
  the other side: its whole table is byte-identical with the change in and out. **§4c, OVERVIEW's
  `trackingTC` 1.5→0.25: VISIBLE and the debt stands** — p95 **19.56 pp**, max **44.05 pp**, and
  **28.8% of OVERVIEW frames more than 10 pp apart**, while `cam.zoom` is identical to 0.00% and the
  director takes the same shots at the same times on 100.0% of frames. The regime does not decide it
  (tight 8.0% vs torn 8.3% of frames over 1 pp); the STATE does, and OVERVIEW is 16.5% of a race.
  **§1a shipped no behaviour and was never eye-testable** — the reason existed only as control flow,
  so it has no "before" to A/B. A ten-minute sitting is prepared and NOT run: ice-track (median
  13.11 pp, 58% of its OVERVIEW frames over 10 pp), seed 5601, both arms on an existing Dev Screen
  slider — checked in `CameraAdvancedSection.jsx`, not assumed. New harness
  `scripts/exp-anchor-truth-ab.mjs` drives the same race and director as `camera-fingerprint.mjs`
  and invents no unit. One temporary one-line edit, reverted and proven gone.
- [STANDINGS-SAMPLER-LOADMODE.md](STANDINGS-SAMPLER-LOADMODE.md) — **three pieces; two shipped, one
  is an honest map** (2026-08-11). **(1) The two-layer standings become a RULE with a guard behind
  it** — `docs/STANDINGS-ARCHITECTURE.md` states it, `check-standings-invariant.mjs` makes it bind,
  in two halves because neither alone is enough: a card that displays its place needs a rank PROP,
  and a mounted harness only sees what it is handed, so the measurement would stay green while the
  architecture was gone. Both sabotages went red — the place put back on the card in 5 ms, the
  positioner made to write text with **959 `childList` records**. The panel's composition was
  EXTRACTED (`index.jsx` 1726 → 1691) because a guard that re-declares the arrangement cannot notice
  the arrangement changing. **(2) The render sampler follows the ceremony again** — five typed
  milliseconds topped out at 4900 while the starters board had moved to 5000–11000, so the board,
  the settled beat and the digits were outside the instrument. The points are derived from
  `ceremonyScheduleFor` now, one per beat at its midpoint plus one in the board's fade, and the
  marker carries the BEAT so a beat that stops being sampled moves the hash. Proven both ways: the
  heading changed is **byte-identical** under the old points and **moves** under the new ones. RENDER
  minted fresh, no `--cheap`; **CAMERA, WORLD and WORLD-OFF re-measured on the same tree and all
  three unchanged**. **(3) The `TrackEditor.loadmode` timeout is NOT where it was looked for** —
  verify's spawn, cwd and env are all exonerated by a faithful 4/4 repro and by a **bare whole-suite
  run that reproduces the slowdown identically**; the discriminator is one-file (1112 ms) versus
  whole-suite (4213–9839 ms) against vitest's 5000 ms default, worst sample 3136 ms. Same family as
  CI-AUDIT-GREEN-1. **Stopped rather than fixed**, per the brief, because the only remedy inside the
  file is the one it forbids. Found on the way, reproducible and unrecorded: **a lowercase drive
  letter in `cwd` makes vitest fail 198 of 201 suites with "failed to find the runner"** — the case
  is everything, the slashes are irrelevant, and the message names nothing about paths.
- [DOC-AUDIT-2.md](DOC-AUDIT-2.md) — the living documents in one pass. **The machine-checkable half
  is already green and stays green** (config claims 0, fingerprint copies 0, dangling links 0, index
  both directions 0), so what is left is what a guard cannot see — and all six findings are the same
  defect: a number a scan could derive, typed into a sentence. `SHIP-CEREMONY.md` carried THREE of
  them in one sentence (19/103/84 → 20/106/86, stale since CONFIG-DIFF-2); `ARCHITECTURE.md`
  described a three-tier track fallback whose third tier is not in the repository. Five fixed, one
  named as needing a generator. **The routing gap that turned master red is closed** in the routing
  declarations — `gen-engine-reach-doc` now declares `reach: raceCore.js`, so its dependency set IS
  the hull and cannot drift from it; three tests, both directions, including the exact file
  CONFIG-DIFF-2 added. **`postStartHoldMs` is TWO CLOCKS wearing one name** — the camera's is a
  duration from the end of the 3 s overview, the planner's an absolute floor from t=0, differing by
  exactly START_PHASE_DURATION — and the planner's is INERT above a ~28 s race, so it can bite only
  short races. Rename not proposed: it is his call.
- [OUTCOME-PHASE-75.md](OUTCOME-PHASE-75.md) — **the owner's decision, shipped**: the decisive phase
  begins at 75 % of the leader's run, not 65 %. The COMEBACK gate opens 6–8 s later and stays open a
  quarter of the race instead of a third (measured on two tracks); COMEBACK_ZOOM is entered a third
  as often (2103 → 753 frames) and LEAD_CHANGE takes most of the freed frames. CAMERA
  `ad07c08ce5d8ae49` → `d54d6332fb8d36c6` and RENDER `752df7bc61ef0721` → `9580ff2e3626b3b9` as
  expected; WORLD `dc4647be0f55ebdb` unchanged. The three stale literals are CONVERTED, not aligned
  (42 → 38 disagreeing sites), plus a fourth copy nobody had counted — a Dev Screen tooltip reading
  "Default 65%", which no guard could ever have caught. **The HUD bug is not what the brief said and
  the record is corrected**: `getComebackDiagData` does emit the value, so the HUD was right all
  along; the diagnostic fallbacks are removed anyway, because a fallback in a panel is a second
  authority on a number the director owns.
- [PAIR-PREFILTER-1.md](PAIR-PREFILTER-1.md) — a two-axis field bound in front of the pair loop, and
  **the race now costs 20 % less to compute**: the world fingerprint, a fixed ten-track workload, runs
  128 s against master's 160 s, and every one of the six timed runs produced `dc4647be0f55ebdb`.
  `pairContact`'s share of the step falls 4.19 % → 1.37 % at n=100, which is the census's 96.6 %
  cull landing. **The brief named three safety conditions and there was a FOURTH, live:** the flat
  brake fallback is per-PAIR, not per-field, and on a long track is six times wider than the
  geometric bound — so the cull as designed would have skipped pairs gate A still brakes. Found by
  writing the test, closed before the fingerprint was run, and the literal now has one home. Seven
  tests, each sabotaged and each caught by exactly one; removing the prefilter entirely still passes
  all seven, because they assert the superset property rather than the cull's presence. The ceiling
  table is NOT re-derived and the report says why — its only instrument has a ±9–26 % noise floor.
- [PAIR-DEDUP-1.md](PAIR-DEDUP-1.md) — the pair loop's six geometry values, computed once instead of
  twice. The two sites were expression-for-expression identical (same fallback, same addition order,
  same `Math.max` order — all three checked, not assumed), so WORLD `dc4647be0f55ebdb` and all ten
  per-track hashes are unchanged. **The ≈ 7 % PAIR-REACH-ANALYSIS priced was NOT delivered, and the
  block says why:** the pair block's combined profile share moves 73.02 % → 72.36 %, inside master's
  own 1.3 pp spread — V8 was already eliminating the duplicate, because both copies are pure
  arithmetic on fields nothing writes between them. Also the first measurement of the A/B/A bench's
  own noise floor on this machine: 5–30 %, i.e. it cannot resolve a single-digit percentage at all.
- [CONFIG-DIFF-1.md](CONFIG-DIFF-1.md) — store what he chose, not what happened to be true.
- [PAIR-REACH-ANALYSIS.md](PAIR-REACH-ANALYSIS.md) — the bound exists and the Y axis is the strong one; the cheaper win is a duplicate.
- [FALLBACK-42-TRIAGE.md](FALLBACK-42-TRIAGE.md) — 41 of the 42 cannot fire; the one that can fires every render.
- [BRAKE-CENSUS-1.md](BRAKE-CENSUS-1.md) — **nothing in the shipped configuration brakes a racer FOR
  LEADING after progress 0.60.** A read-only census of every mechanism that can slow a leader, cap a
  gap, or pull a leader toward the field, over the whole master tree. The one that does — the PULK
  contest director's leader brake at `raceGovernor.js:170` — is switched off at `pulkEnd`, which
  resolves to 0.60; the leader's `governorMult` is exactly 1.0000 in 100% of frames after it
  (N = 2579 / 2186 / 2206 leader frames across three races). ★ Two things still act on a leader
  after 0.60 and neither is a leader brake: the OUTCOME servo steers him toward his DRAWN rank (a
  flat −5% one rank ahead, not enough in either race), and the gap-cap re-roll bias can only cut his
  next DRAW, at one of his own re-roll events. ★ A purpose-built brake for exactly the missing
  window [0.60, 0.92] already sat in the tree at `racePlanner.js:1130-1169` and **could not fire in
  the browser** — its two config keys appeared nowhere in `defaults.js`. Measured on master
  `7eb65c82`; the branch replay ran on `feat/remove-prestaging-comebacker` `5c9e050e`.

- [BUILD-PILL-TRUTH.md](BUILD-PILL-TRUTH.md) — the .git watch never fired once; Vite ignores .git, so it is polled now.
- [SPREAD-FIELD-SWEEP.md](SPREAD-FIELD-SWEEP.md) — the company guarantee binds in the PACK, not on a spread field; the premise was wrong, the value is not.
- [SMALL-DEBTS.md](SMALL-DEBTS.md) — a dead field that was keeping two imports alive, a constant whose name said the opposite of what it did, and a routing section pointing at a deleted table.
- [CONFIG-DIFF-2.md](CONFIG-DIFF-2.md) — the remaining six stores, and one home for the rule.
- [MIRRORS-BY-REFERENCE.md](MIRRORS-BY-REFERENCE.md) — 259 fallbacks now read the default instead of copying it; byRef 55 to 314.
  `loadCameraConfig` was already right (it walks the DEFAULT keys, so a NEW key arrives at its
  default); `saveCameraConfig` wrote the WHOLE resolved object, so one slider move FROZE every key
  and a changed default could never reach him again — which is why his board sat at 3000/80 after
  6000/120 shipped. Now only keys that DIFFER are written, state profiles are diffed per FIELD, and
  a ONE-TIME PRUNE drops every stored key equal to its current default so the fix reaches the config
  he already has. **A prune, deliberately not a reset** — he offered one, and it would have thrown
  away weeks of tuning this keeps. It runs from `loadCameraConfig`, is idempotent and writes only
  when it drops something, so it needs no marker and cannot half-run. **THE EDGE IS IN THE CODE AND
  PINNED BY A TEST**: a value he deliberately set to today's default is indistinguishable from an
  untouched one and will follow a future change of that default — telling them apart needs stored
  intent, i.e. a schema, which is what this file exists without. SIX other stores have the same
  save-everything shape and are WORSE (their loaders are spread merges, so retired keys linger too);
  named, none fixed — two of them feed the RACE and belong in their own block with their own mint.
  11 consequence tests (storage → load → default changes → load), five sabotages all red; one
  existing test's fixture had to change because `minRacersVisible: 5` BECAME the default at
  SHIP-THREE, which is the edge case demonstrating itself. WORLD `dc4647be0f55ebdb` unchanged —
  and `engine-reach` says none of the changed paths reach the engine at all, against the block's
  expectation, because the change is in the storage CRUD module and not in `defaults.js`.
- [VERIFY-ROUTING-2.md](VERIFY-ROUTING-2.md) — the routing comes from the guards. The route table
  in `verify.mjs` is GONE (`ROUTES`, `selectedBy` and `FINGERPRINT_RECORD` went with it as orphans;
  net −96 lines there); each guard DECLARES what it covers and `scripts/lib/routing.mjs` collects
  those by asking each script `--declare`. SELF is the import closure of the declaring file —
  computed, never declared, so it cannot be forgotten. **THE SHIP GAP IS CLOSED**: `doc-guards` was
  a BUNDLE of nine guards behind one route, which is how eight of them inherited "markdown changed"
  as their trigger, so a pure JS change never ran `check-config-keys` or `check-fallback-agreement`
  under verify. **AND A SIXTH MISS FOUND BY BUILDING IT**: an ENGINE change now runs the camera and
  render fingerprints, because both harnesses drive a real seeded race — it costs ~5 min on engine
  blocks, and the alternative is a fingerprint that cannot notice the thing that moved it.
  VERIFY-ROUTING-1's design survives whole; its DIFF does not, and the report says which parts
  VERIFY-COST-3 and VERIFY-BASE-1 made obsolete (argv now lives with the flags, not in the
  declaration). `blind` is required on every guard and verify prints a NOT COVERED section from
  those lists on GREEN runs. `check-measured-stamps` gains its PENDING line — and I am the reason
  it earns its place: in MIN-RACERS-5 I ran that guard pre-commit, saw green, and CI went red on the
  same stamp minutes later, because it reads git HISTORY. Neither VERIFY-BASE-1's refusal nor
  VERIFY-COST-3's flag handling was lost, and both are TESTED; the six reader-facing cases return
  identical exit codes (0,2,0,0,2,2,2). verify PASS 14/FAIL 0/SKIP 1, all three fingerprints
  UNCHANGED, hook PASS 7, CI green. `feat/verify-routing-1` is superseded — all four of its
  documented misses covered.
- [VERIFY-ROUTING-1.md](VERIFY-ROUTING-1.md) — verify stops guessing. The hand-maintained route
  table is GONE: each guard declares its own dependencies in its own file, and routing.mjs collects
  them. Self-dependency is COMPUTED (the import closure of the declaring file), so no guard can fail
  to route on a change to its own instrument — miss 3 closed for every guard at once. The runtime
  entry points a static walk cannot follow are declared but CROSS-CHECKED against the script, and
  the check caught a wrong path in the render declaration the first time it ran. The four misses are
  tests, one each, both directions, each shown false-before / true-after. Two guards that ran NOWHERE
  now run: check-writable, and check-measured-stamps for the very change that invalidates it. What
  verify cannot know about the commit being made is a PENDING line printed on green runs instead of
  a silent PASS. Skip reasons are counts, not prose; every guard states its own blind spots and
  verify prints them. All three fingerprints unchanged. **SUPERSEDED by VERIFY-ROUTING-2, which
  shipped its DESIGN against the rewritten verify.mjs; the code of THIS implementation is preserved
  at `archive/verify-routing-1` and its branch is deleted. Landed as history at SHIP-ROUTING.**
- [HARNESS-NAMES-1.md](HARNESS-NAMES-1.md) — the render harness never set `r.name`, so every label
- [FALLBACK-GUARD-1.md](FALLBACK-GUARD-1.md) — a fallback must agree with the default it mirrors.
  The gap MIN-RACERS-5 named: `check-config-keys` asks whether a key EXISTS in the defaults, never
  whether a MIRROR of it still AGREES. New `check-fallback-agreement.mjs`, wired beside it in all
  three homes (hook, verify, CI). **361 mirrored fallbacks; 52 read the default BY REFERENCE and
  cannot drift; 42 disagree** — all 42 on an explicit exception list with both values and a reason,
  so it is green today and red on any new one. **NOTHING WAS ALIGNED**, as instructed:
  `postStartHoldMs` (7000 vs 0) may be two clocks wearing one key name and wants a RENAME not an
  alignment, and nine `raceCore.js` entries are the deliberate OFF arm the world-off fingerprint
  depends on. The worklist is ordered by damage; the sharpest items are `outcomePhaseThreshold`
  0.65 vs **0.75 in three files** (resolver, the slider the owner would judge with, and the HUD he
  would read while judging) and `rowBonusPulk`, which runs the WRONG way — the fallback is the
  ACTIVE value, so a partial config gets MORE behaviour than the shipped world. THE PROOF IS NOT
  SYNTHETIC: re-applying the real MIN-RACERS-5 change makes the guard name all four sites that were
  fixed by hand. Two false positives were caught before shipping (an unbound band pattern that
  invented a finding, and a display fallback in a log template) and both are recorded in the guard.
  AND THE TEST LESSON: my first suite PASSED with `isExcepted` gutted to always-true — a guard that
  ships green over 42 exemptions needs an end-to-end fixture run, which `--src=` now provides.
- [VERIFY-BASE-1.md](VERIFY-BASE-1.md) — a run that verified NOTHING must not exit 0. Found during
  SHIP-THE-LINE: `npm run verify` on master printed `PASS 0 / FAIL 0 / SKIP 7` and exited 0 having
  checked nothing, because the routing diffs `master...HEAD` and on master that is empty by
  definition. **Seven honest skips summed to one dishonest exit code.** Verify now REFUSES when
  routing selects no guards — names the cause, prints the paste-able command, exits 2 (2 = refused,
  1 = a guard failed). **Not a cleverer default `--base`**, deliberately: on master "what changed"
  has three defensible answers that verify different things, so guessing would restore the exit code
  while keeping the real defect. Four causes get four diagnoses, `--dry` refuses too, and all six
  reader-facing cases were run rather than reasoned about. THE TEST LESSON: the first end-to-end
  test asserted "exit 2 if the tree is clean, 0 if dirty" — honest and useless, since the tree is
  always dirty in development, and two of four sabotages passed green locally. It now builds a
  throwaway repo and points verify at it via GIT_DIR, so the empty plan is empty BY CONSTRUCTION.
  `docs/VERIFY-RULES.md` R0 brought in step and R0a added with the case table.
- [MIN-RACERS-5.md](MIN-RACERS-5.md) — the owner's verdict becomes the shipped value.
  `minRacersVisible` 3 → 5, plus the two mirrors that still said 3: `DEFAULT_MIN_RACERS_VISIBLE` in
  `framingConfig.js` (the partial-config fallback — a default of 5 answered by a fallback of 3 is the
  L199 trap, and NOTHING guards that agreement) and the Dev Screen slider, which now reads the
  defaults instead of a literal so the control cannot disagree with the number being judged.
  **THE THING TO READ BEFORE THE EYE TEST: on searound and river-run — the two bench tracks — this
  changes NOTHING, zero frames.** It bites on 5 of the 10 fingerprint tracks; **city-circuit** is the
  one to look at (12.9 % of frames differ, widest single frame 1.369×). The five that do not change
  are already capped by the field ceiling or the geometric guarantee on 22–33 % of frames, so company
  never gets to speak. Zoom p5/median/p95 do NOT move on any track — the cost is in the tail, because
  zoom sits on the state profiles' discrete levels. The finish condition
  (`finishedCount >= 1 + minRacersVisible`) moves from 4 home to 6, measured at **6–10 frames** —
  the field arrives in a cluster, so it is not where the change is felt. WORLD
  `dc4647be0f55ebdb` UNCHANGED; camera and render moved and are **NOT minted** — that waits for his
  eye. The spread-field sweep is still owed and was named, not run. My first measurement was WRONG
  (post-hoc `_companyCeiling` reads a state `update()` has already advanced) and the correction is in
  the script's header.
- [SIDE-FREE-CULL-1.md](SIDE-FREE-CULL-1.md) — the same race, without the all-pairs scan. **WORLD
  fingerprint `dc4647be0f55ebdb`, UNCHANGED** — and camera/render were measured on the parent too and
  are identical, so this block moved nothing at all (they differ from `fingerprints.json` because of
  the CHAIN's camera work, and `verify` cannot settle that: its fingerprint jobs run the scripts and
  compare nothing). `isSideFree` walked every racer and discarded the ones outside `tHalfSpan` AFTER
  visiting them; it now reaches them through an index sorted by `tFrac(t)`. THE SAFETY ARGUMENT: the
  index picks WHICH racers are considered and never decides whether one blocks — every one it reaches
  still goes through the ORIGINAL predicate — so the window only has to be a SUPERSET, and it
  provably is (`min(fwd,bwd) <= s` implies `fwd <= s` or `bwd <= s`). The old inner discard therefore
  STAYED rather than being orphaned. Traps: sorted on `tFrac` not `t` (raw `t` carries the lap and
  back rows start negative, so it orders by RANK); `t` is frozen across the pair loop (verified — the
  three position writes are all in later passes) but `physicalY` is NOT, which is why the index
  stores only `tFrac`; the bound is inclusive. Neither existing neighbour structure was reusable and
  the report says why. **1.16×–1.47× faster** (pooled, 4 A/B/A sweeps against the parent commit
  live — the stored old data was NOT reused, deliberately, because the machine has 2× speed states);
  `isSideFree` 32.8 % → 6.1 % of the step; ceiling +25 %. **THE PREDICTION THAT FAILED: the exponent
  barely moved (1.86 → 1.74).** This removed a constant factor, not the quadratic — the pair loop is
  still O(n²) and is now 60 % of the step. 5 new tests, 3 sabotages all caught. Not merged, not minted.
- [PERF-WHERE-1.md](PERF-WHERE-1.md) — a perf log now says WHERE in the race it was taken. The
  defect: the owner's two recordings could not be compared because neither names its own conditions,
  and PHYS-BENCH-1 had to establish from the outside what the export could have said for free. The
  export now carries a `context` block — elapsed PHYSICS time (not wall time), the lap, leader-to-last
  spread in the engine's own `t` units over the RUNNING racers, field size, roster and the names
  toggle. **Gathered at export time, never per frame**: a diagnostic that adds a per-frame statistic
  changes the thing it measures, so it is one pass over the racers when the owner clicks, and
  `getContext` is a FUNCTION prop because the HUD re-renders every 200 ms and the race moves between
  renders. **The roster is DERIVED from the names the field actually has** (`identifyNameSet`, in
  `racerNames.js`) rather than plumbed from SetupScreen, whose key dies in local state — so `custom`
  is a first-class answer the moment a real player joins. THE 50 ms CAP: BOTH — the uncapped delta is
  recorded beside `total` AND the cap is stated in the legend, because documenting alone says the
  number is wrong without saying by how much, and the cap itself is load-bearing (`rawDt` feeds the
  physics accumulator) so it stays. `context` is ABSENT, not null, when nothing was supplied. 25
  tests green, two sabotages caught, no engine file edited, nothing minted.
- [LABEL-BENCH-1.md](LABEL-BENCH-1.md) — the drawing side of "number or name?". **The label layout is
  not a performance concern**: 0.021 ms a frame at 100 racers with numbers, 0.036–0.040 with names
  on, against a 3.47 ms physics step — about 1 % of one step and 0.24 % of a frame. **Short, long and
  mixed cost the same** (0.0398 / 0.0362 / 0.0390, a 10 % band inside a 9–18 % run spread), **and the
  reason is that long names are RATIONED, not cheap**: 3.4 of 16.5 labels carry a name against 5.5
  for short, while the characters actually drawn go UP, 91.6 against 51.4. Master's layout at 100 on
  the SAME captured frames is 0.0120 ms — so the chain costs 1.7× with names off and 3.0–3.3× with
  them on, and buys the occlusion criterion for 0.17 % of a frame; master grants every label a name
  and never asks whether it lands on a racer. THE LIMITATION IS THE MOST IMPORTANT PARAGRAPH: there
  is no canvas in node, so `ctx.measureText` and `fillText` are NOT measured and the numbers isolate
  the placement geometry — `measureCalls` and `charsDrawn` per frame are reported as the multiplicand
  a browser measurement would need. Frames are captured ONCE per field size and replayed into every
  arm, master included, so only the label text varies. Measured, nothing fixed. Raw data:
  `reports/perf/label-bench-1/`.
- [PHYS-BENCH-1.md](PHYS-BENCH-1.md) — what a physics step costs, and what moves it. **Q1: the two
  commits do not differ** — at n=100, chain / master / chain read 3.4683 / 3.4621 / 3.4649 ms, a
  0.1 % delta against a 0.1 % self-spread, so no cause is hunted. **The growth is QUADRATIC**:
  four independent fits give 1.899–1.975 at R² 0.993–0.9997. **Density is not the lever** — bunched
  vs spread is 0.93×–1.09× above n=50, and above n=50 the *spread* field costs *more*, so the
  owner's 3-vs-7.7 ms is a field 1.6× larger, not the same field at two densities. **`isSideFree`
  (`raceBehavior.js:287`) is the thing to attack**: with `applyRacerBehavior` it is 56 % of the step
  at n=30 and 79 % at n=100, and it alone moves +16.4 pp — the arithmetic signature of an all-pairs
  scan that does not cull by distance, which is exactly why density does not move it. Roster: no
  effect at n=100 (−1.2 %), +3.4/+5.3 % at n=70, and it measures the RACE a roster produces because
  a racer's name is physics. THE INSTRUMENT FAILED FIRST AND THAT IS IN THE REPORT: a naive
  three-pass A/B/A drifted 37 % at n=100 and the first roster table read long +27 % / mixed +35 %
  that were purely the clock warming up; adjacent-in-time triples and a palindrome fix both, and
  this laptop has two speed states a uniform 2× apart, so every ratio is trusted and every absolute
  is quoted with its state. Ceiling 80–150 racers depending on the drawing budget, which is NOT
  measured here. No engine file edited; nothing minted. Raw data: `reports/perf/phys-bench-1/`.
- [VERIFY-COST-2.md](VERIFY-COST-2.md) — cut the overhead, not the coverage. Measured first:
  `npm run verify` 504.9 s -> 417.8 s, the client suite 260.9 s -> 196.3 s, no fingerprint moved.
  THE FINDING: goldenEquality.test.js takes 67.6 s ALONE and 244.9 s in the suite — not slow,
  STARVED, because vitest parallelises across FILES and one file is one worker. Split into four
  (same cases, same assertions, one test added, case list in one home): 39.5 s. `it.concurrent`
  would have bought nothing — the races are synchronous and CPU-bound. CHEAP MODE on the three
  fingerprint scripts (one track): world 229 -> 17.8 s, camera 169 -> 2.5 s, render 160 -> 2.9 s,
  with a CHEAP- prefixed hash that cannot impersonate a real one and a refusal to combine with
  --quiet. The world fingerprint no longer runs for a COMMENT: a mechanical token-stream test with
  a real tokenizer, fail-safe in every direction — and its own trap test caught a false positive
  (acorn represents a regex token value as an object, so two different regexes compared equal).
  client-suite runs alone deliberately (retry:0 + timeouts under contention) and stays that way.
  The routine-subset split is argued AGAINST and not built.
- [LABEL-OCCLUSION-2.md](LABEL-OCCLUSION-2.md) — a name is earned slowly and given up instantly. The
  layout refuses to DRAW a name that is not clear in the frame being drawn, whatever the hold says,
  so `labelFormHold` governs PROMOTION only and its set is now an ENTITLEMENT, not a picture — a
  label can be entitled and drawn as a number in the same frame. THE PASS/FAIL IS MET: drawn
  name-on-racer 592/1006 → **0 on all four arms**. AND THE PREDICTION "at no cost in switches" WAS
  WRONG BY 2.6x: 2.84/2.20 → 7.48/4.30 against a 1.24–3.89 band, with the name share 20.7/12.5 →
  15.7/8.2 %. The cause is structural — the entitlement SURVIVES the cover, so the name returns the
  frame after the pack breathes and every breath is two switches; the symmetric rule absorbed them by
  leaving the name up, which was the defect. STOPPED at the measurement rather than tuning:
  `demoteHoldMs=0` is measured at 4.74/3.10 (calmer, because a lost entitlement must re-earn its two
  seconds) and a re-promotion cost and stage 3 are named unmeasured. `fits` is no longer consulted
  for the wide box — `nameClear` is strictly stronger. The sabotage is LABEL-OCCLUSION-1's own
  placement rule restored verbatim, and exactly ONE test goes red. The Dev Screen tooltip is
  knowingly stale until the owner settles the arm.
- [LABEL-OCCLUSION-1.md](LABEL-OCCLUSION-1.md) — the NAME only when it covers nothing. The owner's
  rule replaces LABEL-DEGRADE-1's "does it fit" and supersedes that report's area-budget proposal:
  a name is granted when its box overlaps neither a placed label NOR the drawn box of any OTHER
  racer, with NO tolerance. `racerScreenW` is new and is a real second number — 18.5 % anisotropy on
  a closed track. ONE THING THE SPEC DID NOT NAME AND THE RULE IS WRONG WITHOUT: a granted name must
  reserve its FULL width even on the frames the hold has not promoted it, or two neighbours are each
  judged clear against the other's NARROW box and land on top of each other two seconds later. The
  hold lives in its own module because the layout's contract is no state and no clock, and the name
  is tested EVERY frame including while the number shows — judging only the drawn form traps a label
  on the number forever. THE 400 ms WINDOW WAS WRONG AND THE MEASUREMENT MOVED IT TO 2000: at 400 the
  labels switch 9.9–11.7 times per label per race against the old rule's 1.24–3.89 baseline; the
  curve is 1000 → 5.8/5.4, 2000 → 2.84/2.20, 4000 → 1.03/0.63. THE PASS/FAIL IS CLEAN — names the
  criterion granted that overlap a racer = 0 on every arm — and the drawn count is reported beside it
  because a SYMMETRIC hold necessarily keeps a name over a racer for one window: 592/1006 held
  against 6/12 demoting immediately, which costs 40 % of the names. Name share is only 12.5–20.7 %,
  reported and NOT loosened. Four sabotages red, S1 and S2 each green under the other's mutation. The
  `[ra-build]` terminal line does not follow a branch switch — captured as a defect.
**START-BOARD-4 has no entry, and deliberately:** its spec asked for the report in the reply rather
than as a file, so there is no document here to index. Its subject — the board's own backdrop, the
number outranking the name, and the ellipsis on a cut name — is on `feat/start-board-4` at `5e1660b2`
and in that commit's message.

- [START-BOARD-3.md](START-BOARD-3.md) — the numbers read as numbers, and the alphabet is one list
  again. THE MISSING NUMBERS WERE NEVER MISSING and both named hypotheses were wrong: all 100
  `fillText` calls are emitted, `raceNumber` is present on every entry, and the 34 px gutter never
  collapsed — the portrait's visible body spans x in [35,65] and cannot reach it. What regressed is
  LEGIBILITY, and START-BOARD-2 caused it three ways at once: the number moved to the far margin,
  stayed 12 px while the name grew, and gold `ROW n` headings began recurring in the same strip. Now
  a badge — 13 px, brighter, on its own chip — and the column is pinned by an exported function that
  does not depend on the cell width, which is the failure mode that would reproduce it silently. The
  GROUPING IS WITHDRAWN, his own correction: ten alphabetical lists make you scan all ten, because
  not knowing your row is why you came. One global list, with the row as a dim right-hand `R7` kept
  apart from the number by FOUR separations, not one. The cell is 236 px again — the 200 was the
  grouping's price, 110 slots for 100 racers — so the name nets +10 px. 8/20/40/100 all at scale
  1.0, no overlap, no clipping. Render moved, camera and world did not. Named and costed, NOT built:
  sprite avoidance, where the only new input is a per-type long/narrow ratio and the real risk is
  fewer labels, not slower ones.
- [LABEL-DEGRADE-1.md](LABEL-DEGRADE-1.md) — a track label shows the NAME when it fits and the
  NUMBER when it does not. The archived overlap trigger was REUSED without re-typing, because the
  live decluttering already contains it in a stronger form (an area with a budget, not a boolean).
  Flicker is governed by that same asymmetry, extended to a SECOND tenure — a racer can hold its
  label while losing the room for its name. MEASURED on searound and river-run at 40 and 100:
  **1.24–3.89 switches per label per race**, which is calm. **DEFAULT OFF anyway, and the switching
  is not why**: the wider labels cost 3–7% of the labels and up to **32% more churn** (river-run 100:
  10.99 → 14.56/s), and the name fits **92–99%** of the time — so it is closer to "names instead of
  numbers" than to "the name when there is room", which would silently revert RACE-NUMBERS-1 in most
  frames. Cascade is impossible by construction: one decision per label per cycle in the existing
  priority order, never revisited. No fingerprint moved — with the toggle off the render path is
  byte-identical, which is the proof that "off" is the absence of the feature; flipping it moves the
  cheap render hash, which is the proof it reaches the picture. New harness
  `scripts/label-degrade-truth.mjs`. Not minted.
- [START-BOARD-2.md](START-BOARD-2.md) — the board becomes usable, after his eye test. Its own
  duration max(3000, 80 x n): 3.2 s at 40 and 8.0 s at 100 against 1.46 s for both — and THE
  COUNTDOWN NOW FOLLOWS THE BEATS instead of capping them. `countdownDurationMs` is gone, key and
  slider: `ceremonySchedule` returns `totalMs` and the proportional rescale that made every beat a
  function of every other beat is deleted. The push is NEVER stretched — a new BOARD beat holds the
  arrived camera still. Entry order NUMBER . SPRITE . NAME with nothing between the sprite and the
  name; grouped by START ROW, alphabetical within; portraits ~21 -> ~30 px, free once the number
  moved out of the middle. THE 70-OF-100 DEFECT DIAGNOSED AND THE HYPOTHESIS WAS WRONG: the board
  drops nobody and no racer is unnamed — SetupScreen fills from a 70-entry roster with
  slice(0, needed), so a Quick Test at 100 STARTS 70 racers. Not fixed: a roster change is an engine
  input and his decision. Layout 8/20/40/100 all at scale 1.0, no overlap, no clipping. Camera and
  render moved (one subsystem — the rhythm drives both), world unchanged. Not minted.
- [START-BOARD-1.md](START-BOARD-1.md) — the runners' board: every racer once, during the push, as
  name + number + its own sprite, alphabetical in columns and scannable at a glance. THE STILL POSE
  WAS FREE: `_getFrameIndex` is floor(((frame % period)/period) x frameCount), so frame 0 selects
  sheet frame 0 for any speed and any racer type — the shipped drawRacer needed no change. Layout is
  a pure function: 8 -> 2x6, 40 -> 5x8, 100 -> 5x20 all at full size, and past 100 it shrinks rather
  than clips. The countdown digits stop owning a count — derived from countdownDurationMs, so 4000
  shows 4-3-2-1 with GO! at zero instead of GO! standing for an extra second. AND THE RENDER
  FINGERPRINT HAD NEVER DRAWN A COUNTDOWN FRAME: the harness rendered its first frame AT the gun, so
  a three-second full-screen overlay could have shipped without moving the hash — window extended
  backwards, and the move is split into instrument (bc56f111) and content (ffe568e2). Camera and
  world unchanged. Measured and open: 100 names cannot be scanned in the push's 1.46 s. Not minted.
- [CEREMONY-HOLD-TARGET-1.md](CEREMONY-HOLD-TARGET-1.md) — the hold becomes a TARGET. The
  hand-over sat in `_transition`, which a race never reaches at the gun (the director is already in
  OVERVIEW), so the ceremony only set where the camera STARTED and OVERVIEW's own setting pulled it
  away from frame one. It is now read from `_stateCamZoom()` every frame and released at the first
  **view change**, not the first entry. river-run: travel ALONG over the first second **37.4 → 6.4
  world px** (master 4.8), the field's y in frame **0.427 → 0.486** (master 0.50), zoom held at
  1.1650 instead of easing to 1.0667; mountainstreet **0.389 → 0.505**. A second, unnoticed defect
  closed: the hand-over was never consumed at all, so the first MID-RACE OVERVIEW would have snapped
  to the ceremony's zoom. **The pan half of the prescription was built, measured and REJECTED** —
  it satisfies all three predicted columns and leaves 37 of 40 racers off-screen at the release,
  because the hold lasts 4983 ms and `_fieldCeiling` measures around the ANCHOR, not around the
  camera. The window trace is a committed tool now (`scripts/gun-window-truth.mjs`); the two blocks
  before it measured from patched copies in a scratch worktree that no longer exists. Camera and
  render moved, world unchanged. Not minted, not merged.
- [CEREMONY-REGRESSION-BISECT-1.md](CEREMONY-REGRESSION-BISECT-1.md) — **LANDED 2026-08-09 AS
  HISTORY, with a dated head-note: §2's verdict describes trees that are now 30+ commits behind and
  is NOT a live claim.** Originally: **the commit is `ffa68d94`
  (START-CEREMONY-CAMERA-1); CEREMONY-HANDOVER-1 changed nothing here**, its column is identical to
  the digit. Two corrections: the **x = 0.27 figure is NOT the regression** (master is 0.26 — the
  field was always in the left third), and what actually changed is the OTHER axis and the motion —
  the field is walked UP the frame (y 0.50 held on master vs 0.42 after), the centre now travels
  **4.8 -> 37.1 world px** along the track (7.7x), and its approach to the centreline changes from
  monotonic to an overshoot-and-return. **The frame-fraction hypothesis is CONTRADICTED**: the
  ceremony's held frame is 8.4% NARROWER (732 vs 800 world px), so a frame-fraction bias would shift
  less, not more. Inference named but not isolated: the first OVERVIEW is now handed the field-derived
  hold instead of its own setting, so a settled state became a zoom transition.
- [CORRIDOR-OVERLAY-1.md](CORRIDOR-OVERLAY-1.md) — **DROPPED by the owner; code archived at
  `archive/corridor-overlay-1`, findings kept (see [DEAD-ENDS.md](../../docs/DEAD-ENDS.md) §K).** A Dev Screen overlay (default OFF) drawing the
  logical corridor and a cross on the frame centre. **The deciding picture is NOT delivered** — the
  background does not blit in the capture and the red edges still do not draw, so no verdict is
  claimed. What it DID find: `EditorShape.getPosition(t, offset)` treats the offset as NORMALISED
  against `track.width`, and the same `width: 300` is a FULL width in the physics and the camera
  (racers at 0.5 -> 150 px; `_trackWidthPx / 2`) but a HALF width in the code that draws the track
  edges (`getPosition(0, 1.0)` -> 300 px). **A factor of two between what is drawn and what the
  camera guarantees** — a strong candidate for the root of the river-run dispute, deliberately not
- [CEREMONY-HOLD-CENTRE-1.md](CEREMONY-HOLD-CENTRE-1.md) — **STAGE 1 ONLY, nothing built.** First
  second after the gun, camera centre split along/across the track: river-run **along 37.1 / across
  52.7** (ratio 1.42), searound **along 73.9 / across 0.5** (ratio 0.01) — a 142x difference, which is
  the owner's distinction in numbers. **But the camera does NOT leave the track:** the centre stays
  within 18 px of the centreline against a 150 px half-width, so the ACROSS figure is the road bending,
  not the camera departing. The measurement that matches what he sees is the field's position in
  frame: **river-run puts the field centre at x=0.27 in the FIRST frame after the gun, searound at
  0.50** — a discontinuity, not a drift. Cause is a THIRD thing: the forward bias is right but arrives
  before the field is strung out, so a still-blocky pack lands with the forward-framed leader in the
  left third. The across-track guarantee applies and correctly returns zero. Stage 2's premise is
  confirmed but it was NOT built — the stop rule asks for stage 1 first and the diagnosis differs from
  the hypothesis stage 2 was written against.
  **ADDENDUM: the owner disputed the "does not leave the track" claim at the picture and was right.**
  Open tracks draw NO track surface (`renderRaceFrame.js:150`), so on river-run the visible river is
  the background ARTWORK while `width: 300` is a physics/camera number — my figure measured the
  logical corridor, his eye judges the painted one, and nothing makes them agree. §2's conclusion is
  withdrawn; §4's diagnosis is measured in image coordinates and stands. Possible second defect named
  for him: every guarantee expressed in track widths may be keeping a promise about a corridor the
  viewer cannot see.
- [CEREMONY-HANDOVER-1.md](CEREMONY-HANDOVER-1.md) — the field guarantee no longer stops at the gun,
  and the settled beat became a control instead of a remainder. The racing-time promise is the COMPANY
  guarantee with the WHOLE FIELD as its company — reuse that is correctness, not economy, because the
  ceremony's own version measures from the formation's CENTRE while the racing camera sits on the
  leader, forward-framed. Retires when its ceiling falls below OVERVIEW's zoom: the widest shot the
  design has a name for. **river-run 23/40 → 4/40 racers lost, frames losing anybody 884 → 488**;
  mountainstreet 19/40 → 4/40. **Two tracks get nothing** — ice-track and space-sprint retire on frame
  one, hashes byte-identical to the parent. (c) HOLDS and searound was not a coincidence: measuring
  from a moving anchor is what makes the centre travel with the field. Camera moved on 8 of 10, render
  moved, world unchanged. My first attempt at the settled slider re-created the very defect it was
  fixing and a test caught it. A stale measured stamp from the PREVIOUS block is re-measured here —
  verify could not have seen it, because the guard compares against committed history.
- [START-CEREMONY-CAMERA-1.md](START-CEREMONY-CAMERA-1.md) — the race opens on the whole track, held
  still, then eases in to the formation until it is as large as it can be with every racer still in
  frame, and that framing is held into the race. **Both ends of the move are GEOMETRY and neither is
  a setting** — the track's own extent and the field's own extent, the latter through a new
  `fieldGuarantee`; only the rhythm is sliders. The hold is a DESIRED zoom, not a freeze: it enters
  `Math.min` with the guarantees, so they can widen it and cannot narrow it (L192 by construction).
  COUNTDOWN did NOT become a row in FRAMING_BY_STATE — the table is read only for states the machine
  reaches during RACING, so a row would be a setting nothing reads; the value came from the GUARANTEE
  instead and both halves arrived. Measured on 10 tracks x 5 field sizes from real formations: all 50
  keep every racer in frame, target ranges 0.632 to 13.784. Camera moved on all ten, render moved,
  world unchanged. **Open question for the owner: at 100 racers the first view change is a 2.6-4.1x
  jump** — named with numbers, no mechanism added, his taste to decide.
- [LABEL-OFFSET-1.md](LABEL-OFFSET-1.md) — the label's distance from its racer was `fontPx * 2.0`, a
  property of the TEXT, so it stayed put while the racer changed size. It is now half the racer's
  DRAWN height plus a margin slider (`nameTagMarginPx`, 6 px), which needs no per-track constant
  because it falls out of the drawn size. **The measurement found a second, worse defect nobody had
  named:** the old 31.7 px offset meant any racer drawn taller than 63.4 px had the bottom of its
  label INSIDE its own sprite, and all ten tracks reach 82-160 px at close zoom — so at the tight end
  of every track the labels were sitting on the racers. Drawn racers run 27.4 px to 160.0 px; the
  VISIBLE space between sprite and label is now one constant everywhere. Declutter drops measured as
  an A/B in one run: identical on all ten tracks and op counts identical to the digit, because every
  racer in a frame is drawn at one size so the change is a pure translation. Render moved on all ten,
  world unchanged (engine-reach said it was owed, so it was run).
- [RACE-NUMBERS-1.md](RACE-NUMBERS-1.md) — the racer wears a NUMBER on the track (at most three
  characters) and the standings list carries the number before the name. The draw cannot shift the
  race and the guarantee is structural: `assignRaceNumbers` takes no rng argument, builds its own
  generator and discards it. **The trap that would have caught a careful implementation:** an unseeded
  race runs off `Math.random` directly, so a "fall back to Math.random" numbering would consume from
  the race's own stream in exactly the case it thought was safe — the fallback is a constant, and a
  test asserts `Math.random` is never called. Proved three ways (world unchanged, engine-reach clear,
  and an independent generator lands where it would have). Render moved on all ten tracks as expected;
  the op counts went UP, because shorter labels collide less so MORE labels survive decluttering.
  Caught on the way: the harness knew nothing of `raceNumber` and would have gone straight back to
  measuring empty label boxes.
- [HARNESS-NAMES-1.md](HARNESS-NAMES-1.md) — the render harness never set `r.name`, so every label
  box in it was 8px of padding: it measured a geometry the game cannot produce. Fixed with the MIXED
  roster, by index, imported from the one home; render **re-minted deliberately** to
  `f2e170d17ccf84e9` as an INSTRUMENT change (world and camera unchanged, engine-reach says the diff
  cannot reach the engine). **The block's own proof did not come out as predicted and the report
  leads with that:** attribution was never broken — a one-track change moved one hash both before and
  after. What was broken is narrower, and the second probe found something new: with MIXED at 40
  racers every track genuinely overlaps, so the instrument now SATURATES for the class of rule it was
  fixed to measure. Two further harness blind spots named, including that `verify` does not run the
  render guard when the harness itself changes.
- [CLEANUP-BEFORE-NUMBERS-1.md](CLEANUP-BEFORE-NUMBERS-1.md) — salvage what lasts, then drop the
  rest. The four label branches land as history FIRST, then the two invisible pieces are salvaged
  (the countdown gets one home and its dead-but-live Dev control is removed; the label box gets one
  home), then the branches are archived as tags and deleted. The overlap trigger was dropped
  deliberately: exact, and out of a job once race numbers make its condition unreachable. Both
  fingerprints unchanged — asked of `engine-reach` rather than assumed, which said the world one was
  owed. Master afterwards: one open branch, `feat/min-racers-visible-5`.
- [ROLL-CALL-PAIRING-1.md](ROLL-CALL-PAIRING-1.md) — **NOT SHIPPED (recorded result).** A label
  centred on its racer only POINTS at it while it is about one racer wide; with realistic names it
  spans a handful and identifies none. That finding is why the race-number design exists, and it
  applies to any label wide enough. Measured: dimming everyone else still leaves 74-100% of labels
  ambiguous, and pairing is a LONG-NAME problem, not a crowded-formation one — a one-wave formation
  at 30 racers was 100% ambiguous.
- [START-SEQUENCE-1.md](START-SEQUENCE-1.md) — **ROLL CALL NOT SHIPPED (recorded result).** Waves of
  names during the countdown: 0 overlaps, 0 names missed, 86.5% of cases needing one wave. Its stage
  0 finding IS on master — the countdown was a three-way disagreement where only `countdownDurationMs`
  governed anything. Still open and deliberately not salvaged: the overlay counts from a hard-coded 3
  while the phase lasts 4000 ms, so "GO!" stands an extra second.
- [LABEL-SHRINK-1.md](LABEL-SHRINK-1.md) — **BUILT AND REJECTED AT THE PICTURE (recorded result).**
  It cleared every overlap at every field size and the owner judged the result unacceptable to look
  at — a rule can pass every number it was given and still be wrong. Two findings outlive it: the
  render-fingerprint harness draws NAMELESS racers and cannot see this class of change, and stability
  between adjacent field sizes cannot hold while the start grid is a staircase. Its label-box
  unification IS on master.
- [LABEL-STAGGER-1.md](LABEL-STAGGER-1.md) — **NEVER SHIPPED (recorded negative result).** A stagger
  CREATES as many overlaps as it removes: start rows are not monotonic in screen y, so shifting a
  whole row walks the collision into the next one. Four variants measured, none reaching zero.
- [QUICKTEST-NAMES-1.md](QUICKTEST-NAMES-1.md) — testing with realistic name lengths, and **the
  shrink rule does not survive it**. Every overlap number this project had measured was a statement
  about a 4-8 character roster. With realistic names (mean 19.4) the picture inverts: 3 affected
  tracks become **10 of 10**, the 0.6 legibility floor is hit on **9 of 10**, and **365 field sizes
  still overlap after the shrink has done everything it can** — headroom 0.096 -> 0.000. The numbers
  point at the roll-call-in-waves proposal, not at more shrink. QUICK_TEST_NAMES is byte-identical
  (world fingerprint `dc4647be0f55ebdb` unchanged, golden parity 14/14); LONG and MIXED are additional
  and selectable, defaulting to the original BY IDENTITY. Also found: the maximum name length has
  **three different answers** — 32 at the input, 100 at the server, and no limit at all in the
  renderer, where a 100-character name draws a box over half the frame wide.
  **it works**: zero overlaps at every field size on all ten tracks, zero formations touched that did
  not need it, floor never reached. The factor is closed-form from the formation's own geometry
  (0.896 garden-path / 0.805 mountainstreet / 0.696 river-run); smallest anywhere 0.696 against a
  0.6 floor, so **headroom is 0.096** — one denser racer type from needing proposal A. Two things to
  read before minting: requirement (f) is **NOT met** (26.1% size step between 72 and 73 racers,
  because the START GRID steps there, 3x24 -> 4x19 — every way of smoothing it breaks "only where
  necessary"); and proving rule (c) exposed that **the render fingerprint harness draws NAMELESS
  racers**, so the hash moves for all ten tracks while only three change in the browser. Rule (c)
  itself is proven byte-exact: with the shrink bypassed the branch reproduces master's combined AND
  per-track hashes exactly.
  not work**. The TRIGGER shipped and is exact — across all ten tracks at every field size it fires on
  0 formations with no overlap and misses 0 that have one — but the rule as specified could not be
  implemented: comparing row separation against the label's HEIGHT fires 153 times where nothing
  overlaps, because a label is a rectangle and two of them miss on either axis. The PLACEMENT did not
  ship: four variants measured (row parity at one and two box heights, greedy by screen order at two
  and six levels) and none reaches zero — it is not vertical room, six levels is no better than two.
  A whole-row stagger walks the collision into the next row and CREATES overlaps, proved on a probe.
  Render fingerprint deliberately UNCHANGED, which is the evidence that nothing moved. Found on the
  way: mountainstreet also overlaps (33 field sizes) — the first ten-track sweep; and the rule
  toggles on and off between adjacent racer counts, 17 times on mountainstreet.
- [NAME-LIMIT-1.md](NAME-LIMIT-1.md) — one player-name limit (32), enforced where names ENTER rather
  than by an input attribute. **His data is safe: 0 of 304 stored names exceed 32, longest is 22**,
  so nothing was migrated and nothing needed to be. One home in `shared/nameLimits.mjs` — at the repo
  root because the limit must match on both sides of an HTTP boundary and neither package can import
  from the other. Three entry points wired; the real hole was the player-group editor, whose
  comma-separated field had **no length guard at all**, leaving the server's 100 as the only defence.
  Over-length names are REJECTED with a visible reason naming the offenders, never silently trimmed.
  The renderer still has no guard and would draw a 100-character name ~750px wide — proposed, not
  built. A 32-character name measures ~283px realistically, 486px worst case, against the current
  roster's 55px mean.
- [DOC-ORDER-1.md](DOC-ORDER-1.md) — documentation a stranger could actually be handed. The evidence
  for his own suspicion that most documents were never asked for: twenty of fifty-three were the
  by-product of one work session and had had no substantive change since a bulk German-to-English
  translation pass in May — they are now in `docs/archive/`, whose first line says nothing there is
  current. A three-tier map (the project · how we work · history) replaces an index that listed 15 of
  51 documents. New: `docs/GLOSSARY.md`, which caught three words that each mean two unrelated things
  (corridor, band, pulk). The two-year test was run for real and **failed one of three questions** —
  the fixed points lived only in tier 2, so `PROJECT-PRINCIPLES.md` now owns them — and it failed on
  step ONE, because the README told a newcomer the wrong dev-server port, as did four other places
  including a live backlog recommendation. Six weakest spots named; BACKLOG/ROADMAP still half-own a
  subject and that is the bluntest of them.
- [START-FORMATION-1.md](START-FORMATION-1.md) — the start formation, from his eye test. Names now
  draw LAST, after every sprite, so no racer can cover one — render fingerprint moved (expected, the
  order is what it hashes), camera unchanged, world not run and not needed; his eye PASSED, so it was minted
  (render cf716cbdf37b2077) and merged as 81f9b908; return point `pre/start-formation`. The label overlap on river-run is NOT lateral crowding: every overlapping pair,
  on every track, at every racer count, is between neighbouring START ROWS, and the row gap follows
  the racer type's `displaySize`. Swept every count from 2 to the full grid on his instruction —
  river-run fails 56 of 99, the other three fail none. Also found: the start has NO framing rule,
  COUNTDOWN is absent from the six-state table. Four routes for the overlap, none implemented.
- [MERGE-AND-GUARD-1.md](MERGE-AND-GUARD-1.md) — merge what is ready, then the next one-truth target.
  CONFIG-TRUTH-1 and the owner's backup tool merged to master (merge commits, containment proved);
  the backup tool RUN and confirmed at its documented 247 files / 12.0 MB, `--minimal` still dropping
  exactly `sessions.sqlite`. Rebase merging disabled — merge commits are now the only way in. The
  fairness threshold gets one home in `docs/FAIRNESS.md` (19 restatements → 0). **The track-count
  check was built, run and ABANDONED as unbuildable** — the evidence is in the guard's header, and
  R11 now records that abandoning a guard is a legitimate outcome. Nine config claims found that
  CONFIG-TRUTH-1's narrower shape had missed. CI still owed: the Actions outage ran all evening,
  though the new `workflow_dispatch` hand crank does now create runs.
- [CONFIG-TRUTH-1.md](CONFIG-TRUTH-1.md) — the owner's values land, and documents stop stating
  numbers. 94 current config claims across 11 living documents → 0, enforced by
  `check-config-claims.mjs` in CI, the commit hook and verify; nine archives now declare themselves
  HISTORICAL. Squash merging disabled at repo level (rebase still on — his call).
  `minRacersVisible` 3 → 5 hit its stop rule: it moves the camera fingerprint AND the render one, so
  it sits unmerged and unminted on its own branch awaiting the ceremony and his eye. The
  `choreoOutcomeStart` premise verified three ways from history. CI on master still owed — the
  GitHub Actions outage ran all evening.
- [CLEAN-STATE-1.md](CLEAN-STATE-1.md) — merge, then one green master with no loose ends. The three
  ONE-TRUTH branches merged as merge commits (a squash would have destroyed the SHA a stamp names),
  three branches deleted, tracking-lag re-measured independently and reproducing cell for cell. A
  wrapper so an ad-hoc helper can prove its edit landed — and the line-ending trap its own sabotage
  found. A test that wrote the TRACKED SIM.md fixed at the cause, not with a retry. Lessons 205 and 206. Config contradictions: seven keys stated as current and wrong, five of them in one document —
  findings only, nothing changed. CI on master unproven: GitHub Actions outage.
- [ONE-TRUTH-2.md](ONE-TRUTH-2.md) — one home, references everywhere else. The owner’s rule:
  all 19 generated fingerprint copies DELETED, documents reference the record or say nothing. The
  containment guard ONE-TRUTH-1 discarded as unsound is now sound and built. Retries to zero, ten
  clean runs. Two silent traps made loud: a swallowed CLI flag and a write that did not land.
- [ONE-TRUTH-1.md](ONE-TRUTH-1.md) — one fact, one home. The three fingerprints got a single
  machine-readable record and 19 documented copies were machine-written and machine-checked.
  Superseded by ONE-TRUTH-2, which deleted all 19 copies instead. Also: the 20-run retry study that
  found the suite failing 3 runs in 10, and the generated engine-reach list in SIM.md.
- [NIGHT-TOOLS-1.md](NIGHT-TOOLS-1.md) — instrument truth. The retry ledger, check-index's second
  direction, the generated ceremony cost column, and the pixel and documentation audits below.
- [E-doc-audit.md](E-doc-audit.md) — the documentation audit from NIGHT-TOOLS-1 stage E.
- [D-pixel-audit.md](D-pixel-audit.md) — the pixel audit from NIGHT-TOOLS-1 stage D.
- [COMEBACK-QUICK-2.md](COMEBACK-QUICK-2.md) — **the same ten races at 55, 60, 65 and 70 percent**
  (2026-09-08). ★★ **FIRST: THE HOLD WAS NEVER HOLDING.** `racePlanner.js:805-808` pins a NON-HERO to
  1.0 before OUTCOME, and the hold override sat after that `continue` — under choreo OUTCOME begins at
  ~0.50, so the hold had no window at all. Traced: `trajectoryMult` 1.00 across the whole window while
  the racer drifted rank 27→1 and 4→35. **That invalidates QUICK-1's 0.50 column too** — its 10/10 was
  a racer who drew 3rd racing normally to 3rd. The brief said not to re-run 0.50 because it was "the
  one valid measurement"; that premise was false, so it was re-run with the rest. Fixed by deciding
  the hold ABOVE the pin (relaxes no limit — it changes only which rank the servo aims at); the racer
  now settles at 16–20 by 25–30% and stays. ★ **With a hold that holds, the shape reaches the TOP 5 at
  EVERY release point including 70%**: dirt-oval 9/10, 10/10, 9/10, 10/10, 9/10 and river-run 8/10,
  9/10, 8/10, 7/10, 10/10 at 0.50/0.55/0.60/0.65/0.70. Rank at release is now **13–22** against
  QUICK-1's 1–35, so the all-races and deep-only columns are all but identical. PINNED 31–45% on the
  closed track against 14–20% on the open one — the flat-versus-ramped brake showing through. Arm
  removed; world fingerprint unmoved, golden PASS. No recommendation, no release point picked.
- [COMEBACK-QUICK-1.md](COMEBACK-QUICK-1.md) — **a fast first look, and a correction to the two
  before it** (2026-09-08, ten races, two tracks). ★ **THE INSTRUMENT QUESTION, ANSWERED**: this and
  the two earlier comeback pieces run `raceDriver.mjs` → `raceCore.stepRacePhysics`, the engine
  RaceScreen itself renders through — and `sim-fairness.mjs:120` **imports and calls that same
  function**, so the two share ONE race loop (`DIVERGENCE-AUDIT.md` D-INIT/D-RUNOUT/D-NAME/D-ROWCOUNT
  all CLOSED). raceDriver runs the product's engine; only absolute band-reach is non-comparable to the
  record. A "the instruments differ" alarm raised here was **my misconfiguration** (no plan, no shared
  RNG) and is recorded as disproved. ★★ **THE CORRECTION: COMEBACK-DEF-1 and -2 read the finishing
  place from a sort that carried no order** — `finishTime` does not exist on those racers, so it fell
  through to sorting by `t`, which `advanceRacerT` clamps equal for every finisher. **Their finishing
  places are void, including "finishes 8th–15th" and "more time does not help".** ★ With the correct
  field AND the drawn place inside the top 5 (his actual requirement, not P1): **dirt-oval 10/10 in
  the top 5, river-run 8/10**; among races where he was genuinely deep at release, **10 of 10**. ★ **The
  mechanism is named with its address**: `brake` and `trajectoryMult` are two factors in the SAME
  product (`raceCore.js:625-627`, `raceStep.js:123-132`), so `speedBrakeFactor` 0.945 turns his +10%
  into +4% and `brakeMatchFactor` can cut it to the blocker's pace — measured, he is blocked while
  asking for 19–30% of the climb. The hold arm was removed; world fingerprint unmoved, golden PASS.
- [SIM-PINNED-1.md](SIM-PINNED-1.md) — **the small leftovers** (day chain 2026-09-08, piece 7).
  **(a)** The other seed field is still per-keystroke, and typing a short key into it IS destroyed
  (`A`→`""`, `ABC2`→`"2"`; only a PASTED whole key survives) — ★ **but the answer is LEAVE IT**: the
  Quick-Test path has no short-key resolver, so `resolveQuickTestSeed("ABC234")` returns
  `seed: null`. Removing the sanitiser would let a person type letters, see them stay, and get a
  silently wrong race. The brief's premise "no short-key path reads it" was false — the sanitiser is
  SHARED with the fixed field. **(b)** ★ **72 unconsumed exports, not 42** (scripts/ 55, server/ 17)
  — and **nothing was deleted**: the scanner over-matches on generic names, a name assembled from
  string fragments is unfindable, and several sit in `sim/observers/` which the world fingerprint
  reaches. The census is the deliverable; the deletions are not. **(c)** `DELETE
  /api/racers/:id/sprite` **still has no caller from any screen** — confirmed in five search forms;
  reported, not removed. **(d)** `sim-fairness.mjs` (6,195 lines, no test) now has **9 characterisation
  tests** pinning `runSingleRace` — both the main entry AND the longest function — by finishing order,
  times and duration. ★ **The sabotage took two goes and the first corrected the tests**: offsetting
  `makePRNG` reddened only its own test, proving `runSingleRace` rides on a DIFFERENT stream
  (`makeRaceRng`); the header now says so. A 0.1% `race_baseSpeed` change reddens all three. World
  fingerprint UNMOVED; `sim-fairness.mjs` itself untouched.
- [HARNESS-OUTCOME-1.md](HARNESS-OUTCOME-1.md) — **the harness camera is not the browser camera**
  (day chain 2026-09-08, piece 6). ★★ **STOPPED AT THE FORK: the camera fingerprint MOVED and
  NOTHING WAS MINTED — `docs/fingerprints.json` is untouched and the fix awaits his word.**
  `152cf295c4c9ff54` → **`75aef5cd474c54e5`**, **4 of 10 tracks** — city-circuit, dirt-oval,
  ice-track, space-sprint — exactly the four OUTCOME-WINDOW-1 predicted, re-established here by
  measuring both ways rather than carried over. The harness told the director the outcome window was
  permanently SHUT (`isOutcomePhase: false`); the browser derives it as
  `racePlanController.getPhase(...) === 'OUTCOME'` (`index.jsx:1492`/`:1271`). Six tracks agree
  anyway because the director's internal progress threshold opens the window at about the same
  moment; on four it does not. ★ **The premise needed correcting: it is TWO sites, not one** —
  `camera-fingerprint.mjs` does NOT use the shared driver and carried its own copy, so fixing the
  driver alone would have moved nothing. ★ **A THIRD site was deliberately left**:
  `render-fingerprint.mjs:584` still says `false`, so the render fingerprint is UNMOVED at
  `74946ddbeca517a9` and that instrument still measures the shut window — named, his to order.
  World, world-off and the golden races are all unmoved: the physics never hears this.
- [PROD-ARM-1.md](PROD-ARM-1.md) — **the harness can drive the production build now** (day chain
  2026-09-08, piece 4). Every browser proof this project has taken was taken on a Vite DEV server the
  owner does not use. ★ **What blocked a production arm was one line**: the dev arm hands the client
  its address as `VITE_API_URL` at BUILD time — and RUNTIME-API-URL-1 removed the need for it, so the
  arm needs no build-time variable and **one process instead of two** (the server serves API and
  client on one origin, so `RA_CLIENT_ORIGIN` is unnecessary too). **The production arm is simpler
  than the dev arm.** New `playwright.prod.config.js` + `e2e/prod-ports.js`; **no existing spec,
  helper or config was edited** — `e2e-env.js` already honoured `RA_E2E_*_PORT`, so that mechanism was
  reused and `auth.setup.js` needed no change. ★ **PROVED, not asserted**: the arm serves
  `assets/index-Dx9rj88y.js` with **no `/src/main.jsx`**, an address the SERVER injected
  (`{"apiBaseUrl":"http://localhost:4599"}`), and a build identity naming the commit — plus
  **15 specs passing in 25.0 s**. Not wired into `verify` or CI (no browsers there); the cost and the
  candidate homes, including a sub-minute raceless subset, are named rather than chosen.
- [INSTALL-READY-1.md](INSTALL-READY-1.md) — **what an install still needs, minus his decisions**
  (day chain 2026-09-08, piece 5). **(a)** `npm run configure` now GENERATES `RA_SESSION_SECRET` and
  `RA_BOOTSTRAP_TOKEN` — 32 random bytes each, into `docker-compose.override.yml`, **never printed**,
  and **never rolled if the install already has one** (pinned by two tests: rolling the session key
  would sign every user out). **(b)** The plaintext `dev-bootstrap-token-not-for-production` at
  `docker-compose.yml:21` is **GONE with no fallback** — a stranger running plain `docker compose up`
  got a working token whose value is in a public repo. ★ Named consequence: **his own override has no
  `RA_BOOTSTRAP_TOKEN`**, so his install can no longer run `auth/setup` — which costs him nothing, as
  that route creates the FIRST admin and his install has one. **(c)** `HEALTHCHECK` against the
  existing `/api/health` plus `restart: unless-stopped`; it probes with `node -e` because
  `node:20-alpine` has neither curl nor wget. ★ **(d) was ALREADY CLOSED and is reported, not
  changed**: `COPY --from=client dist/` already fails the build loudly (`"/dist": not found`, exit 1,
  tested), and the only path that starts-and-serves-nothing is one the owner deliberately made
  legitimate on 2026-09-06 — turning it into a refusal would contradict a recorded decision.
- [E2E-ONE-WORKER-1.md](E2E-ONE-WORKER-1.md) — **the browser suite was reporting failures it did not
  have** (day chain 2026-09-08, piece 3). ★ **14 failed / 108 passed at the default 7 workers; 1
  failed / 121 passed at one worker.** `fullyParallel: false` reads like a serial suite and is not
  one — it only serialises WITHIN a file, so seven spec files ran at once against **one** API, **one**
  team and **one** shared `storageState`. The fourteen were all config-and-state specs asserting on
  state another spec was writing; **the same five files re-run with `--workers=1` and nothing else
  changed: 66 passed, 0 failed.** ★ **The survivor is not the fix failing** — `garden-path-finishes`
  passes alone in **105.5 s of its 600 s budget**, so it is the known flake, now visible instead of
  buried. **Cost: 18.0 → 33.6 min (+87%), stated not hidden.** ★ **No set-up race was removed,
  because there were none of the expected kind**: the races that looked like set-up never wait for an
  ending at all (`race-identifier` abandons four), and every race that IS waited on is the spec's own
  evidence. The remaining lever is DURATION, not field size — `OPEN_TRACK_MIN_SECONDS = 10`
  (`durationModel.js:56`) — named with why it was not taken here.
- [SUITE-ENV-SPLIT-1.md](SUITE-ENV-SPLIT-1.md) — **the unit suite builds a browser it does not
  need** (day chain 2026-09-08, piece 2). Re-established off an ordinary `npm test`: 254 files,
  **environment 503.7 s against tests 211.2 s** — twice as long building browsers as running
  assertions. 69 files now carry `// @vitest-environment node`; **jsdom stays the default**, so a new
  test file is safe by construction. ★ **Membership was decided per file in TWO passes that both had
  to agree** — a TRANSITIVE static scan (a test whose *import* names `localStorage` stays), then
  running every candidate in BOTH environments and keeping only those with the **identical number of
  passing and skipped tests**. ★ **The sabotage shows why that second count is the real gate**:
  forcing `storage.test.js` into node gives **11 failed and 2 PASSED**, one of them literally named
  "an ABSENT key is not a failure" — green because `localStorage` is gone. A pass/fail check would
  have accepted it at 2/13. ★ **69, not the briefed 137** — the transitive rule is stricter, which is
  the brief's own "if it is not clear, it stays"; 189 s of environment remains in the other 184 files
  and is named as an opportunity, not guessed at. **232.2 s → 172.0 s (−26%), all 4630 tests still
  pass.** `maxWorkers: 4` untouched.
- [COMEBACK-DEF-1.md](COMEBACK-DEF-1.md) — **the owner's comebacker: is it possible, and is it
  fair?** (day chain 2026-09-08, piece 1; sweep, ran alone). ★ **THE SHAPE IS NOT POSSIBLE WITHIN THE
  EXISTING LIMITS.** The tempo clamp is `maxMult 1.10 / minMult 0.85` (`racePlanner.js:98-99`,
  enforced `:891`) — at most **+10%** of a racer's own base speed. A racer who **drew P1** and is held
  at rank ~16 until 70% finishes **8th–15th** (30 races/track, field 40, all 10 tracks), while already
  **pinned at the ceiling for 23–40% of the climb**: he is clamped for two-fifths of it and still does
  not arrive. ★ **The arithmetic was optimistic by 7–14 places** — it assumes the field is passive,
  and it is not. ★ **"Not every race needs one" DOES NOT HOLD: 0 of 200 races had zero comebackers**
  (mean 1.5–2.0). ★ **Field size: every track allows ≥20** (72 on searound to 1092), so the shape is
  expressible everywhere — but "rank 15–20" is the BACK of a 20-field and mid-field at 40, which is
  one phrase describing two different races; **his gap to close, no fallback invented**. ★ **Fairness:
  the rest of the field is unharmed** (band-reach −1.6 to +3.7 pp, up on six tracks); the cost lands
  on the held racer alone (16.7–50.0% against ~45%). ★ **The Holm gate is NOT answered and says so** —
  wrong instrument, and the SHIPPED control arm already fails whole-table χ² on 8 of 10 tracks here.
  The temporary arm was removed; world fingerprint unmoved, golden races pass, nothing minted.
- [MORNING-2026-09-07.md](MORNING-2026-09-07.md) — **the morning sheet for the 2026-09-07 night chain**: DONE / RUNNING / OPEN / NEEDS HIS WORD, rewritten after every piece so it is true at whatever moment the chain was interrupted.
- [CLIENT-BUILD-VERIFIED-1.md](CLIENT-BUILD-VERIFIED-1.md) — **nothing built the client** (night
  chain 2026-09-07, piece 2). Re-established at source: neither `verify` nor `ci.yml` contained a
  single `vite build` or `npm run build`, and `client/eslint.config.js` carries **no import plugin**,
  so no rule it runs resolves a specifier. New `scripts/check-client-build.mjs` builds the client and
  then runs the bundle-address audit on what it just built. **The declaration is derived** — `client/`
  because that is Vite's root, minus `client/e2e/` which is never bundled — so a client change selects
  it and a documentation change does not. ★ **`audit-bundle-address.mjs` is wired as a STEP of the
  build guard, not as its own routed guard**: `verify` runs guards 14-at-once, so a separate audit
  could read `client/dist` mid-write — a race that would fail for no defect. ★ **Sabotage (a) is the
  whole argument**: an import of a name that does not exist leaves **ESLint at exit 0** and takes the
  **build to exit 1** (`[MISSING_EXPORT]`). ★ **Sabotage (b) did not go red on the first try** — an
  UNUSED baked address is tree-shaken out and never reaches the package; baking it into the live
  fallback reddened the audit. Measured cost: **~2.0 s, 0.55% of a run**. `ci.yml` untouched.
- [ONE-HOME-RACE-PARAMS-1.md](ONE-HOME-RACE-PARAMS-1.md) — **the race-params derivation gets one
  home** (night chain 2026-09-07, piece 1; `night/2026-09-07` off `fe4e111c`, **unmerged**).
  ★ **The premise did not survive re-verification: the derivation was mirrored THIRTEEN times, not
  twice** — established by searching for the derivation's SHAPE (`computeRacerLayout(...).spriteSize`
  beside `computeBodyNarrowRef(Math.min(285, ...))`), 136 occurrences across 34 files, each opened
  and classified. ★ **And the copies were not copies**: the browser guards on `autoScale.enabled` and
  a `displaySize` override, every harness derives unconditionally, and the two agree only because a
  default happens to be `true`. New `client/src/modules/raceParams.js` holds the guarded form;
  **8 mirrors deleted, 0 added**, including all three the brief named plus the golden path and three
  fingerprint instruments. **Six full mirrors remain and are named**, `sim-fairness.mjs` among them
  (piece 9 owns it). **All four fingerprints UNMOVED, nothing minted**; golden races PASS.
  ★ **The sabotage came back GREEN first, and that was the finding** — the golden path was still a
  mirror, so it could not see the extraction; after converting it, both golden races moved and the
  check exited 1. ★ Also named: `engine-reach` calls all ten paths "outside the hull", yet sabotaging
  this module moved both golden races — the hull is narrower than "can change how a race comes out".

- [GAP-BRAKE-SWEEP-1.md](GAP-BRAKE-SWEEP-1.md) — **the gap brake at the owner's settings, ten tracks
  x 30 races**: a fallback everywhere (0.69%–6.41% of in-window leader frames), and the OFF arm shows
  it adds no abruptness the race did not already have. It barely moved the worst gaps, because 30–53%
  of races per track peak outside its window.
- [GAP-BRAKE-WINDOW-1.md](GAP-BRAKE-WINDOW-1.md) — **the largest lead from the window start to the
  line**: RE-RACED, because the earlier sweep kept only whole-race maxima and its in-window figure
  existed on the ON arm alone. At that point the owner's number had **not improved at all** — pooled
  median and p90 unchanged, net +121.2 px in the wrong direction across the races the brake fired in.
- [GAP-BRAKE-PARADOX-1.md](GAP-BRAKE-PARADOX-1.md) — **a braked leader cannot be faster, so which
  premise is false**: P1. The command reached the TARGET and never reached the SPEED, because
  `_setTarget` restarted the 1000 ms ease on every move above its epsilon and `easeInOutCubic` is
  4t³ near zero. Commanded below 1.0 on 592 of 592 braked steps; held ABOVE 1.0 on 592 of 592.
  ★ It also corrected this author: the first instrument sampled render frames, not physics steps.

- [GAP-BRAKE-ARRIVAL-1.md](GAP-BRAKE-ARRIVAL-1.md) — **make the command arrive, then measure it**:
  the fix is the OMISSION of a restart, not a new mechanism — while the brake is the binding
  constraint the target moves and the ease's clock is left alone, so it runs to completion. `held −
  target` 0.141085 → **0.000000**; the leader advanced MORE on 503 of 562 braked steps before, **0 of
  513** after on ice-track. Across ten tracks the 0.600→finish maximum falls on **8 tracks, rises on
  none**, pooled worst race 244.4 → **216.6 px**; 33 races better, 1 worse. ★ That one is the first
  genuine HAND-OVER found — space-sprint seed 2, holder 20 → 18. Still not abrupt: 0 of 10 tracks
  more abrupt than the servo already is. ★ A false green was found and fixed in this block's own
  test, and `check-index` caught three earlier reports this author never indexed.

- [GAP-BRAKE-HANDOVER-1.md](GAP-BRAKE-HANDOVER-1.md) — **why the new leader was not braked**: (B),
  and only (B). Racer 18 led 165 steps inside the window and his gap never reached the allowance —
  biggest reachable lead **95.8 px against 124**; it first crossed 124 at progress **0.966, past the
  0.95 window end**, and he led 176 more steps out there up to 181.1 px. ★ NO LATCH: 0 of 326 firing
  steps acted on a non-leader, and after the hand-over the brake selected 18 on **341 of 341** steps.
  ★ It never pulled on him at all, so strength was never in question. The wider lead is racer 20
  having been SLOWED (−21.6 px) rather than 18 having sped up (+0.9 px), and the same racer leads at
  the end on both arms. Across 300 pairs this happens in **1 (0.3%)** — a single case, not a pattern.

- [SERVO-NARROW-SHIP-1.md](SERVO-NARROW-SHIP-1.md) — ★ **ITS PARITY FINDING IS RETRACTED by
  [PARITY-AGE-1](PARITY-AGE-1.md); read that first.** — **V1 is in the shipped source on this branch,
  and it BREAKS BROWSER/SIM PARITY.** ★★ A real defect, not a moved input: the two arms genuinely
  disagree on 2 of 3 golden seeds (seed 1 `1ba41a20` vs `836a46e0`; seed 42 `5ba78503` vs
  `f4cce0cb`; seed 7 matches). First divergence at **physicsTs 55000, max |dt| 2.894e-3** — small,
  late and growing, the signature of amplified round-off. **Two causes it cannot separate and does
  not choose between**: the 0.001 epsilon was QUANTIZING AWAY a pre-existing sub-epsilon difference
  which V1 now exposes (latent and older than V1), or V1 introduces a new one. Both arms call the
  same `stepRacePhysics`, so there is no un-mirrored mechanics change to repair. ★ `verify` 19
  PASS / 6 FAIL, every failure addressed: four fingerprints, one golden race (`closed-garden-path-12`,
  Flash −0.256 s) surfacing in two guards — all **(a)** moved inputs — and the parity break **(b)**.
  Nothing minted, no golden race re-recorded. ★ The new test's fixture **failed to separate its own
  sabotage on the way in** (it picked a racer pinned at 0.8503 against a 0.85 floor, the same clamp
  hazard SERVO-FAULT-1 measured); corrected to a fifth-of-a-rank margin and all three sabotages now
  turn their own named test red. ★ Race shape: lead changes unchanged, but the winning margin falls
  16% and races won clear drop 39 → 24 of 300 — **more contested at the line**. ★ **V1 has no key
  and cannot be switched off in the dev screen**, and **no byte-identical control race exists**
  (0 of 300; 190 of 300 change winner).

- [PARITY-AGE-1.md](PARITY-AGE-1.md) — **neither (A) nor (B): V1 alone keeps parity, and the crack is
  the SIM's blindness to the gap brake.** ★★ **Retracts SERVO-NARROW-SHIP-1's (b) finding.** With the
  shipped defaults (brake OFF) V1 keeps byte-parity exactly (both arms `836a46e0`); the three
  `goldenRealArm.test.js` failures are all on **line 57, the pinned winner**, not the hash — category
  (a). ★ **(A) excluded twice**: on the pre-V1 tree every traced quantity is bit-identical across
  **81,529 / 79,270 / 81,992** servo-write records **including `rawTarget`, the command before the
  epsilon** — there is nothing for a quantizer to hide; and driving `TARGET_EPSILON` to **0** keeps the
  arms in exact agreement on all three seeds (the race moves, both arms move together). ★ The real
  cause reproduces exactly (`1ba41a20` vs `836a46e0`) only with **brake ON + V1 ON**: the sim's
  `createRacePlan` (sim-fairness.mjs:4436) passes **no `pathLengthPx`** and the file contains
  `gapBrake` **zero times**, so the brake returns at racePlanner.js:886 before reading anything.
  Pre-V1 the brake's command never arrived, so the asymmetry had no consequence; V1 makes it arrive.
  ★ **The browser arm is right** — the sim silently omits a shipped mechanism. ★ The golden fixtures
  are NOT compromised: they are recorded with the brake off, where the arms agree bit-for-bit. ★ The
  asymmetry is as old as the brake (2026-09-14) and **has never reached master** (`gapBrake` 0 times
  there). The `0.001` literal dates to 2026-05-20 (`596a1b29`) with **no reason on record**.

- [BLIND-SITE-1.md](BLIND-SITE-1.md) — **five harnesses were racing a world no player sees; all five
  closed, and the browser/sim parity break with them.** ★ The blindness is entirely in the
  PLAN-CONFIG layer: all 11 `createRaceFromIdentity` call sites already passed all 19 inputs, but
  five plan-config builders omitted the gap brake's four keys and `trajectoryTransitionDuration`
  (four also `pathLengthPx`), so `_computeGapLeaderBrake` returned at racePlanner.js:886 and the
  mechanism could not run at all. ★★ **BOTH arms of the parity guard were blind** —
  `browserPlanConfig` at goldenRunner.mjs:322 as well as `simPlanConfig` at :379 — which is why the
  guard could not report it: the two agreed with each other and disagreed with the real browser core.
  Corrects PARITY-CLOSE-1, which named `simPlanConfig` as the site. ★★ **The two diags under
  scripts/diag/ ran a PRE-COMBO15 world** (chaosSteer/bandBias ship ON) — every order
  acceptance-orders.mjs ever printed is from a race no player runs. ★ **Parity now CLOSED**: with the
  brake on, real/sim/browser all return `1ba41a20` (seed 1) and `5ba78503` (seed 42), the real browser
  core's values; before, sim and browser-twin returned their brake-OFF hashes unchanged, which is the
  defect in one line. ★ Inert first: **300/300 races byte-identical**, 6/6 golden hashes, 4/4
  fingerprints. ★ Guarded by `planConfigMirror.test.js`, **7 sabotages / 5 sites / 7 caught**, green
  either side of each; its own "did the extractor find anything" assertion caught the extractor
  reading a function body and returning an empty key set. ★★★ **THE SIXTH SITE: V1 HAD NO KEY.**
  Added `servoNoiseBlindEnabled: false` rather than reverting, because reverting would answer the
  owner's open question. **With it off all four fingerprints are BACK TO THE RECORD** (world
  `b35cf477c09a1116`, world-off `19ccb497041a0dae`, camera `3df640a42e934312`, render
  `6a84085e79535dd6`) — **there is nothing to mint.**

- [BRAKE-WINDOW-2.md](BRAKE-WINDOW-2.md) — **200 ms is better on 10 of 10 tracks and costs nothing a
  viewer can see; 1000 ms is still what I would put in front of him, because 200 is a number with no
  home.** Three arms, 300 races each, his settings, **V1 OFF**. Pooled worst race **244.4 → 227.6
  (1000 ms) → 208.3 px (200 ms)** — reproducing BRAKE-WINDOW-1's headline exactly from an
  independently written harness. Per race against brake OFF: 1000 ms better on 40 / worse on 1;
  **200 ms better on 56 / worse on 0.** ★★ **The median is unchanged on all three arms (81.4 px)** —
  the brake does not touch the ordinary race, its whole effect is in the tail. ★★ **A viewer sees
  nothing**: the largest single-step multiplier move (0.011762) and the largest one-frame speed change
  (206.62 px/s) are **identical on all three arms and on all ten tracks** — the brake ALONE reaches
  1.000x where the V1 pair reached 7.6x (BRAKE-JERK-1). **The danger was never the brake.** ★ It
  COMMANDS in 137/300 races and is OBEYED in 59-66/300, because `Math.min` at racePlanner.js:1424
  often finds the leader's own servo already pulling harder — a fallback, not a governor. ★ The cost
  of the shorter window is direction changes 0.29 → 0.44 per second (+52%). ★ The window is DERIVED
  from `trajectoryTransitionDuration` and has **no config key**, so 200 ms cannot be run from the dev
  screen and shipping it would need a key, a control, a rule and a default.

- [BRAKE-FAIRNESS-2.md](BRAKE-FAIRNESS-2.md) — **the seeded fairness run at the new defaults: CLEAR,
  at two seeds, with the one flagged row failing on BOTH arms.** `sim-fairness.mjs` unmodified, seeds
  **12345 and 777** (both above zero, which is the point — see FAIRNESS-SEED-1), two arms differing
  only in `gapBrakeEnabled`, both on the BRANCH code because master carries no brake keys at all.
  ★★ **THE N IS SHORT AND SAID SO**: `--races=40` = 120 races/track pooled, 1,200 per arm-seed, 4,800
  total, against a pinned 300/track — the pinned N projected to **nine hours, measured** (583 s per job
  idle, ~5x worse under load). Power is lost, validity is not: both arms run at the same N and seed.
  **Not the pinned gate.** ★★★ **Decision rule: no row fails on the new defaults alone at either
  seed.** Seed 12345 flags luger-hill 30 s on BOTH arms (off p=0.000719, on p=0.000163) — pre-existing;
  seed 777 flags nothing on either, and the new-defaults arm has FEWER raw p<0.05 rows than brake-off
  (0 against 2). Band reach identical to within half a point. ★ **The flagged row shown side by side**:
  average rank agrees to within 0.05 on every start row and exactly ONE race moves — the brake does not
  create the luger-hill rear bias and barely touches it. ★ **The brake was exercised**: 63,579 commands
  on 544,477 calls, 100% enabled, from a tally in a probe copy. ★ Racer type is confounded with track
  by the methodology and the report says so rather than implying otherwise.

- [BRAKE-SHIP-1.md](BRAKE-SHIP-1.md) — **the owner's four values are the shipped defaults, and the
  shipped path reproduces the measured arm exactly.** `gapBrakeEnabled` false→true, allowance 90→56 px,
  authority 0.1→0.13, window end 0.95→0.97; V1 stays false. ★★ **THE DECISION RULE PASSES: 300 of 300
  races byte-identical between the shipped default and the 56/13/0.97 override arm** — the override
  and the default are the same thing. Worst lead 244.4 → 187.5 px, >124 px late gaps **24 → 8 of 300**,
  contested 129 → 125, winner changes 57, byte-identical 141. ★ **`verify` 22 PASS / 3 FAIL, all three
  category (a)** — the world, camera and render fingerprints, which moved because the default
  legitimately moved. **No (b).** All four fingerprint values reported against the record; **nothing
  minted**. ★★ **Golden races PASS and nothing was re-recorded**, by design: the guard's own text at
  check-golden-races.mjs:58 says every input is pinned in the fixture so a change to defaults.js
  cannot move them. ★ Two dev-screen strings claimed "OFF is the shipped state" and one still
  described the RETIRED size law ("ramps to full at twice it"); both corrected. ★ **Two test fixtures
  failed for their own reason and were fixed rather than the assertions weakened**: the px→t→px round
  trip landed 5e-13 OVER 56 px (under 90), firing the gate a test exists to prove closed; and the
  growth profile stepped by an absolute 0.6 px where the law reads dGap/allowance, so a tighter
  allowance saturated the integrator in 148 steps instead of 200. 19/19 green, **5 of 5 sabotages
  caught**.

- [WINDOW-END-1.md](WINDOW-END-1.md) — **a later window end DOES close the races that matter, and the
  finish does not pay for it.** Five arms (brake off, end 0.95/0.96/0.97/0.98) at his 56 px / 13%,
  V1 OFF, **300 races each, 1,500 total**; noise floor **exactly zero** (239 of 239 quiet races
  byte-identical). ★★★ **The >124 px late-gap count — every one of which is a win for the racer
  holding it — goes 24 (shipped) → 12 (0.95) → 10 → 8 → 7 (0.98), a 71% reduction**, and it is the
  ONLY column that moves: >56 px is flat at 106 across all braked arms and >90 px moves by three races
  in total. ★★ **The feared cost at the finish does not appear**: contested finishes go 129 shipped →
  124 at 0.95 and back UP to 126 at 0.98, and the brake is still pulling at the line in **0 of 300
  races at every value** — `raceProgress` is leaderT/finishT (raceCore.js:577) so the winner crosses
  at 1.0 and every window end has already released. ★ **The real cost is of a different kind**: full
  13%-authority releases inside the run-in rise 115 → 141, which is invisible today (**all arms
  1.000x on both abruptness measures**, because `_setTarget` restarts the ease, racePlanner.js:733-739)
  and is **exactly the 7.6x jump if V1 is ever switched on** — so a later window makes the brake MORE
  dependent on V1 staying off. ★ **dirt-oval is worse with the brake at every window end** (shipped 0,
  braked 2–3) and searound is barely helped. ★ On his own race, ice-track seed 3, **all four window
  ends are identical** — the brake finishes at 0.9434. ★ The measurement points at **0.97** (12 → 8,
  one contested finish BETTER than 0.95, 16 late releases against 0.98's 26) and the value is his.
  ★ Four of four fingerprints on the record; `verify` has no failures to classify because the task
  changed no source at all.

- [LATE-GAP-1.md](LATE-GAP-1.md) — **38% of races open a gap past his allowance after 0.95, the leader
  wins 96% of them, and two thirds of those gaps were already open when the brake let go.** The grid
  counted WHERE the whole-race peak sits; this counts how BIG the gap is in the segment 0.95 → the
  line, which is the owner's actual question. N = 300 races per arm, **re-raced** because the grid's
  raw output was deleted in the previous chain's sweep (said plainly; no recomputed and re-raced
  numbers are mixed, and a repeat cell is byte-identical). ★★★ **A late gap above 124 px is a
  GUARANTEED win — 36 of 36 across both arms, no exceptions — and the brake HALVES how often it
  happens, 24 races to 12.** ★ But at 56 px and 90 px it changes almost nothing (114→106, 48→47):
  **the brake reaches the big late gaps and not the ordinary ones.** ★ Step 3 separates "a gap opens"
  from "a racer escapes and wins": the leader of that gap wins **95.6% / 97.2%**, and the brake
  slightly HURTS here — fewer contested finishes among these races (13.2% → 7.5%). ★ It is worse on
  **four tracks of ten**, and on dirt-oval produces the brake arm's largest late gap (170.1 px against
  shipped's 116.3). ★★ **Step 4, a lookup and not a sweep**: 64% of these gaps are already over 56 px
  within 0.002 of the window end — **the "late gap" is mostly carry-over the brake was holding and
  released**, so a window end of 0.952 would already cover two thirds. Reach at 0.96/0.97/0.98/0.99 is
  70/75/83/93% and **has no knee**; no value is singled out and none is recommended. Late gap peaks at
  progress ≈0.987; worst is 191.1 px = **0.849 canvas widths** at the settled LEADER_ZOOM of 225.

- [BRAKE-DEEP-1.md](BRAKE-DEEP-1.md) — **56 px / 13% at ten times the sample: it does NOT reduce the
  escape, and it cuts the worst lead nearly in half.** N = **3,000 paired races per arm** (10 tracks x
  seeds 1–300), V1 OFF. ★★ **The control passed first**: the N=30 grid seeds re-run inside the N=300
  set are **300/300 byte-identical**, so the measuring track did not move and the grid stands.
  ★★★ **The escape effect COLLAPSES at the larger N**: 317/3000 shipped against 313/3000, **43 fixed,
  39 caused, net +4, McNemar p = 0.7407** — where the same cell showed +6 at p = 0.146 on 300 races.
  **The larger sample removed the apparent effect rather than confirming it.** ★★ **What it does buy**:
  largest lead to the window end **492.7 → 258.5 px (−48%)**, p90 170.8 → 130.4 (−24%), and at this N
  the lead to the FINISH falls too, 492.7 → 306.2 (−38%) — which the N=300 grid did not show, so that
  figure must not be quoted from the grid. The median race is barely touched (90.1 → 87.3 px).
  ★ **Cost**: both abruptness measures identical to six decimals (1.000x); contested finishes −1.3
  points; lead changes and distinct leaders unmoved. ★ **No trustworthy fairness verdict exists** for
  this pair or for shipped — see [FAIRNESS-SEED-1](FAIRNESS-SEED-1.md). ★ Tonight changed **no source
  file**; all four fingerprints measure the record with the key OFF.

- [BRAKE-FAIRNESS-1.md](BRAKE-FAIRNESS-1.md) — **the fairness run the gap brake had never had, at the
  FULL PINNED N, and the instrument's own verdict is the same on both arms: FAIR.**
  `scripts/sim-fairness.mjs` UNMODIFIED, 10 tracks x 100 races x 3 distance variants = **300 races per
  track pooled, 3,000 races per arm, 6,000 in total**; each track its own `defaultRacerTypeId` read
  from the seeds. Brake at his settings, **V1 OFF in both arms**, so this measures the brake ALONE.
  ★★ **Both arms clear the project's gate and by the same margin**: band reach ≥ 70% on 10/10
  (mean 89.3% shipped against 89.2% with the brake, worst track 86.0 vs 86.1), and **0 Holm-flagged
  start-row rows of 30 on each**. Band reach moves by at most 0.9 points on any track, up on five and
  down on five. ★ **The raw p<0.05 rows are not findings and the report says so**: 1 on the shipped
  arm (luger-hill 60s, p=0.031) against 2 on the brake arm, where 30 comparisons at alpha 0.05 expect
  about 1.5 — none clears the Holm bar of 0.00167, and the shipped arm has one too. ★ **The brake was
  proven to have acted**, not assumed: all **30 of 30** combinations produced a different start-row
  outcome between the arms, where before BLIND-SITE-1 they were identical because the instrument could
  not see the brake at all. ★ World labelled ASSUMED-DEFAULTS / PROVISIONAL, as the instrument labels
  it — no `--config`, the owner's store was not opened. ★ Racer type and track are confounded by the
  methodology (each track runs only its own default type) and the report says that rather than
  implying otherwise.

- [FAIRNESS-SEED-1.md](FAIRNESS-SEED-1.md) — **★★ the fairness instrument has been running UNSEEDED,
  and its start-row verdict is a single draw.** `scripts/sim-fairness.mjs` defaults to `--seed=0`,
  which its own header at :343 defines as `Math.random()`, "exploration only", and which it PRINTS on
  every run at :4206 as `Seed: 0 (Math.random, Exploration)`. ★★★ **Three runs of the SAME SHIPPED
  configuration, same track, nothing changed, produced 0, 0 and TWO Holm-flagged start-row rows** —
  p-values swinging from 0.42 to 0.00002. **The shipped game both passes and fails the project's
  fairness gate depending on the run.** ★ Two runs at `--seed=12345` are bit-identical in every field,
  so a positive seed fixes it completely: one flag. ★ **RETRACTS this chain's own finding** that
  56 px / 13% fails the gate on one Holm-flagged row — that row is inside what shipped produces by
  itself — and **qualifies [BRAKE-FAIRNESS-1](BRAKE-FAIRNESS-1.md)'s "0 Holm-flagged on both arms"**,
  which was also unseeded. Band reach was stable across repeats (89–90%) and survives; the start-row
  chi-squared is the fragile statistic. ★ Named but not built: pass a seed to every gate run and
  record it; a one-seed gate is still one draw; the unseeded default is the trap.

- [BRAKE-GRID-1.md](BRAKE-GRID-1.md) — **twenty settings, and NOT ONE reduces the escape: the brake
  delays the runaway past its own window instead of preventing it.** 5 allowances (40/56/70/90/124 px)
  x 4 authorities (8/10/13/15%), 300 paired races per cell, 6,300 races; V1 OFF throughout.
  ★ **The ceiling was established at the source first**: `minMult: 0.85` at racePlanner.js:103, so the
  engine's own maximum braking is **15%, exactly as the owner recalled** — no value dropped.
  ★★ **The noise floor is EXACTLY ZERO**: 2,275 of 2,275 quiet races reproduce SHIPPED to the
  millisecond. ★★★ **McNemar on the paired escape counts: every one of the 20 cells is NOT
  DISTINGUISHABLE from shipped, every p ≥ 0.077** — and the brake CAUSES escapes as well as fixing
  them (up to 8 per cell), because slowing the leader reshuffles who leads. ★★ **THE MECHANISM,
  measured**: the max lead to 0.95 falls up to 34% (244.4 → 160.2) while the max lead **to the finish
  does not fall at all** (279.6 unchanged on 13 of 20 cells), and the gap between the two GROWS with
  braking strength (35.2 → 114.0 px). **61.3% of shipped races already peak after 0.95; braking
  raises that to 69–73%.** The lever that would reach it is `gapBrakeWindowEnd` — his value, and
  deliberately not searched. ★ **Monotony is harmed by NO cell**: lead changes 40 and distinct leaders
  37 on every cell including shipped; the leader's hold actually FALLS with braking. ★ But at 40 px
  the brake commands in 289/300 races with **100% of its work on gaps below 90 px** — his first
  failure mode in words, which the monotony metrics do not catch, and the report says so. ★ 19 of 20
  cells move neither abruptness measure; **40 px / 15% is the sole exception at 1.039x**.
  ★ Recommendation: **56 px / 13%** — his own eye's pair — as the best trade, **explicitly labelled as
  NOT clearing goal A**, chosen by his own rule that indistinguishable cells go to the one that brakes
  less.

- [BRAKE-JERK-1.md](BRAKE-JERK-1.md) — **why V1 and the gap brake jerk together: ESTABLISHED, with
  three corrections — and ★★ the jerk is NOT VISIBLE.** The largest move reproduces to the digit
  (searound seed 26 step 3780, **0.089471**), as does the shipped baseline (med 0.011722 / p90
  0.011762 / max 0.011762, N=300), by an independently written instrument. ★ **RELEASE only, never
  engage**: 0 of **333** engagements on either servo exceeds the shipped maximum, because the entry
  seed is proportional to the gap's excess over the allowance (racePlanner.js:933) so engaging is
  continuous by design. ★ **The cause is the restart DECISION, not the stale clock** — the clock was
  already stale at 59.3% of brake transitions BEFORE V1 (N=378). ★★ **The invariant**: at every brake
  transition the shipped setter either restarts the ease or moves the target by at most
  TARGET_EPSILON — **0 violations in 378**, including releases whose target moved 0.0338 and still
  moved the multiplier by exactly 0.00000000. **V1 breaks it: 17 of 288.** The owner is
  `_setTargetNoiseBlind`, whose write at **racePlanner.js:786 is OUTSIDE the restart gate at :780**,
  and the gate tests `detTarget` (racePlanner.js:1446) — the servo expression alone, **which does not
  contain the brake**. `_retargetInFlight` is EXONERATED. ★ The trigger is the **0.95 window end**
  (racePlanner.js:892-895), not the gap closing — the gap was still 166 px against a 90 px allowance.
  ★★ **B4 corrects my own framing**: the 7.6x is a ratio of MULTIPLIER moves, and the multiplier is
  one factor of a product (raceCore.js:698). In world px/s the jump is **+16.35 (+9.8%)**, which the
  shipped game matches or beats on **1 racer-step in 139** (372,716 of **51,943,283** sustained
  7-frame windows) — and on searound it is **below that track's own p99 (24.46)** and 9.3x smaller
  than its max (151.53). The game already steps speed instantly by +4.0% (drafting, raceCore.js:669)
  and −5.5% (avoidance, :676-678), **523,688 times in 300 races**. ★ NOT claimed: exposure (it lands
  on the LEADER at 95%, where the camera looks) and that an eye agrees with a percentile.

- [PARITY-CLOSE-1.md](PARITY-CLOSE-1.md) — **`pathLengthPx` now reaches the sim's plan and is provably
  inert, but it does NOT close the parity break, because there are TWO blind sites and this is not the
  one the guards use.** ★ **A2 passed completely**: 300/300 races byte-identical across 10 tracks x
  seeds 1-30 against a reference worktree, **6/6 golden hashes unmoved** both arms, and **all four
  fingerprints unmoved** (world `0c83ed775f93f21f`, world-off `31339297edb48ede`, camera
  `5aa59d7473823afe`, render `caa3fee8ad7f2280`) — the world fingerprint spawns `sim-fairness.mjs`, so
  it exercises the changed line directly. **Nothing minted.** ★ **A1 provably works**: a tally inside
  `_computeGapLeaderBrake` during a real sim run reads **0 of 8,511 calls carrying `pathLengthPx`
  without the change and 8,499 of 8,499 with it** — 0% to 100%, exact. ★ **And the brake still never
  fires there** (`enabled=0`, `FIRED=0`): the sim's plan config carries no `gapBrakeEnabled` either,
  and adding one was out of scope. ★★ **The parity hashes do not move at all**: the guards' sim arm
  builds its plan from `simPlanConfig` at **goldenRunner.mjs:766**, a SECOND site that carries neither
  `pathLengthPx` nor any `gapBrake` key (`gapBrake` appears **0 times in the whole file**), so with
  brake+V1 on the arms still read `1ba41a20` vs `836a46e0` (seed 1) and `5ba78503` vs `f4cce0cb`
  (seed 42). **Corrects PARITY-AGE-1's one-sentence fix**, which named sim-fairness.mjs:4436 as *the*
  site when it is one of two. ★ `verify` 20 PASS / 6 FAIL, **all six category (a)** and all six
  already present before the change.

- [PICK-WINNER-1.md](PICK-WINNER-1.md) — **the brake still contributes with the servo repaired, but
  V1 and the brake TOGETHER break the abruptness rule.** Four arms, N=300 each, all proved inert when
  off (10/10, brake OFF and ON). ★ **The brake still does work the servo does not**: against V1 alone
  it takes another **−17.1 px** (1000 ms) / **−23.5 px** (200 ms) off the worst in-window race,
  better on 39/48 races and **worse on 0** (t = −3.78 / −4.45). It fires in 105/300 with the servo
  repaired against 137/300 without — less work, not no work. ★★ **But the combined arms cost 7.6x and
  7.1x the largest single-step multiplier move, where V1 alone costs 1.008x and the brake alone
  costs nothing.** Mechanism named: V1 makes the held value track the target exactly, so the brake's
  engage/release discontinuity (its whole 10% ceiling) lands **undamped in one 16 ms step** — V1
  removes the churn that was accidentally smoothing the brake's edges. **The two are safe apart and
  unsafe together; only a combined arm could have shown it.** ★ **No arm clears the bar**, all three
  failing on visibility alone; the closest is **ARM 1 (V1, brake OFF) at 1.008x**, taken into Piece 3
  labelled as not clearing. ★ The pooled maximum hides a mixed picture — ARM 1 is **worse than today
  on four tracks**, mountainstreet by +45.8 px. Race shape: lead changes unchanged, but the winning
  margin falls 16% and races won clear drop 39 → 24 of 300 — **more contested at the line**.

- [BRAKE-WINDOW-1.md](BRAKE-WINDOW-1.md) — **200 ms wins on all ten tracks for nothing, and the
  fairness instrument cannot see the brake at all.** At his settings the 200 ms rate window gives the
  smallest worst race on **10 of 10 tracks** (monotone in the window), taking the pooled in-window
  maximum **244.4 → 208.3 px** against the shipped derivation's 227.6 — and the largest single-step
  multiplier move is **identical to six decimals on every arm including brake OFF**, because the
  window changes what the brake asks for, never how fast the multiplier may move. ★ The named cost is
  oscillation in the tail: the worst second in 300 races turns **43 times at 200 ms against 14 at
  1000 ms**, while the MEDIAN race turns 0 either way. The engage gate holds at 90.001 px on every
  window. ★ **It carries a number with no home**: 1000 ms is derived from
  `trajectoryTransitionDuration`; 200 ms is derived from nothing. ★★ The Piece-4 gate **OPENS** on
  this candidate (in-window max −36.1 px; rank error t=0.06 with 245/300 races exactly equal;
  visibility ratio 1.000) — but the fairness half **cannot be produced**: `scripts/sim-fairness.mjs`
  contains the string `gapBrake` **zero times** and passes no `pathLengthPx`, so the brake returns at
  its guard before reading anything and both arms would be the same race. **No fairness verdict
  exists for this candidate.** ★ Race shape is unchanged in any visible way: lead changes 19.43 vs
  19.44 (t=0.13), clear-vs-contested moves by one race in 300; three of six measures are
  statistically distinguishable and all move 0.1–0.6%.

- [BREAKAWAY-RECOUNT-2.md](BREAKAWAY-RECOUNT-2.md) — **the third reading of the breakaway shares:
  20 in 100, and the stage effect was the CAMERA.** Recomputed against ONE fixed divisor — the SETTLED
  `LEADER_ZOOM` value of 225 px per width — instead of the per-frame zoom, which per ZOOM-PER-STATE-1
  moves 120/165/225/450, a **3.75x spread**. He has now been told **71 in 100**, then **44**, now
  ★★ **20**. ★★ And BREAKAWAY-RECOUNT-1's headline reversal **does not survive**: it said the action
  stage causes breakaways (quiet 32 / medium 37 / wild 44, his own setting the worst); on a fixed
  divisor the three are **quiet 21 / medium 19 / wild 20 — flat**, because a wilder race puts the
  CAMERA in its zoomed-in states more often, shrinking the divisor and inflating the width. The
  underlying gaps barely move (median race-max 93.6 / 92.5 / 102.2 px). ★ Reproduction confirmed: the
  previous recount's divisor-free WORLD-PX median (102.2) and MAX (242.9) are reproduced to the digit.
  Reading 3 stands, being the only one whose denominator is a constant. City-circuit — his own track —
  is the joint worst at 40%.

- [SERVO-NARROW-1.md](SERVO-NARROW-1.md) — **the servo CAN be fixed narrowly, and the narrow fix is
  INVISIBLE.** Four variants, all aimed at the restart driver rather than the ease, none changing what
  the servo commands, all proved inert when switched off (10/10 identical). Every one takes the
  leader's arrival **55.8% → 79–81%**, small corrections **57.8% → ~74%**, halves the wrong-side share
  (10.2% → ~5%) and cuts the overshoot (p90 delivered 1.340 → ~1.17). ★★ **And they cost almost
  nothing in visibility: 1.00–1.04x the largest single-step multiplier move, against the blunt
  counterfactual's 21.3x.** ★ **V1** (the restart decision ignores the noise; no new number) is the
  only one that improves the in-window lead at BOTH ends — median 81.4 → 70.9 px and max 244.4 →
  239.3 px — at 1.01x visibility. V3 (threshold at 2x the noise amplitude) has the best leader arrival
  (80.5%) and exactly today's visibility but makes the worst race worse. ★ **None improves the rank
  error against the drawn plan, and none worsens it either**: all four point estimates are a few
  thousandths worse and **not one is distinguishable from zero** (V1 t=0.19, 143 races worse vs 138
  better), while exact-place hits go UP on all four. Applied literally no variant clears the bar; V1
  misses by a t=0.19 rank-error change and a 0.8% visibility increase. Every variant is a full
  re-baseline (0/300 byte-identical, ~2/3 winner changes).

- [SERVO-FAULT-1.md](SERVO-FAULT-1.md) — **the NOISE causes the restarts, the CLAMP saves the large
  corrections, and delivering everything is not a fix.** The two restart drivers are now separated
  exactly (the observer records the deterministic part and the noise apart): the **noise alone could
  have caused 86.1%** of all target rewrites, **95.0% for the leader**; the command's own movement
  15.2%. ★ The "small ask sits near the threshold" hypothesis is **REFUTED** — a 1–2-rank ask is
  0.0495, **50x** `TARGET_EPSILON`. The separating variable is the **clamp**: the 16+-ranks-off group
  is **100% pinned**, so its noise is clipped, its command stops moving (median delta exactly
  0.000000) and it arrives (94.6%); the 1–2-rank group is **1.0% clamped** (56.8%). The leader is
  **0.0% clamped while leading** and his command has REVERSED sign, so he is on the wrong side of
  natural speed on 57.6% of those steps. ★ The overshoot is the COMMAND shrinking under a held value
  still catching up (47.7%), not the ease, which is monotone and cannot overshoot. ★★ The blunt
  counterfactual arrives (69.3% → 99.9%) and is **not a candidate**: 198/300 winner changes, 0/300
  byte-identical, **all four fingerprints move**, a golden race moves, the rank error the servo exists
  to reduce gets **WORSE** (2.595 → 2.881), and the largest single-step multiplier move goes
  **0.0117 → 0.2506 — 21x, on 300/300 races**. ★ The four red parity tests are a **moved input, not a
  broken guarantee**: real and sim both change and both land on `fe3f4861`; what fails is the pinned
  winner. ★ The brake would still have work — it fires in 89/300 instead of 137/300 but takes
  **−81.5 px (−25.2%)** off the worst race against −16.8 px (−6.9%) today. Fairness **not run** to a
  usable N and reported as such.

- [BRANCH-INVENTORY-1.md](BRANCH-INVENTORY-1.md) — **every branch at origin, with one recommendation
  each.** Nine branches; **two carry product code** (`feat/gap-leader-brake`, which ships OFF with all
  four fingerprints unmoved, and `feat/remove-prestaging-comebacker`, which removes a mechanism and
  needs his word). The other seven are report-only and cannot move a race. ★ Two hazards found by
  reading the diffs: `report/brake-census-1` adds a report with **no index line**, so merging it alone
  reddens `check-index` on master; and `night/2026-09-14-history` is **13 commits behind** and carries
  its own `docs/MORNING.md`. ★ Sequencing: `fix/breakaway-recount-1` edits the same published
  breakaway shares that BREAKAWAY-RECOUNT-2 recounts, so take the recount first. Read-only — nothing
  merged, tagged or deleted.

- [SERVO-ARRIVAL-1.md](SERVO-ARRIVAL-1.md) — **the premise was wrong: the placement servo DOES
  arrive**, on **69.3% of 19,464,218 commanded racer-steps** (300 races, brake OFF), median delivered
  fraction **1.000**, and only **68 of 12,000 racer-slots** never served. The decision rule therefore
  fired and **Steps 3 and 4 were not run** — no what-if was built. ★ THE RECONCILIATION with
  GAP-BRAKE-HANDOVER-1's reading is the substance: same racer, same race, Flare on ice-track seed 3
  delivers a median **0.997 over his whole race** and a median **−0.355 in the 925 steps he spends
  leading inside the window** (3.7% arrival, 64.1% wrong side). Both true; the previous block's error
  — this author's — was calling a 1-in-5 slice of one racer a property of the servo. ★ The fault is
  real, small and LOCALISED: the **leader is the worst-served racer on the track** (55.8% against the
  field's 69.3%), and the sharpest gradient is distance from the drawn place — **57.8% arrival at 1–2
  ranks off against 93.3% at 16+ off**, i.e. the big corrections land and the fine dithering does not.
  Comebackers and fallers run the wrong way on ~19%. Mechanism addressed: `_setTarget`'s restart beats
  the ease — median **48 ms of a 1000 ms transition**, where `easeInOutCubic` has moved 0.04%; the
  ±0.0008 noise against `TARGET_EPSILON` 0.001 predicts a 14.1% crossing rate for an unclamped racer
  (measured 10.1%, restart rate 9.5%), though the instrument **cannot separate noise from
  blended-error movement and does not choose**. Read-only; instrumented copy proved byte-inert on 10
  cases first.

- [GAP-BRAKE-START-1.md](GAP-BRAKE-START-1.md) — **does the lower allowance make the brake start
  earlier? Yes — by 0.29 s, not the 1.47 s it implies.** Three arms on ice-track Quick Test seed 3
  (reproduction proved first: 40/40 against `runRace`, OFF finish order identical to QUICKTEST-ICE-3,
  and 1st Flare / 2nd Raven at the widest in-window lead). ★ **THE ALLOWANCE HAS NEVER DECIDED THE
  START, for either law.** The fold is `Math.min(rawTarget, gapBrake.target)`, so the brake is silent
  until it undercuts the leader's own steering target — which stands at **0.94964, a 5.04% ask**,
  exactly one rank at `gain/nActive` = 2.0/40. Effective bite thresholds are **166.3 px** (size law,
  allowance 124) and **160.9 px** (rate law, allowance 90); across three tracks the size law's sits
  in a **1.1 px band** (166.1–167.2) regardless. ★ **The premise "the servo already pulls harder" is
  false of the race**: the servo asks for a slowdown on 925/925 steps while the leader runs ABOVE
  natural speed on 593 — its ±0.0008 noise exceeds `TARGET_EPSILON` 0.001 peak-to-peak, so it
  restarts its own ease every 4.8 steps and never delivers (the GAP-BRAKE-PARADOX-1 churn). ★ Of the
  34 px the lower allowance bought, **25.7 px went to the 1000 ms rate window's lag** and 3.7 px to
  the shallower ramp, leaving 4.6 px predicted / 5.4 px measured. But once it bites the rate law is
  **deeper and faster** — 42.6 px off the leader in 5 s against the size law's 26.9 px, its gap
  falling where the size law's parks. Read-only; also corrects GAP-BRAKE-RATE-1's "0.95→finish"
  column (contaminated by finished racers).

- [GAP-BRAKE-RATE-1.md](GAP-BRAKE-RATE-1.md) — **the brake rebuilt so SIZE decides whether and
  CHANGE decides how strong**, to his design of 14.9. The gate is untouched; only the strength term
  is replaced, by an integrator: growing `S += ceiling·dGap/allowance`, shrinking `S *= gap/gapBefore`
  — no new number, the fall being the identity `dS/S = dGap/gap`, which is what makes it reach zero
  with the GAP instead of at the allowance. Every property he named holds and is measured: 0
  direction violations, 0 ceiling breaches, 0 speeds raised, smallest ENGAGE gap **90.001 px against
  90**, still pulling at **58% of ceiling** when the gap comes back under the allowance (the old law
  had exactly 0 there), **no oscillation** — one direction change per second. Noise floor clean: 163
  of 300 never fired, all byte-identical, 0 leaked. In-window worst race **244.4 → 227.6 px
  (−6.9%)**, 50 better / 2 worse. ★ **AND IT IS WEAKER THAN THE BRAKE IT REPLACED**: a control run
  of the old size law at the SAME allowance beats it on **all ten tracks** (−25.7% vs −6.9%, 83
  races to 3). Not the law — with the ceiling and the rate window matched the two land within 4 px.
  The 23 px is his **10% ceiling** (≈9.5 px) plus the **1000 ms rate window's lag** (≈9.8 px). ★ The
  window is the one lever left: at **200 ms** it is better on all ten tracks (worst race −**14.8%**,
  63 races to 1) with no oscillation and the gate and ceiling untouched — reported, not taken, since
  no existing quantity means 200 ms for this purpose. ★ Also records a test of mine that **passed
  under its own sabotage** (the give-back fixture compared against the raw gap where the law reads
  the smoothed one) and the correction.

- [QUICKTEST-ICE-3.md](QUICKTEST-ICE-3.md) — **the owner's own Quick Test, ice-track seed 3**: the
  brake was NOT silent — 513 steps, p=0.839→0.941, all on Flare, cutting the gap it measures
  **196.6 → 169.0 px (−14%)**. ★ But his screenshot shows a DIFFERENT gap: leader-to-PACK is
  **518.5 px, 3.1x larger**, and the brake's trigger is the gap to SECOND place
  (`racePlanner.js:762`), so that one moved only 529.1 → 518.5 (−2%). The Quick Test field could not
  be read (its roster comes from browser storage, and the race was never stored — store mtime 15:42
  against an 18:52 build), so N was RACED not assumed: N=20 is excluded because Raven is not in that
  field at all; N=40 matches four details of his description. ★ The canvas-width conversion reverses
  the sign on BOTH rows.

- [SCREENSHOT-VS-NUMBERS-1.md](SCREENSHOT-VS-NUMBERS-1.md) — **the screenshot was right and the
  column was mine**: QUICKTEST-ICE-3's "leader→pack 518.5 px" measured the leader against the MEDIAN
  of the live field, rank ~20 of 40, off screen. What a viewer calls the field begins at rank 3, and
  rank 3 is **0.0 px behind Raven** — so Flare→Raven IS larger than Raven→field, exactly as the owner
  said, on both arms. ★ The leader→2nd figure is NOT wrong (it is the engine's own expression at
  `racePlanner.js:762`, validated 0 disagreements over 513 firing steps), and the lap/finishT error
  the brief warned of did NOT recur — neither figure contains a lap term. ★ The previous report's
  CONCLUSION is withdrawn: the brake acts on exactly the gap he photographed and cut it 196.6 → 169.0
  px, but the camera zoomed in by almost the same factor (323.6 → 273.0 px per width), so the 14%
  reduction is invisible on screen. The image itself was NOT readable from this machine — the search
  is recorded and Step 1 is reported as missing, not worked around.

- [ZOOM-PER-STATE-1.md](ZOOM-PER-STATE-1.md) — **the owner is right about the zoom, and a claim I
  gave him as fact is FALSE**. Three of six camera states are EXACTLY constant when settled (0.0%
  spread) and **91.7% of all settled frames sit exactly on a state value**; nine tenths of the
  apparent variation is the camera MOVING between shots, and genuine within-state loosening is 4.4%
  of frames. The 120–1278 range is STATE (120→450, a 3.75x span) plus transitions — **track
  contributes nothing**, all ten deliver 120/165/225/450. ★ The two frames behind "the camera
  cancelled the improvement" were the SAME frame index in the SAME state and BOTH IN FLIGHT; at the
  225 px the LEADER shot actually delivers, the gap reads **0.874 → 0.751 widths, the full −14%**.
  ★ Every per-peak canvas-width column this week is affected, and the corrected
  BREAKAWAY-FREQUENCY-1 shares need re-reading: 0.698 widths is 84 px in a PHOTO_FINISH shot and 314
  px in an OVERVIEW one.

- [BAND-SLACK-1.md](BAND-SLACK-1.md) — **(a) only: the owner's band-steering proposal is ALREADY
  REFUTED, so the measurement was not run.** ★ His reading of the code is right — the band error is
  computed every frame and discarded for exactly the cast racers (`racePlanner.js:1365-1371`, `:1374`,
  `:1434`). What is refuted is TAKING that slack. At `:1434` "steer into the band" is arithmetically
  `strictness = 0`, i.e. free-inside-the-band, so the proposal is the **hero half of "universal
  band-arrival"** (Lesson 178, −6% action, the field settled, deleted 2026-07-23) — a SUBSET, and the
  half refuted on ACTION rather than on fairness, which is the half that matters here. ★★ And it is
  identical to a path removed NINE DAYS AGO in the same lines: ARRIVAL-STEERED-AGAIN-1 took out
  `if (arrived) strictness = 0` because unsteered the cast racer opened **3.3x the pre-shape gap** at
  20 racers. Two further confirmations (Lesson 181's assignment-follows-field; the free-band family at
  DEAD-ENDS.md:146). Corrects the brief on one point: Lesson 178 holds TWO band-release failures, not
  three — its first bullet is the AUTHORING success that shipped at +21% top-5 action. Names what the
  evidence does not cover, without proposing anything.

**Not indexed, and deliberately:** `captures/` holds verbatim BEFORE snapshots taken so a tool's
output could be compared after it changed. They are evidence, not reports, and `check-index` does
not descend into subdirectories.
