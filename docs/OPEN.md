# What is open — DERIVED from BACKLOG PART ONE, 2026-10-12

**Owns:** nothing of its own — this is the short view DERIVED from [BACKLOG.md](BACKLOG.md) PART ONE, which is the list. Where the two disagree, the backlog wins.

★★★ **THIS PAGE IS DERIVED. `docs/BACKLOG.md` PART ONE IS THE LIST; this is the short view over it.**
Re-derived on **2026-12-07**, from PART ONE's **four** rows. ★ **The owner decided KIT-FIT-1 on 2026-12-07**: the race does not move onto seasonal-kit and builds the website contract's missing pieces itself — the KIT-FIT-1 row closed and WEBSITE-CONTRACT-2 opened (branch `feat/website-contract-2`, unmerged), so the count stays **four**. ★ **KIT-FIT-1 opened one row on 2026-12-07**: the owner's decision on moving the race onto the shared seasonal-kit, after reports/release/KIT-FIT-1.md (investigation only; branch `spike/kit-fit`, never merged) — three to **four**. ★ **The owner's decisions D1-D6 of 2026-11-13 rewrote the GOING ONLINE row** (`feat/going-online-prep`, unmerged): website mode on the website's Contabo server, no domain of its own, the first real install last; the backup copy (D4) is built and its row stays open until a real copy exists; D5 makes the SSH row a one-time check — no row opened or closed, the count stays **three**. ★ **The SECURITY.md contact e-mail closed on 2026-11-13** (`feat/going-online-prep`, GOING-ONLINE-PREP-1 piece 1, unmerged): the owner named the security contact that day (D2), `stentertainmentadmin@gmail.com`, so it no longer waits for a domain — four to **three**. ★ **The Browser gate's runner was unpinned on 2026-11-13** (`fix/playwright-ubuntu-26`, merged with the owner's approval that day): Playwright 1.65.0 supports ubuntu 26.04, and the gate is on `ubuntu-latest` again — five to **four**. ★ **WEBSITE-EMBED-1 7a and 7b closed on 2026-11-12, built on `feat/website-extras` (WEBSITE-EXTRAS-1), merged to `master` 2026-11-13** by the owner's merge approval of that day: open registrations on the website (OWNER-4) and the website chat (OWNER-5) — six to **five**. ★ **fix/ci-2026-11-12 opened one row on 2026-11-12**: the Browser gate's runner is pinned to ubuntu-24.04 because Playwright 1.59.1 does not support ubuntu 26.04, which `ubuntu-latest` became that day; unpin it once Playwright does — five to **six**. ★ **WEBSITE-EMBED-1 closed on 2026-11-12 and is merged** (the owner's merge approval that day; the rehearsal against the real website passed in nginx and Caddy): its row went to PART TWO, and the rest of the race planning — 7a, open registrations on the website (OWNER-4), and 7b, the website chat (OWNER-5) — opened as its own row; one closed and one opened, the count stays **five**. ★ **WEBSITE-EMBED-1 pieces 5 and 6 (2026-11-11, the owner's decisions that day) were built on the same branch**: its row stays open until the rehearsal — no row opened or closed, the count stays **five**. ★ **The owner decided on 2026-11-11 that a re-run race keeps the stored names on the race screen** (piece 6, fork 1; the result and the history mask them) — nothing to build, the count stays **five**. ★ **WEBSITE-EMBED-1 opened one row on 2026-11-11 (branch `feat/website-embedding`, unmerged)**: RaceArena under the Seasonal Entertainment website's path and accounts, pieces 2, 3a, 3b and 4, merged once after the rehearsal with the owner's approval — four to **five**. ★ **VPS-INSTALL-1 was merged to `master` on 2026-11-11** (the owner's merge approval that day): its two rows — copying the backups off the server, and running the (now guided) SSH hardening with the owner on the VPS — were already counted and stay open, and so does GOING ONLINE; no row opened or closed, the count stays **four**. ★ **VPS-INSTALL-1 added those two rows on `feat/vps-install`** — two to **four** (re-derived on that branch on 2026-10-22 after master `6470e2e6` was merged in). ★ **The emergency drill passed on 2026-10-18 (on `feat/vps-install`, local Docker)**: a backup carried off one install restored into a new install brings back its accounts and races; recorded in the backups-off-the-server row, which stays open — the count stays **four**. ★ **REGISTRATION-1, player registration, opened and closed on 2026-10-21**: the owner's decisions of 2026-10-20 were built on `feat/registration`, his look that day asked for six changes, he accepted the follow-up the same day and it is merged — opened and closed within the same review, so the count stays **two** (reports/release/REGISTRATION-1.md). ★ **A7-03, the major upgrades, closed on 2026-10-19**: ESLint 10, vitest 5, Express 5 and React 19 (accepted by the owner that day, no visual difference) are merged; better-sqlite3 13 was merged and reverted the same night (its `npm ci` needs C++ build tools), and the owner decided on 2026-10-19 to stay on better-sqlite3 12 for now, waiting for a release that needs no build on Windows — three to **two** (reports/release/UPGRADES-2026-10-19.md). ★ **OFFLINE-1 closed on 2026-10-18**: the owner looked at the F3 and after-recovery screenshots that day and accepted F1, F2 and F3, and it is merged — the track picture comes back without a reload, the banner clears on its own, and a note in the standings column during an outage — four to **three**. ★ **OFFLINE-1 was built on branch `fix/offline-1` on 2026-10-18**: the owner decided that day to fix all three findings, and that day too that an outage beginning mid-race being noticed when the race ends is sufficient; the row stayed open until he had looked — the count stayed **four**. ★ **RESULT-LANDSCAPE-1 closed on 2026-10-18**: the owner looked at it that day at 800x350 and accepted it, and it is merged — the result card on a phone held sideways, compact on windows 500 px high or less — five to **four**. ★ **RESULT-LANDSCAPE-1 opened one row on 2026-10-18 (branch `fix/result-landscape`, unmerged)**: at an 844x390 window the results card was taller than the window and its title sat above the top edge; the owner decided that day to have it fixed — the card is now held to the window with its title at the top and its content scrolling inside, only when it does not fit, and is unchanged to the pixel wherever it fits; built, kept until he accepts it — four to **five**. ★ **The `sessionInvalidation.test.js` row closed on 2026-10-18 (branch `fix/session-test-timeout`)**: diagnosed as bcrypt at the production cost, the file now hashes at cost 4 for itself only, 52–125 ms a test — five to **four**. ★ **LEGAL-PAGES-1 was accepted on 2026-10-18 and merged** with a compact setup screen (vertical spacing only, desktop widths): a source-code link in a footer bar visible without scrolling, two public legal pages and a legal-notice template — opened and closed on its branch the same day, so the count stays **five**. ★ **The Browser gate's `socket hang up` row closed on 2026-10-18 (branch `fix/appready-hangup`)**: the server side named no cause, so the geometry-key read now gets a bounded retry on a dropped connection only; the cause stays unproven — six to **five**. ★ **The two Dev Screen tests' row closed on 2026-10-18 (branch `fix/devscreen-test-timeouts`)**: each got the 60 s budget A4-02 gave the chapter walks' hooks, for that test only — seven to **six**. ★ **The day chain of 2026-10-18 opened one row**: `sessionInvalidation.test.js` timed out at 5 s in premerge's server suite twice that day, the watch PART TWO D9 set in 2026-08 — six to **seven**. ★ **The `HEAD /api/health` row closed on 2026-10-18 (branch `fix/health-head`)**: the public allow-list now judges HEAD as GET, so an uptime checker sending HEAD sees a healthy server as healthy — seven to **six**. ★ **The Browser gate on master `1bbc3d33` opened one row on 2026-10-18**: one spec failed on a `socket hang up` from the API, the same intermittent recorded on 2026-10-01 with its cause not proven — six to **seven**. ★ **The night chain of 2026-10-18 opened one row**: two Dev Screen tests timed out at vitest's 5 s per-test limit while other builds ran on the machine, and passed when re-run on a quiet machine — five to **six**. ★ **OFFLINE-1 opened one row on 2026-10-18**: what the app does when the venue's connection to the server drops was measured on the production build — no result lost and no race stopped in eight runs, every race stored once after recovery without a reload; three things a viewer or operator notices are open for the owner's call — four to **five**. ★ **Writing the operator guide's monitoring section on 2026-10-18 opened one row**: `HEAD /api/health` answers `401` while `GET` answers `200`, so an uptime checker sending `HEAD` sees a healthy server as failing; the guide tells operators to use `GET` — three to **four**. ★ **FULLSCREEN-USEFUL-1 closed on 2026-10-18**: the owner looked at it that day and accepted it, and it is merged — four to **three**. ★ **Decided 2026-10-18:** the whole game stays English-only (no row was open for it). ★ **FULLSCREEN-USEFUL-1 opened one row on 2026-10-17 (branch `feat/fullscreen-useful`, unmerged)**: in the race screen's own fullscreen the picture was exactly as large as outside it, because fullscreen changed only the padding; the owner decided that day to try a fullscreen in which the standings column waits off the right edge and slides in at the mouse — built, his eye owed — three to **four**. ★ **The owner sitting for V-5 and V-9 was held on 2026-10-17** on the production preview at `78f1860e`: the browser backup, import and reset did what their texts say, pause works in fullscreen, and Cancel Race leaves the app's own fullscreen (browser fullscreen, F11, a page cannot leave — expected) — four to **three**. ★ **The brand logo was sized to the race picture on 2026-10-13 (BRAND-LOGO-SCALE-1, merged)**: the owner observed that day that on a phone the race screen's logo covered about a third of the picture; it now scales with the picture's shorter side and is exactly as before on a desktop window; the result screen and the opening brand card needed no change. It had no PART ONE row — the count stays **four**. ★ **The owner looked at review/2026-10-13 on 2026-10-13 and accepted it, and it is merged**: pause and resume (its scope stays from the countdown until the last racer crosses, as he decided that day), the Dev Screen on phones and tablets, and the corrected backup and reset texts — no row opened or closed by the acceptance itself; the count stays **four**. ★ **The narrow-window Dev Screen row closed on 2026-10-13 (branch `feat/devscreen-mobile`)**: the owner decided that day that the Dev Screen must work on a smartphone and therefore on a tablet; it is built — a top bar with a menu below 900 px, nothing cut off below 1280 px, the desktop unchanged — five to **four**. ★ **The pause-and-resume row closed on 2026-10-13 (branch `feat/pause-resume`)**: the owner decided that day that he wants it, and it is built — a Pause/Resume button and the Space key on the race screen, everything standing still while paused, and the same race on resume; twelve paused races on all ten tracks gave the same finish order, finish times and stored record as unpaused — six to **five**. ★ **The owner's decisions of 2026-10-13 closed `Q-19` as fixed and narrowed the Phase V sittings** (`V-1`, `V-2`, `V-6`, `V-7`, `V-8` closed as obsolete or covered, on the history in reports/release/OLD-ITEMS-1.md); the row that stays is *Owner sitting: V-5 backup/restore/reset and V-9 fullscreen (about 15 minutes)* — seven to **six**. ★ **The `viewer-invariants` gate row closed on 2026-10-12 (branch `fix/viewer-invariants-gate`)**: the gate now waits for the test-aids answer before it opens the race, and fails any run that measured too little to judge — measured on master, 6,128 and 5,190 frames, 0 violations; `check-runin-frame` and `check-ending-frame` had the same blind spot and refuse an unmeasured run too — eight to **seven**. ★ **The owner looked at review/2026-10-12 on 2026-10-12 and accepted it, and it is merged**: the five rows below stay closed, the Content-Security-Policy and the admin status box are built and accepted (PART TWO), and his observation that day opened one row — the Dev Screen cuts its group cards off on a narrow window, and whether it must work on tablet or phone is not yet decided — seven to **eight**. ★ **The same decisions closed five more rows on branch `fix/audit-1-decisions-visible`**: the Dev Screen and Track Editor accessibility findings (A8-01, A8-02), the setup screen's 3 px overflow at 390 px (A8-03), the three German alerts (A3-19) and the Dev Screen info texts that contradicted the shipped settings (A2) — twelve to **seven**. ★ **The owner's AUDIT-1 decisions of 2026-10-12 — the server piece** (merged as `a0640c1f`) closed eight rows: A5M-07 (`RA_TRUST_PROXY`), A5M-13 (record allow-lists and the editors' bounds), A5M-15 (a 10-character minimum for new passwords), A10-02 (`RA_RACES_WAL`, off by default), A10-05 (health answers 503 when the account store cannot be read), A10-07 (a damaged sessions file is moved aside and a fresh one started), A2-14 (new tracks no longer write `defaultWinners`) and A4-04 (the race-source migration test) — twenty to **twelve**. ★ **The same decisions — the repository piece** (branch `chore/audit-1-decisions-repo`) closed nineteen rows and opened five. Closed: A5T-02 (root `sharp` 0.35, `npm audit` clean), A5T-06 (master ruleset: no force-push, no deletion), A5T-07 (Dependabot alerts, private vulnerability reporting, `SECURITY.md`), A5T-08 (SHA pinning required), A7-02 (Node 22 floor, held by a test), A3-25 (this page's §2-§5, item by item), A2-50 (invariant 3 normalised), A4-02 and A4-03 (test headroom, cwd-independent tests), and both cleanup rows (the held-back comment fixes applied and the two stamps re-stamped as unchanged; the rest closed item by item); and eight decided *left as is* — A5M-12, A5M-14, A5M-16, A6-06, A12, A9-01, A3-22, A6-03. Opened: the `SECURITY.md` contact e-mail, the `viewer-invariants` gate that records zero frames and passes, and three items this page carried with no row behind them (pause and resume, the Phase V sittings, the `Q-19` flake) — thirty-four to **twenty**. A7-03 stays, re-titled *after v1.0.0, one package at a time*. ★ **The AUDIT-1 cleanup (piece B) opened two rows**: comment fixes held back by the measured-stamp guard (a decision for the owner), and the rest it left on purpose — thirty-two to **thirty-four**. ★ **AUDIT-1 opened thirty-one rows on 2026-10-09**: the complete audit (reports/release/AUDIT-1.md) left 29 decisions for the owner and two pieces of test hygiene; its security fixes were merged first (`980b13d4`) and its safe cleanups are their own piece — one to **thirty-two**. ★ **Two rows closed on 2026-10-08**: the race store keeps every race for ever, as decided that day (about 10 KB a race, SOAK-1), and the shipped `docker-compose.yml` now rotates its log (json-file, 10 MB × 5) — three to **one**. ★ **The track-backups row closed on 2026-10-08 (TRACK-BACKUP-RETENTION-1, merged)**: the newest 20 backups per track are kept, older ones of that track removed at each new backup — four to **three**. ★ **Two rows closed on 2026-10-08 (VERIFY-OFF-MAIN-1, merged)**: a verify replays on a worker thread, so the server's thread is held 17–27 ms instead of seconds, and the connection errors it caused are gone (0 in the 2-hour A/B arm) — six to **four**. ★ **The period-evaluation row closed on 2026-10-08 (BOUNDED-EVAL-1, merged)**: the evaluation streams two fields per race; byte-identical answers; retained heap flat, live heap 423 → 74 MiB at 15,215 races — seven to **six**. ★ **The developer-displays row closed on 2026-10-08**: the owner accepted the test-aids switch on the production preview, and it is merged together with the winners-setting removal — eight to **seven**. ★ **`0xC0000142` closed on 2026-10-08** by the owner's decision on the SOAK-1 part C evidence (0 git children over 16,093 saves, no process-creation error, commit and branch right 10 of 10); the late `+dirty` mark is a recorded limitation of the Windows dev server — nine to **eight**. ★ **SOAK-1 opened six rows on 2026-10-07**: a 9-hour soak of the Docker image and a static audit of the server (reports/release/SOAK-1.md) — three to **nine**. ★ **The two server defects closed on 2026-10-06 (SERVER-DEFECTS-1)**: both fixed and merged — four to **three**. ★ **The tidy list (row C) closed on 2026-10-06 (TIDY-C-3)**: every route documented, the unimported exports decided one by one, the two `minTargetScreenPx` settings told apart — four to **three**; documenting the routes found two server defects, opened as one row the same day — three to **four**. ★ **`B-UX2`, THE DEV SCREEN'S REORGANISATION, closed on 2026-10-05 (DEVSCREEN-CHAPTERS-1)**: seven chapters and a fixed sidebar, 348 controls, built and merged after the owner looked at the rebuilt screen that day — five to **four**. ★ **FRAME DROPS AT 80 RACERS closed on 2026-10-05 (FRAME-DROPS-80)**: four fixes built, measured and merged, after the owner looked at the drawing changes that day — six to **five**. ★ **FRAME DROPS AT 80 RACERS ON OPEN TRACKS opened on 2026-10-05** (FRAME-DROPS-80, branch `perf/frame-drops-80`) — five to **six**. ★ **EXACT FIELD SIZE closed on 2026-10-04 (EXACT-FIELD-SIZE-1)**: built and merged the same day — six to **five**. ★ **The owner's decisions of 2026-10-04 (recorded by DECISIONS-2026-10-04)** closed three rows — B4 (the default binding stays), PERSONAL DATA (no deletion function) and B6 (folded into the developer-displays row) — and opened one, EXACT FIELD SIZE: eight to **six**. ★ **The period evaluation closed on 2026-10-04 (PERIOD-EVALUATION-1)**: built and merged, after the owner looked at it that day — nine to **eight**. ★ **B1 closed on 2026-10-04 (VERIFY-ON-DEMAND-1)**: verifying a race on demand is built and merged, after the owner looked at it that day — ten to **nine**. ★ **The delivery-plan row closed on 2026-10-04 (DELIVERY-SHIP-1)**: searound and seatrack ship as on his installation; the brand and test groups do not, by his decision — eleven to **ten**. ★ **B8 closed (DEVSCREEN-TIER-1, 2026-10-04)**: the Dev Screen's admin view reads the server-confirmed session — twelve to **eleven**. ★ **HOOK-CONFLICT-MARKERS-1 (2026-10-04)** closed the
conflict-marker row: the hook now refuses them — thirteen to **twelve**. ★ **The 2026-10-03 hygiene pass opened one row**:
the pre-commit hook does not detect committed conflict markers (a proposal, not built) — twelve to
**thirteen**. ★ **The comeback-runaway row closed on 2026-10-03**
by the owner's rule of that day (COMEBACK-RUNAWAY-1: the comebacker's largest lead is not larger than
the drawn winner's in any field size) — thirteen to **twelve**. ★ **BROWSER-SPECS-2 (2026-10-03)** closed the
two failing production-arm specs: both pass 10 of 10 — fourteen to **thirteen**. ★ **PAIR-REACH-SCOPE-1 (2026-10-03)** closed the
`pair-reach-census` row: it now refuses a scope that names nothing — fifteen to **fourteen**. ★ **The structural-proposals row closed on
2026-10-03**: P1 (the camera director split) and P4 (the race screen split) are merged, P2 and P3 were
done before — sixteen to **fifteen**. ★ **SHIP-OWNER-COSMETIC-1, merged and
minted on 2026-10-02 after the owner's look,** closed two rows — the comeback shot, and the Dev Screen
comeback settings (the two dead controls removed) — eighteen to **sixteen**. The chain before it: ★ **HARNESS-EMPTY-SCOPE-1 (2026-10-02)**
closed the row *a sweep that asks for races and gets none still prints a table and exits 0* —
every tool that takes `--tracks` now refuses an empty or unknown scope through one shared place —
so thirteen — and it opened one remainder row the same day, `pair-reach-census`, the one hull
driver that still answers an empty scope with exit 0, so **fourteen**. ★ **RELEASE-BASICS-1 (2026-10-01)**
closed B2 — the backup destination is now configurable and documented — and its two read-only
inventories opened two rows, PERSONAL DATA and THE DELIVERY PLAN OF 2026-08-31 (fifteen). ★ **The
same day the TENANCY row closed: the boundary will not be built** (decision of 2026-10-01; PART TWO,
survey archived as the tag `archive/tenancy-survey-1`) — so fourteen. ★ **Fifteen since
SHIP-OWNER-COSMETIC-1 (2026-10-01, branch `ship/owner-cosmetic-defaults`)**, which opened one row: the
Dev Screen comeback settings that may have had no effect since the 2026-09-19 rule. ★ **Seventeen
since COMEBACK-HOLD-MEASURE-1 (2026-10-02)**: the comeback hold (at least 8 s, longer while catching
up — measured, not built) and switching off the developer-only displays before delivery.
★ **Eighteen since COMEBACK-CUT-DIAG-1 (2026-10-02)**: the owner's observation that the comeback racer
went on far into the lead, recorded as a dated fact. **PARTICLES-VISIBILITY-1 to -13** (opened
2026-09-28: dust, rain and the other track effects showed only sometimes) is CLOSED — the owner looked at the branch
on the production preview on 2026-10-01 and approved it, and it is merged — so it is in PART TWO with what closed it
and what was left as is. The one-off red run of
`scripts/fingerprint-default.test.mjs` was added and CLOSED the same day (its harness now waits for the output
instead of a clock), so it is in PART TWO and not here — as is the red client audit gate of the same day, fixed by
two dependency overrides — and, on 2026-10-01, the red Browser gate on the particles merge, fixed in one browser test. The
fourteen were derived on 2026-09-27 — after the
owner's decisions of
2026-09-25, after RACE-SOURCE-1, DEVSCREEN-STOCKTAKE and STAY-ON-THE-FINISH-1, after
DELIVERY-CLEAN-1 finished all eleven of its pieces, and after **the six decisions of 2026-09-27**,
which closed §1 and opened one new row (verify-on-demand). **The README rewrite was
opened and CLOSED the same day**, in the block that decided it — which is why fourteen and not
fifteen.

★★ **THE COUNT IN THIS HEADER WAS WRONG UNTIL TODAY, AND THE WAY IT WAS WRONG IS THE POINT.** It
said *"the count has been seven since the decisions were recorded"* while the heading below it said
**twelve** and the list below that held **twelve** — the seven was true before DELIVERY-CLEAN-1's
first pass appended five rows, the heading was updated and this sentence was not. **One page
disagreeing with itself is the same disease this page was rebuilt to cure, one level further in.**

★★ **AND THEN IT HAPPENED TO THIS VERY PARAGRAPH — corrected 2026-09-28.** The sentence that
closed the note above read *"Re-derived from PART ONE today: **thirteen**"*, which was true on the
day it was written and went stale twice over as the count moved to fifteen and back to fourteen.
A paragraph whose whole subject is a page disagreeing with itself became the disagreement.
**Counted mechanically from the authority rather than restated: `docs/BACKLOG.md` PART ONE
(lines 15–2007) holds exactly FOUR unchecked `- [ ]` rows**, all four in *Delivering to someone
else* (two of them VPS-INSTALL-1's, one WEBSITE-CONTRACT-2's).
*(Re-counted 2026-12-07, when KIT-FIT-1 closed and WEBSITE-CONTRACT-2 opened its row.)* Every current count on this page says four.
Where the two disagree, **the backlog wins** — and the date above is how a reader tells at a glance
whether this has gone stale again.

★★ **WHY IT WAS REBUILT, because the failure is the interesting part.** The version before
2026-09-25 was the harvest of 2026-09-24: a page assembled BESIDE the backlog rather than from it.
Within a day the backlog went from 32 open rows to six, and this page still listed eleven items under
"needs his word" — among them the race identifier, the track backgrounds, the render fingerprint and
the naturalness envelope, all four already settled. **One page said six and the other said something
else**, which is how the owner came to be told "32 open" on a morning when it was not true. That is
the same disease the backlog itself was cured of the day before, one level up.

★ **The rule that follows from it:** the OPEN section below is PART ONE, one line per row, pointing at
the backlog for the detail. Nothing is added here that the backlog does not carry.

★ **WHAT THE OWNER'S DECISIONS OF 2026-09-25 DID TO THIS PAGE.** Section 1, *needs only his word*, is
was **EMPTY** — every question it held that day was answered, dropped or turned into commissioned
work. **The rows in section 0 are all WORK**, and that is still true.
★★ **§1 WENT FROM WRONGLY-EMPTY TO SIX TO EMPTY AGAIN, ALL ON 2026-09-27, and the middle step is
worth keeping.** It went on saying *"Nothing is waiting on his word"* while
`reports/audit/MORNING-2026-09-27.md` listed **six** things that were, and while row 6 of section 0
said "needs his word" in its own text — **three places in one list disagreeing, which is the
disease this page was rebuilt to cure.** The six were written in; the owner then answered all six
the same day, so §1 is empty again — **this time because the answers exist and are linked, not
because nobody looked.**

---

## 0 · THE OPEN LIST — four rows, from BACKLOG PART ONE

*One line each. The backlog row is the detail; this is only the map.*

1. **Going online.** ★ **Since the owner's decisions of 2026-11-13 (D1, D6):** the first run is the
   website-mode install on the Contabo server where the website runs — no domain and no certificate
   of its own, and it comes when everything else is finished. That run installs, signs in through the
   website, runs the SSH check once and sets up the backup copy. Left before it: the written
   pre-exposure bar. ~~A domain, a proxy choice … his word plus a purchase~~ (struck by D1; the
   standalone path stays documented). Earlier: ★ The plain-`node` install, update and rollback is written and
   proven by following it literally (RELEASE-BASICS-1, 2026-10-01). ★ **Decided 2026-10-04:** the
   default binding stays on every interface; behind a proxy the operator sets `RA_BIND_ADDRESS`
   (DEPLOYMENT.md, with a tested Caddy example). The domain, the proxy and HTTPS are still open.
   ★ **Built 2026-10-07/09 (VPS-INSTALL-1; merged to `master` 2026-11-11):** one command installs it on
   the VPS with Caddy and a real certificate ([VPS-INSTALL.md](VPS-INSTALL.md)); its first run on the VPS
   is with the owner.

**VPS-INSTALL-1 (on `master` since 2026-11-11):**

2. ★ **Copy the backups off the server** — to the owner's OneDrive (decided 2026-11-13). ★ **Built
   2026-11-13 on `feat/going-online-prep`, unmerged:** `racearena backup-copy setup` copies every
   backup there, encrypted, and keeps 14 days. Open: the OneDrive authorisation and a real copy, on the
   first real run.
3. ★ **SSH hardening, with the owner on the VPS** — guided since 2026-10-09: `sudo racearena harden-ssh`
   proves a key sign-in from a second session before switching passwords and root sign-in off.
   ★ **2026-11-13 (D5):** the owner states his server's SSH is already hardened. It is checked once on
   the first run (`sshd -T`), not changed.

**WEBSITE-CONTRACT-2 (2026-12-07):**

4. ★ **The website contract's missing pieces, built by the race itself** (the owner's decision of
   2026-12-07, which closed KIT-FIT-1: no move onto seasonal-kit). The way back (§8), the chat
   frame's sandbox (§5), test rounds (§4) and the health address (§6), on branch
   `feat/website-contract-2`, unmerged; the owner looks first. Deleting test runs (a test
   registration and its races) is the one exception to "races are kept forever" (kept forever
   since 2026-10-08; the exception decided 2026-12-07). Built. The owner's decisions of 2026-12-07,
   D7 (a thin strip with the back link on every screen without a free corner; none on the race
   screen and ceremony) and D8 (a real registration may be deleted only while no race was started
   from it — superseded the same evening by D9: in website mode only a test round may be deleted,
   a real registration never), are built on the same branch; open for the owner: his look and the
   merge.

*(OFFLINE-1 left this list on 2026-10-18: the owner accepted F1, F2 and F3 that day and it is
merged — branch `fix/offline-1`, BACKLOG PART TWO; report `reports/release/OFFLINE-1.md`.)*

*(`HEAD /api/health` answering `401` left this list on 2026-10-18: HEAD is judged as GET on the
public allow-list now, branch `fix/health-head` — BACKLOG PART TWO.)*

**Found during the night chain of 2026-10-18:**

*(The two Dev Screen tests' 5 s row left this list on 2026-10-18: 60 s for those two tests, as
A4-02 gave their hooks — branch `fix/devscreen-test-timeouts`, BACKLOG PART TWO.)*

*(The Browser gate's `socket hang up` row left this list on 2026-10-18: a bounded retry on a
dropped connection, cause still not proven — branch `fix/appready-hangup`, BACKLOG PART TWO.)*

*(`sessionInvalidation.test.js`'s 5 s timeouts left this list on 2026-10-18: diagnosed as bcrypt at
the production cost, the file hashes at cost 4 for itself only — BACKLOG PART TWO.)*

*(The SECURITY.md contact e-mail left this list on 2026-11-13: the owner named the address that day
(D2), `feat/going-online-prep` — BACKLOG PART TWO.)*

*(WEBSITE-EMBED-1 7a and 7b left this list on 2026-11-12: built on `feat/website-extras`, merged to
`master` 2026-11-13 — BACKLOG PART TWO; the morning sheet is `reports/night/MORNING-WEBSITE-EXTRAS-1.md`.)*

*(The Browser gate's pinned runner left this list on 2026-11-13: Playwright 1.65.0 supports ubuntu 26.04
and the gate is on `ubuntu-latest` again, `fix/playwright-ubuntu-26` — BACKLOG PART TWO.)*

*(WEBSITE-EMBED-1 itself left this list on 2026-11-12: pieces 2–6 and the rehearsal against the real
website, both variants passed, merged with the owner's approval that day — BACKLOG PART TWO; the morning
sheet is `reports/night/MORNING-WEBSITE-EMBED-1.md`.)*

*(A8-01, A8-02, A8-03, A3-19 and the A2 info texts left this list on 2026-10-12: accepted by the
owner on review/2026-10-12 and merged with it — BACKLOG PART TWO has each.)*

**AUDIT-1 — records and decisions:**

*(A7-03, the major upgrades, left this list on 2026-10-19: ESLint 10, vitest 5, Express 5 and
React 19 merged before going online; better-sqlite3 stays on 12 by his decision of that day —
BACKLOG PART TWO.)*

*(The narrow-window Dev Screen row left this list on 2026-10-13: decided that day that the Dev
Screen must work on a smartphone and tablet, built on branch `feat/devscreen-mobile`, accepted by the
owner the same day and merged — BACKLOG PART TWO.)*

**Carried over from this page's §2-§5 (A3-25, 2026-10-12):**

*(Pause and resume left this list on 2026-10-13: built on branch `feat/pause-resume`, accepted by the
owner the same day and merged; it works from the countdown until the last racer crosses, which is
the scope he decided — BACKLOG PART TWO.)* *(The owner sitting for `V-5` and `V-9` left this list on
2026-10-17: held that day, both did what they should — BACKLOG PART TWO.)*

*(FULLSCREEN-USEFUL-1 left this list on 2026-10-18: the owner looked at it that day and accepted it,
and it is merged — BACKLOG PART TWO.)*

*(RESULT-LANDSCAPE-1 left this list on 2026-10-18: the owner looked at it that day and accepted it,
and it is merged — BACKLOG PART TWO.)*

★ **AND B9 LEFT IT THE SAME DAY (DELIVERY-CLEAN-3 piece 1): the startup now warns when sign-in
would travel unencrypted.** The cookie default is unchanged — only an advisory line appears — so
the decision about the default is still his; what is closed is that nobody was told.


★★ **ONE ROW LEFT THIS LIST ON 2026-09-27, and it was the most important one on it.**
*"Re-running a race from its identifier is UNVERIFIED — the remedy every other result-integrity
question leans on."* **It was verified and it works**: a real stored race from his own database
(`W57FQA`) replayed **40 of 40 positions and 40 of 40 finishing times identical to the
millisecond**. ★ It settles *"did the engine do this"* and never *"did this happen"* — replaying a
fabricated result would reproduce the fabrication faithfully. Now in
[BACKLOG.md](BACKLOG.md) PART ONE, checked off with what closed it.

→ [BACKLOG.md](BACKLOG.md) PART ONE for every one of them.

---

## 1 · NEEDS ONLY HIS WORD

*A sentence from him and it can proceed. Nothing has to be built or measured first.*

★★ **NOT EMPTY SINCE 2026-10-09: AUDIT-1's remaining decision is row 4 of §0 (on `master` since VPS-INSTALL-1 was merged on 2026-11-11; re-numbered 2026-10-18 when OFFLINE-1 closed; A7-03 closed 2026-10-19).** They are listed there,
not repeated here, because §0 is the one list; the text below is the record of how this section
emptied before.

★★ **EMPTY AGAIN, 2026-09-27 — ALL SIX WERE ANSWERED, and this time the emptiness is dated to the
answers rather than asserted.** The section held six questions for one day. Each is now a decision
in [BACKLOG.md](BACKLOG.md) PART ONE, on the row that carries the work:

| the question | the decision, 2026-09-27 |
| --- | --- |
| Should the server check a result? | **Neither option as posed** — it stays a second store, and a race becomes verifiable ON DEMAND. Re-racing costs 0.9–2.9 s, so checking every submission would buy a rare suspicion with a blocked core on every race. ★ Fabrication is not prevented, it becomes **provable**. |
| Where should a backup go? | **The product does not decide.** The operator chooses; the work owes a configurable destination and the documentation for it. The one rule that stays the product's business: the copy may not sit inside the data it copies. |
| When the second team arrives, what is shared? | The boundary is unchanged from 2026-09-25; **the ORDER is decided — build it BEFORE a second organiser is invited.** |
| May a browser spec tolerate a frame-starved run? | **Yes — the spec gives way, the camera does not.** Reconsidered only if he himself sees a comeback go unshown. |
| Should the three upload checks become one? | **Yes.** Commissioned; not built yet, because it touches live request handling. |
| Should the README be rewritten? | **Yes — it matters.** Being done in the same block that recorded the decision. |

★ **None of the six was answerable by measurement**, which is why they were here and not in a
sweep. ★ **Two of them overturn something written earlier in this repository** — the README
judgment of §9.4, and the framing of the server question as a choice between two options. Both
overrulings are recorded on their rows rather than folded away.

★ **What the 2026-09-25 emptiness meant, kept because the reasoning still holds.** Eleven rows were
checked at the tree that day. Three closed on the re-verification, four were already struck records,
and the owner's decisions of 2026-09-25 closed, dropped or commissioned the rest — so on that date
nothing was waiting on his word, and the rows that came out of those decisions are WORK, in
[BACKLOG.md](BACKLOG.md) PART ONE rather than here. **That held until 2026-09-26.**

### Closed on 2026-09-25, and why — kept visible so the removal is not silent

- ~~**The dev screen has grown past 30 values — how should it be organised?**~~ **COMMISSIONED BY
  THE OWNER, 2026-09-25.** `B-UX2` is no longer a question — it is work he has asked for, with
  `B-UX3` folded into it, and **the agreed next step is an INVENTORY**: every section, every control,
  every value, verified against source, before anything is moved. ★ No layout is designed, and
  [DEVSCREEN-INVENTORY.md](DEVSCREEN-INVENTORY.md) covers **one section of 23**.

- ~~**Surface zones, the full racer editor, click-to-lock-camera, a written reference for every
  dev-screen value, one particle system instead of two, and the server/deployment/multi-tenant
  arc.**~~ **CLOSED, REOPENABLE — the owner, 2026-09-25**, for four of the six. Not dropped: a
  sentence from him puts any of them back as it stood, and their content was moved rather than
  deleted. ★ **The other two went elsewhere:** the multi-tenant arc folded into the TENANCY row
  (closed 2026-10-01, not built), and `B-UX3` folded into `B-UX2`. → [BACKLOG.md](BACKLOG.md), *Closed by the
  owner's decisions of 2026-09-25*.

- ~~**The dev-screen sprite-size concept — override multiplier, mixed mode, or redesign?**~~
  **DROPPED BY THE OWNER, 2026-09-25.** `B-UX4` is not deferred and not waiting on a spec — it is
  dropped, and all three concepts with it. Its content was moved, not deleted, into
  [BACKLOG.md](BACKLOG.md), *Closed by the owner's decisions of 2026-09-25*.

- ~~**The authored beats never reach the camera — hand them through, or leave the detector to
  infer?**~~ **DECIDED BY THE OWNER, 2026-09-25: they stay as they are.** The camera goes on
  inferring; nothing is handed through. ★ The question's own premise was also **wrong by then** —
  the `resolve` beat IS read (`comebackDetector.js:239`), behind `comebackUseBeats`, which ships
  `false`. Corrected in [BACKLOG.md](BACKLOG.md), *Closed by the owner's decisions of 2026-09-25*.

- ~~**Which cut counts as "the leading group" — changes of first place, or fights inside the top
  five?**~~ **ANSWERED 2026-09-25, and with neither option.** The leading group is a group including
  the leader that has broken away from the main field — which is the breakaway's own subject, so it
  takes that definition and its existing threshold and gets no new number.
  → [GLOSSARY.md](GLOSSARY.md), "breakaway"
- ~~**A race identifier a person can type — short, long, or both?**~~ **SETTLED BY WHAT SHIPPED.**
  RACE-IDENTIFIER-1 built it and it encodes all nine inputs; the row closed in
  [BACKLOG.md](BACKLOG.md) PART TWO. The shape question was answered by building one.
- ~~**The 51.6 MB of track backgrounds — re-spec or drop?**~~ **DECIDED BY THE OWNER, 2026-09-23**
  (`Q-27`): the current quality stays, no re-encoding.
- ~~**The render fingerprint builds its frame camera by hand**~~ — already done 2026-09-05.
- ~~**One-command deploy**~~, ~~**`VITE_API_URL` same-origin**~~ — both decided.
- ~~**The naturalness envelope is guarded on one side only**~~ — done 2026-09-24.

---

## 2 · NEEDS WORK, NO DECISION

★ **NOT RE-VERIFIED ON 2026-09-25.** This section is the 2026-09-24 harvest as it stood, kept
unchanged. The rebuild of that date re-checked §1 and §3 at the tree and ran out of budget before
these; each row still carries its own "verified how" column from the harvest. **Treat every row here
as dated 2026-09-24, not as checked today** — saying so is cheaper than a page that looks current and
is not.

*Specified, small, nobody is waiting on anything. Each verified to be still undone.*

| what it is | size | verified how |
| --- | --- | --- |
| ~~Warn instead of silently ignoring an invalid min/max~~ — ★ **DONE 2026-09-24 (Q-26)** | done | `RangeRejectionNotice.jsx`, reusing the Dev Screen's existing amber warning style; 3 tests |
| ~~Give the track editor a hint when a track is saved with no background~~ — ★ **DONE 2026-09-24 (Q-29)** | done | a HINT, styled apart from the error channel |
| ~~Make the server's test cleanup survive a Ctrl+C~~ — ★ **DONE 2026-09-24 (Q-20b)** | done | a SIGINT/SIGTERM handler that does the file half and **re-raises the signal** |
| ~~Sweep `.json.tmp` orphans that survive a OneDrive write failure~~ — ★ **DONE 2026-09-24 (Q-20c)** | done | `server/utils/sweepOrphanTmp.js`, swept at boot before anything is served; 6 tests |
| ~~Keep a draft of the drawn track geometry so a browser crash cannot lose it~~ — ★ **DONE 2026-09-24** (**both halves now** — Q-22b closed 2026-09-24 with a per-track key) | done | `trackEditorDraft.js`, 9 tests |
| ~~Protect "a default track cannot be un-defaulted" with a test~~ — ★ **DONE 2026-09-24 (Q-24)** | done | 2 tests, both directions; **the behaviour was already correct — a test gap, not a defect**. Sabotaging `tracks.js:664` turns both red. |
| ~~Say *which* half failed when a track saves but its background does not~~ — ★ **DONE 2026-09-24 (Q-25)** | done | the upload has its own `try`; the message says the track WAS saved and that Save retries just the image |
| ~~Share one slider component across three dev-screen sections~~ — ★ **DONE 2026-09-24 (PIECE 3b)** | done | `RangeSlider` at `client/src/screens/DevScreen/components/`; three instances collapsed. The count was three INSTANCES across TWO sections; recorded as such |
| ~~Add tooltips to the fields that have none~~ — ★ **DONE 2026-09-24 (PIECE 3c)** | done | All six named sections (SystemSettings, RaceTuning, ConfigExport, SurfaceClassManager, UserManagement, ChangePassword); reused the existing `InfoTooltip` |
| ~~Move the racer config folder out of the engine tree~~ — ★ **DONE 2026-09-24 (PIECE 5)** | done | 80 files moved from `client/src/modules/racer-types/` to `client/src/racer-types/`; 29 external importers + 13 scripts re-pathed; RACE HULL stayed at 202 |
| ~~Pause and resume a running race~~ — ★ **BUILT 2026-10-13 on branch `feat/pause-resume`, accepted by the owner the same day and merged** (`B-UX-Pause`; BACKLOG PART TWO) | done | `client/src/screens/RaceScreen/raceClock.js`; the `pauseDeterminismClosed`, `pauseDeterminismOpen` and `pauseResume` tests |
| ~~★ **A guard that callers build the frame camera through `frameCameraInputs`** rather than by hand~~ — ★ **DONE 2026-09-24 (PIECE 6)** | done | `scripts/check-frame-camera-inputs.mjs` scans object keys `anchorRacerIndex:` / `comebackLockedRacerIndex:` / `runInArrived:` outside the ONE home. Sabotage-proven. LOUD-FAILURE rule upheld |
| ~~A helper that cleans up the `.git/worktrees` stubs~~ — ★ **DONE 2026-09-24 (Q-28)** | done | `scripts/worktree-stubs.mjs`; **all 18 dead stubs removed**. Only ever touches `.git/` — never a checkout, because of the junction hazard. 6 tests |
| ~~★ **Nothing records which migrations an instance has already applied**~~ — ★ **DONE 2026-09-24 (PIECE 4)** | done | `scripts/migrate.mjs` + `migrate.test.mjs` (8 tests including sabotage). Runner refuses to run any id twice; observable-state fallback backfills the ledger for instances that ran the standalone script first. `DEPLOYMENT.md` step 6 now names one command |
| ~~**TWO production-arm specs fail**~~ ★ **CLOSED 2026-10-03 (BROWSER-SPECS-2): both pass 10 of 10** — the history below is kept as it stood. (`arrival-shape` was the third and is **CLOSED 2026-09-25**) | one needs a plan dump, one needs a suite run | ★ **`arrival-shape` is GREEN**: he decided a racer moves FREELY after reaching his drawn place, that is the shipped behaviour and it stays, so the SPEC was wrong — re-pinned, 3 runs 3 passes, and still able to fail if steering returns. ★ `garden-path-finishes` passes 3/3 ALONE; its failure is suite context, and its surviving test is the ONLY browser evidence that the track finishes. ★ `comeback-precedence` fails 3/3: the race's only comeback cut comes from OVERVIEW, which has no hold to cut through. → [BACKLOG.md](BACKLOG.md) · [THREE-FAILING-SPECS-1.md](../reports/evolution/THREE-FAILING-SPECS-1.md) |

★★ **THE MIGRATION LEDGER, added 2026-09-24 and deliberately NOT built.** There is exactly one
migration script (`scripts/migrate-teams.mjs`), it is run by hand, and **no record exists of what an
instance has already run.** The new upgrade procedure in [DEPLOYMENT.md](DEPLOYMENT.md) therefore has
to say *"read the migrations section and decide"* at step 6 instead of naming a command. It is
survivable today only because the one script is idempotent — running it twice is harmless. **A future
migration that is not idempotent would not be survivable, and nothing would stop it being run twice.**
A ledger is a second mechanism and was not ordered, so it is recorded here rather than built.

★ **Two size claims in the previous page were wrong and are corrected here.**
**The racer-config move is 80 files, not 39** — it was counted. **And "System Settings is the only
tooltip section untouched" is false**: `SystemSettings.jsx`, `RaceTuningSection.jsx`,
`ConfigExportSection.jsx`, `SurfaceClassManager.jsx`, `UserManagementSection.jsx` and
`ChangePasswordSection.jsx` all carry zero tooltips. The four *tuning* sections do have them
(AutoScale 8, BehaviorTuning 23, CameraAdvanced 40, DynamicsTuning 41), which is probably what the
claim meant, but the task is six sections and not one.

---

## 3 · NEEDS HIS EYE

*Judgeable only in the browser. The code is in.*
★ **Re-verified 2026-09-25.** Four rows checked, one closed.
★ **2026-10-18: nothing is owed his eye on master** — FULLSCREEN-USEFUL-1, owed since 2026-10-17, was
accepted on 2026-10-18 and merged. ★ **OFFLINE-1, owed his eye on branch `fix/offline-1`, was accepted on
2026-10-18 and merged.** ★ **React 19, owed his eye on branch `chore/upgrade-react-19`, was looked at on 2026-10-19
(no visual difference) and merged** (A7-03 piece 5, `34c853d0`).

~~**1 · Verification sittings for work that already shipped**~~ — ★ **CLOSED 2026-10-17: the owner
sitting for `V-5` and `V-9` was held and both passed (BACKLOG PART TWO).** Before that — loading a saved player list, a track with
missing geometry being refused, backup→restore→reset end to end, dev-screen sections, physics and
collisions, storage edge cases, fullscreen and sprites.
→ [BACKLOG.md](BACKLOG.md), the `V-1` … `V-9` entries (Phase V), all closed
★ **BACKED BY A PART ONE ROW since 2026-10-12 (A3-25)**, and the address corrected: it named
`docs/BACKLOG.md:1743`, which is *Re-apply --jobs parallelism cleanly*.
★ **NARROWED 2026-10-13 by the owner's decision:** `V-1`, `V-2`, `V-6`, `V-7` and `V-8` closed as
obsolete or covered; `V-5` and `V-9` remain, as the row *Owner sitting: V-5 backup/restore/reset and
V-9 fullscreen (about 15 minutes)*.

~~**2 · The 0.75 decisive phase from SHIP-THE-NIGHT**, still owed his eye~~ — ★ **CLOSED 2026-10-12
(A3-25): SUPERSEDED.** The shipped value is no longer 0.75. SHIP-OWNER-COSMETIC-1 made the owner's own
camera settings the shipped defaults (`062f5bb2`, merged and minted on 2026-10-02 after his look), and
among them `outcomePhaseThreshold` went 0.75 → 0.65. There is no 0.75 left to look at. The entry as
it stood: *"He chose the value; he has not seen it run."*
★ **NO BACKLOG ROW BACKS THIS.** `docs/BACKLOG.md` does not carry the subject at all, so it is open
on this page alone. Recorded rather than resolved: giving it a row is a change nobody asked for, and
deleting a thing his eye is genuinely owed would be worse.
→ [SHIP-THE-NIGHT.md](../reports/evolution/SHIP-THE-NIGHT.md):55
★ **Address corrected 2026-09-25**: this row pointed at `reports/night/SHIP-THE-NIGHT.md`, which does
not exist. The report is under `reports/evolution/`.

~~**3 · `archive/front-group` (`87a08af4`)** — the one camera branch of four genuinely not in master.~~
★ **CLOSED 2026-10-12 (A3-25): NOTHING IS OWED.** [TAGS.md](TAGS.md) records it as built and retired
without ever shipping, superseded by CONTENDER-ZOOM-1 (the corridor was the wrong quantity in both
directions, [DEAD-ENDS.md](DEAD-ENDS.md) §N); the tag keeps the code as a record and its reports are
on master. A retired design is not an eye-test waiting to happen.
→ `docs/TAGS.md:622`
★ **NO BACKLOG ROW BACKS THIS EITHER** — it lives in `docs/TAGS.md` and nowhere else. Same treatment
and same reason as the row above.

### Closed on 2026-09-25

- ~~**`city-circuit`, quick-test seed 30 — does a 349 px gap held by three look as bad as it sounds?**~~
  **He watched it and accepted it**, and that acceptance is what produced the group-of-three ruling of
  2026-09-23. Recorded in [BACKLOG.md](BACKLOG.md) PART TWO.

---

## 4 · NEEDS MEASURING FIRST

★ **NOT RE-VERIFIED ON 2026-09-25.** This section is the 2026-09-24 harvest as it stood, kept
unchanged. The rebuild of that date re-checked §1 and §3 at the tree and ran out of budget before
these; each row still carries its own "verified how" column from the harvest. **Treat every row here
as dated 2026-09-24, not as checked today** — saying so is cheaper than a page that looks current and
is not.

*A run settles it; no decision is involved.*

| what it is | size |
| --- | --- |
| ~~Does the company guarantee hold on a spread-out field?~~ — ★ **MEASURED 2026-09-25 as [COMPANY-SPREAD-FIELD-1](../reports/evolution/COMPANY-SPREAD-FIELD-1.md).** At the shipped headcount the spread-tercile binding is LIGHT on the four closed tracks (0–11%) and 5–19% on space-sprint with widening 1.00–2.61×; at the earlier pack-only recommendation 11–63% with widening 2.14–4.38×. His 5 stands | done |
| ~~"Road edge out of frame" as a standing number~~ — ★★ **DONE 2026-09-24: it is 77.3%** | done | 195,135 of 252,428 corridor frames over 10 tracks x 10 seeds; searound 36.2% to mountainstreet 97.6%. The instrument is committed with its data. **Whether 77.3% is bad is his eye, not this number** |
| ~~Is the flaky editor test really flaky?~~ — ★ **CLOSED 2026-10-13 AS FIXED** by the owner's decision on the history in reports/release/OLD-ITEMS-1.md §3: both causes ever named were fixed in code (`00e09ba0`, `ac8d50c5`) and no failure is recorded since 2026-05-16 (0 in 102 runs). Before that: MEASURED 2026-09-24, 0 in 20 full runs, narrowed | a frequent flake is refuted; a rare one is not (0.98^102 ≈ 13% chance of missing a 1-in-50); "nothing was changed" was true of the 2026-09-24 measurement only — two fixes predate it |
| ~~What the 51.6 MB of backgrounds costs at first paint~~ — ★★ **CLOSED: measured, then DECIDED by the owner 2026-09-23 — the backgrounds KEEP their quality** | zero image bytes in the bundle; per-track median 3.61 MB, worst 9.69 MB (`river-run`), which **stays**. No re-encoding. |
| ~~★★ **NARROWED 2026-09-24, NOT closed — and the conditional in the brief FIRED.** The group-of-three part is superseded by the owner's ruling of 2026-09-23; what remains is **4 SOLO breakaways and 9 PAIRS**~~ — ★ **CLOSED (A3-25 struck it 2026-10-12): the owner's two decisions of 2026-09-24** accepted the pairs at the measured rates and closed the breakaway thread, the four solos kept as accepted remainder ([BACKLOG.md](BACKLOG.md) PART TWO) | see below |

★★★ **THE "WHY ARE THE WORST RACES WORSE" ITEM WAS NOT CLOSED AS MOOT, BECAUSE IT IS NOT.** It was
put up for closure on the grounds that the owner watched the worst race — `city-circuit` seed 30, a
349 px gap held by THREE — and accepted it (2026-09-23, [GLOSSARY.md](GLOSSARY.md)). That disposes of
the group-of-three population and nothing else. Re-counted at the tree over every crossing in
`reports/evolution/chase-remainder-data/`:

| | quiet (22 crossings) | wild (5) |
|---|---|---|
| group ≥ 3 — **accepted by his ruling** | 12 | 2 |
| ★ **SOLO (group 1) — the picture he DOES object to** | **3** | **1** |
| ★ **PAIR (group 2) — explicitly UNDEFINED, never ruled on** | **7** | **2** |

★ **The four solos, named so they can be watched:** `dirt-oval` seed 20 @ 205 px (the worst),
`ice-track` seed 10 @ 163, `ice-track` seed 23 @ 159, and at wild `dirt-oval` seed 3 @ 166.
**A solo at 205 px is his own definition of the thing he does not want**, and it survives the ship at
3 of 300 (1.0%) at quiet and 1 of 300 (0.3%) at wild.
★ **The nine pairs are blocked on a ruling that does not exist** — the glossary says the pair case has
never been decided and must not be interpolated, so nobody can say whether they are a problem.

★ CHASE-REMAINDER-1 refuted the hypothesis that the remaining ugly races are chasers who overshot,
and put nothing in its place.

★★ **CLOSED THE NEXT DAY — the paragraph above is the record of 2026-09-24 morning, kept as it
stood.** On 2026-09-24 the owner accepted a breakaway held by two at the measured rates, and closed
the breakaway thread with the four solos as accepted remainder. Both decisions are rows in
[BACKLOG.md](BACKLOG.md) PART TWO (*Closed by the owner's decisions of 2026-09-24*); A3-25 struck the
table row above on 2026-10-12.

---

## 5 · BEFORE ANYONE ELSE CAN USE IT

★ **NOT RE-VERIFIED ON 2026-09-25.** This section is the 2026-09-24 harvest as it stood, kept
unchanged. The rebuild of that date re-checked §1 and §3 at the tree and ran out of budget before
these; each row still carries its own "verified how" column from the harvest. **Treat every row here
as dated 2026-09-24, not as checked today** — saying so is cheaper than a page that looks current and
is not.

*The delivery gaps, each with how it was established and a size. Nothing here is designed.*

**★★ A CLEAN CHECKOUT INSTALLS, BUILDS AND RUNS. The known risk did not materialise.**
Established by doing it: `git clone` to `C:\tmp\ra-clean`, then `npm ci` in `server/` (**exit 0**)
and in `client/` (**exit 0**), `npm run build` in `client/` (**built in 3.71 s**), and
`node server/src/index.js` with a scratch `RA_DATA_DIR` — **the server booted on port 4399 and served
the built client.** Both native modules load: `require('bcrypt')` and `require('better-sqlite3')`
both return. **Size: nothing to do.**
★ **What that does NOT establish, stated because it is the whole caveat:** this is the same machine,
the same Windows, the same Node (v24.14.0, against a declared `engines: >=20`), the same npm cache
and the same build toolchain. **A genuinely different machine — a Linux VPS, an ARM host, or any box
without a C++ toolchain — is NOT tested**, and the native modules are exactly where that would show.
Testing it properly needs a container or a second machine.

★★ **THE LINUX HALF IS NOW CLOSED, AND CLOSED PERMANENTLY RATHER THAN ONCE (2026-09-23).**
`.github/workflows/browser-gate.yml` runs `npm ci --prefix server` on `ubuntu-latest` on every push
to master and every day, and then **proves the two native modules LOAD** rather than merely install —
a prebuilt binary that does not match the runtime still installs. Observed on run `35903843784`:
`OK bcrypt loaded on linux/x64` and `OK better-sqlite3 loaded on linux/x64`. **ARM is still
untested**, and nothing here changes that.

| gap | what is missing | how it was established | size |
| --- | --- | --- | --- |
| ~~**No BACKUP procedure**~~ — ★★ **CLOSED** by DELIVERY-BACKUP-1, merge `616f6ea8` | `scripts/backup.mjs` archives the whole data root while the server runs, databases through SQLite's own online backup. **Proven by destroying a data root and bringing it back** — the account signed in and the stored race was readable. BACKLOG PART TWO holds the evidence. | `reports/evolution/DELIVERY-BACKUP-1.md` | **done** |
| ~~**No UPGRADE path**~~ — ★★ **CLOSED** by the same merge `616f6ea8` | `DEPLOYMENT.md` gained *Backing up, and upgrading*: eight steps in the order they are done, **ending with how to go back**. An upgrade procedure without a way back is a one-way door. | `docs/DEPLOYMENT.md` | **done** |
| ~~**`DEPLOYMENT.md` is not executable as written**~~ — ★★ **ALL FOUR CLOSED**, checked one at a time, by merge `842371e6` | **(a)** it never said to install dependencies — `npm ci --prefix` now appears four times; **(b)** `openssl` is named at `:82` as absent from a default Windows box; **(c)** *"Node 20 or newer"*, taken from the declared `engines`; **(d)** the `RA_BOOTSTRAP_TOKEN` prefix defect — it is `export`ed now, so the printed setup `curl` no longer sends an empty token. | `docs/DEPLOYMENT.md` | **done** |
| ~~**No browser test runs in CI, dev or production**~~ — ★★ **CLOSED 2026-09-23 (DELIVERY-BROWSER-GATE-1), and NARROWED rather than deleted** | A browser now runs automatically: `.github/workflows/browser-gate.yml` builds the client and runs the PRODUCTION arm's curated fast set on every push to master, daily, and on demand — proven stable first (5 runs on an unchanged tree, 5 of 5 green, 82 tests, no retries) and therefore allowed to BLOCK a pushed commit. ★★ **WIDENED 2026-09-25 and the SCOPE question is CLOSED: the gate now covers 10 specs — every one that does not wait for a real race — at 110 tests and 3.8 min, against 7 / 82 / 3.1 before.** One list (`client/package.json:54`), whose only consumer is the post-merge workflow. ★ The three FAILING prod-arm specs were deliberately left out and keep their own open row. ★ The pre-merge half is not merely undone but impossible as a wiring job — the pre-merge gate runs NO Playwright specs at all (`verify.mjs:257`, `GATE_GUARD = "viewer-invariants"`) — and the decision is to not build one. → [BROWSER-GATE-PREMERGE-1.md](../reports/evolution/BROWSER-GATE-PREMERGE-1.md); the rest stay night work by R12a. It does not run on `pull_request` or on feature branches, so a browser regression is caught at master rather than before it. | run `35903843784`, attempts 1–5; the widened set measured locally 2026-09-25, 110 passed / 0 failed | **CLOSED — the gate covers every non-race-waiting spec** |
| **Going online — one subject** (was four rows: no public address, VPS deployment, `RA_PUBLIC_ORIGIN`, admin auth hardening) — ★ **backed by PART ONE's GOING ONLINE row** (§0 row 1; re-checked 2026-10-12, A3-25) | ★★ **THE PURCHASE IS NECESSARY AND NOT SUFFICIENT.** `docker-compose.yml` has exactly ONE service and no TLS-terminating proxy; `DEPLOY-NOTES.md` → § "4 · HTTPS — the server has none, and that is a design decision, not an omission" lists FOUR more things that do not exist yet and are still needed after the domain arrives. ★★ **And the risk is not what was written:** sign-in does NOT stop working over plain HTTP — `RA_COOKIE_SECURE=false` is honoured explicitly (`server/src/auth/cookiePolicy.js` → `resolveCookieSecure`); that claim holds only if the cookie is left `Secure`, the production default. The real cost is that the password and the session cross the wire readable. ★ The proxy is deliberately NOT chosen (`DEPLOY-NOTES.md` → § "4 · HTTPS — the server has none, and that is a design decision, not an omission"). ★ Auth narrowed to two checkable items: ~~CSP is off~~ (answered 2026-10-12: on, `server/src/csp.js`, accepted and merged), and no written pre-exposure bar exists live in `docs/`. | `git grep racearena.example.com`; `scripts/configure.mjs` | **his word + a purchase, then four build items** |
| ~~**HTTPS is not arranged**~~ — ★ **STRUCK 2026-10-12 (A3-25): it is the GOING ONLINE row above**, which carries the domain, the proxy and HTTPS as one subject. Its claim that sign-in *stops working* over plain HTTP was corrected there (`RA_COOKIE_SECURE=false` is honoured; the real cost is that the password and the session are readable on the wire). | ~~Over plain HTTP, `Secure` cookies are never returned, so sign-in does not merely become insecure — it stops working. Needs a domain, a proxy choice (Caddy or nginx+certbot) and a decision on where `RA_DATA_DIR` lives.~~ | `docs/DEPLOY-NOTES.md:173` | folded into the row above |
| ~~**`deploy.yml.disabled` cannot be revived by renaming**~~ — ★ **STRUCK 2026-10-12 (A3-25): CLOSED 2026-09-25 (TRUTH-UP-1)** — the file says of itself that it is a record, not a pipeline, and the row had no closing condition anyone wants ([BACKLOG.md](BACKLOG.md) PART TWO) | ~~All four of its stated blockers still stand; `scripts/deploy.sh` does not exist.~~ | `ls` on both paths | **closed** |

**★ SETTLED, so nobody re-opens them:**
**The licence is decided** — `AGPL-3.0-or-later`, chosen by the owner on 2026-09-01, full unmodified
text in `LICENSE`, SPDX identifier and copyright (`2026 weudlll-cyber`) in `README.md`. The
`<year> <name of author>` at `LICENSE:633` is the licence's own unmodified appendix template and is
supposed to look like that. **The security decisions in `docs/AUTH.md` are all settled** — the
document has no open marker of any kind across its nine sections; what remains are deployment
choices, and they are in the table above rather than in `AUTH.md`. **The image is standalone** —
verified by running it with no mounts and no environment (PUBLISH-STEPS-1).

---

## THE NIGHT'S SCOREBOARD

★★★ **THE DONE AND GONE COUNTS ARE LARGE, AND THAT IS THE FINDING.**

| | count |
| --- | --- |
| candidates harvested | **58** |
| **STILL OPEN** | **41** |
| **ALREADY DONE** | **9** |
| **PREMISE GONE** | **8** |
| living documents corrected | **4** |

★ **Two of the 41 closed the same day, 2026-09-24**, by the owner's decisions on the breakaway
thread — the pair case and the thread itself. The table is left at the figures the harvest actually
produced rather than edited down, because it is a record of that night's count; this line is what
keeps it from reading as current.

**Roughly three in ten of the things this project was carrying as open were not open.** The largest
single cause is the same one as on 2026-09-05: a claim written down once and then quoted rather than
re-checked.

**The nine ALREADY DONE, with what closed them:**

1. *"Does the race seed read right on screen?"* — answered 2026-08-27 on the production build; the
   build landed by `7a3942fa`. The previous page listed it as waiting on him, five days after he
   answered it.
2. *"resolve-converge is unmerged, his eye owed"* (`239644aa`) — **in master**, by `d7eca25d`.
3. *"run-in state is unmerged, his eye owed"* (`e91e7a61`) — **in master**, by `eea0acf2`.
4. *"finish-readable is unmerged, his eye owed"* (`84b7c8f0`) — **in master**, by `69e4b27b`.
5. *"FINISH-MOTION-1 stage 2 awaits the owner's eye"* (`a65c013c`) — **in master**, by `e2ad9cfd`,
   whose message reads **OWNER-APPROVED**.
6. *"`feat/remove-prestaging-comebacker` is left at origin with undecided product code"* — origin has
   only master; it is preserved as `archive/remove-prestaging-comebacker`.
7. *"`night/2026-09-14-history` is left at origin"* — not at origin and not under any archive tag.
8. *"The definitive N=300 on the two arms that survived the screen"* — run; CHASE-BUILD-1 §3.
9. *"Nothing measures MOTION, only per-frame values"* — closed by FINISH-MOTION-1; the render
   fingerprint reaches the ending.
   ★★ **THE HARVEST'S REASON WAS WRONG AND ITS VERDICT TURNED OUT RIGHT — both dated 2026-09-25,
   written beside the harvest rather than over it.** FINISH-MOTION-1 reaches the ENDING, one phase,
   so it did not close a whole-race subject; the row stayed open and was measured
   ([JUDDER-TRUTH-1](../reports/evolution/JUDDER-TRUTH-1.md)).
   ★ **The measurement:** the shipped check grades Δoffset against a **1280 px** bar that **61,429
   frame steps across ten tracks never approach** (worst 66%, median 0.6%); the pan channel is clean
   everywhere; the zoom channel carries one recurring event in LEADER_ZOOM at 24-26 s on five of ten
   tracks.
   ★★ **CLOSED the same day on the owner's eye.** He watched the five worst moments on his own Quick
   Test and found **no judder visible**; the zoom changes are visible and not objectionable. The
   check **STAYS** — it is a catastrophe line, not a judder detector, and silence is its normal
   state. Now in [BACKLOG.md](BACKLOG.md) PART TWO.

**The eight PREMISE GONE:**

1. *"Why Garden Path does not finish"* — **it finishes.** All 60 garden-path races measured on
   2026-09-23 (30 quiet, 30 wild) run to a finish; the default racer is the beetle.
2. *"The middle stage of the action ladder — running now"* — that night ended; the measurement is
   `reports/night/ACTION-KEYS-1.md`.
3. *"Replace the `RA_PUBLIC_ORIGIN` placeholder — one value, half a day"* — there is nothing in the
   repository to replace, and `npm run configure` already applies the real value.
4. *"System Settings is the only tooltip section untouched"* — six sections have none.
5. *"The racer-config move is 39 files"* — it is 80.
6. *"60 MB of backgrounds"* — 51.6 MB, and they are JPGs, not the PNGs the plan names.
7. *"`ci.yml` names the production browser arm in a comment"* — it does not name it at all.
8. *"TODO tags and skipped tests are somewhere in this tree"* — neither exists. A whole-tree
   case-insensitive sweep finds **no `TODO`/`FIXME`/`HACK`/`XXX` marker in any source file** and **no
   `.skip`, `.todo`, `xit`, `xdescribe`, `skipIf` or `.only` anywhere**.

**The four living documents corrected in the same night:** this page (replaced), `docs/MORNING.md`
(the two branches it says are at origin), `docs/BACKLOG.md` (the racer-config file count), and
`reports/` left untouched by rule — corrections to reports live here instead.

---

## WHAT THIS PAGE DOES NOT ESTABLISH

- **Nothing here is a judgement about what the product SHOULD contain.** Every entry is a thing
  already written down somewhere, re-checked. Deciding that something should be dropped, added or
  redesigned is his, not this page's.
- **Nothing in section 3 has been judged.** Those need his eye by definition, and a gap measured in
  pixels is not a verdict about how a race looks.
- **The clean-machine result is one machine.** See the caveat in section 5; a Linux or ARM host is
  untested and the native modules are where that would bite.
- **The scoreboard counts candidates, not importance.** Nine done and eight gone out of 58 says the
  list was stale; it says nothing about whether the 41 that remain are worth doing.
- **`reports/` is append-only and was read, never edited.** Where a report's status line is now
  wrong — FINISH-MOTION-1's *"awaiting the owner's eye"* is the clearest — the correction is here and
  the report is left as the dated record it is.
