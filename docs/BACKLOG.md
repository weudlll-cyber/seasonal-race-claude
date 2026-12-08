# RaceArena — Backlog

**Owns:** the living list of open work with the evidence behind each item, **AND — since 2026-08-23 (D24, ROADMAP-FOLD-1) — the phase history too, with the phase-status table folded in on 2026-08-27 by ROADMAP-FOLD-2.** [ROADMAP.md](ROADMAP.md) is now a REDIRECT and owns nothing at all.

> **✅ Baseline — see REBASELINE.** Absolute sim numbers scattered in this document (band-reach, runaway, P1-contest, physics-tax, gate results) are retired history from before the current shipped world. **So is every 16-hex FINGERPRINT below**: each one is the value at the moment that entry was written, not a claim about now. The current values live in [docs/fingerprints.json](fingerprints.json) and in no document. The live baseline is the [reports/parity/REBASELINE.md](../reports/parity/REBASELINE.md) top block — the shipped world (COMBO15 + margin hysteresis + lateral acceleration cap).

Living list. Phase context and completion status now live HERE: the planned server/deployment/tenant arc in PART ONE (*Phases 5–7*), the completed-phase narrative in PART TWO (*Phase history — moved whole from ROADMAP*).
Items ranked by urgency within each bucket. ✅ = done, 🔜 = next, ⏳ = waiting on dependency.

**SINCE 2026-08-23 THIS FILE HAS TWO PARTS.** PART ONE is everything still open; PART TWO is
everything closed, with what closed it. A subject appears in exactly one of them.

---

# PART ONE — OPEN

**Everything still live.** The items needing HIS WORD come first; the rest follow in the order
they were already in. **A subject appears in exactly one of the two parts** — if you cannot find
something here, it is in PART TWO with what closed it.

**On `verify:` lines.** An open item carries either a command whose output decides it, or a
stated reason why no command can. Where a whole section shares one reason, it is stated once at
the section head rather than copied onto every item — copying it would suggest each was
considered separately, and that would not be true.

---

## NEEDS HIS WORD — decide these first

**ONE section is entirely his and leads PART ONE** — HOW MUCH ACTION, immediately below,
and one of its four questions is still open. The rest of the items that need his word are
**indexed here and left where they are**, which is a deliberate choice rather than a shortcut:

**WHY THEY ARE NOT MOVED.** Each of them sits inside a section whose surrounding text is the evidence
for it — the audit episode that produced the CI questions, the sweep that produced the OUTCOME
climb-capacity question, the beat timing behind the comeback-shot question. **Cutting the item out
and leaving the evidence behind would make the decision look smaller than it is**, which is exactly
how a question gets answered without being understood. So they are linked from here and kept in
place. *(Conservative option at a fork, stated as required.)*

**IT SAID "TWO SECTIONS" UNTIL 2026-08-23.** The second was *Owner eye-test coverage*, which is
now closed by D13 and lives in PART TWO.

**THE INDEX — every open item below that only he can move.** **REWRITTEN 2026-08-23: every row the
previous version carried has been answered**, and the answers are PART TWO's DECISIONS, from D10
onward *(a range was written here and went stale twice — the decisions now run past D30, so the
series is named rather than bounded)*. The
table is not deleted-and-forgotten — each old row is listed below with the decision that took it,
because a question that vanishes from an index looks like a question nobody asked.

| the question | where it lives |
| --- | --- |
| ~~the authored BEATS never reach the camera — hand them through, or leave the detector inferring?~~ | **DECIDED BY THE OWNER 2026-09-25 — they stay as they are, the camera goes on inferring.** *Closed by the owner's decisions of 2026-09-25*, and the claim itself corrected there. |
| ~~a normal race now draws and shows a seed — does it read right ON SCREEN?~~ | **✅ ANSWERED 2026-08-27. He judged it on the production build and accepted it: the drawn seed reads correctly on the setup panel, and it survives a browser restart.** Both halves of D23 are now confirmed on screen, not merely in the source. The build landed on master by `7a3942fa`; nothing was lost when `feat/race-seed` was swept. See `reports/night/SEED-REAL-RACE-1.md` |

**AND THESE ARE NO LONGER HIS — they are waiting on a MEASUREMENT or on a later block, not on a
word from him:**

| the question | what it is waiting on now |
| --- | --- |
| the action dial: what it maps onto | the table in `reports/night/ACTION-KEYS-1.md`, then a design block — **PART TWO D10** |
| the action dial vs the fairness gate | **answered — PART TWO D11.** The dial is bound by the gate; each stage passes on its own or does not ship |
| saved races and replays under the dial | **half answered — PART TWO D12.** The stage is stored with the race; what happens to the FINGERPRINTS is a ship question and stays open |
| the proposed owner eye-test session | **superseded — PART TWO D13**, and replaced by a standing principle ([VERIFY-RULES.md R5a](VERIFY-RULES.md)) |
| should `npm run dev` REFUSE to start when the build identity is unreadable | **answered NO — PART TWO D5** |
| the juxtaposition rule for reports | **adopted — PART TWO D19**, now [VERIFY-RULES.md R16](VERIFY-RULES.md) |
| a re-minting block names invariants that must not move | **adopted — PART TWO D20**, now [VERIFY-RULES.md R17](VERIFY-RULES.md) |
| the company guarantee on a SPREAD field, and the 5 → 15 recommendation | **his 5 stands — PART TWO D15**; **measurement PUBLISHED 2026-09-25 as [COMPANY-SPREAD-FIELD-1](../reports/evolution/COMPANY-SPREAD-FIELD-1.md).** The row closes on the measurement question — his 5 remains |
| camera timing levers — the comeback shot appears late | **replaced — PART TWO D14.** The sliders would have shown the wrong thing sooner |
| E3 — the `trajectoryMult` half | **accepted as design — PART TWO D16.** Documented in [RACE-ACTION.md](RACE-ACTION.md) |
| OUTCOME climb-capacity — drama-at-leader vs deep-band reach | **closed — PART TWO D17.** The lever it proposed is not ordered |
| the audit-gate policy for DEV dependencies | **answered — PART TWO D21.** Dev advisories report; the build is not ordered here |
| the `body-parser` LOW advisory | **answered — PART TWO D22.** No action; revisit at the next `server/` bump |
| ~~the seed for the normal "Start Race" path, and seed persistence~~ | **✅ CLOSED 2026-08-27 — PART TWO D23, both halves.** Built and merged by `7a3942fa` (`feat(SEED-REAL-RACE-1)`): `SetupScreen.jsx` passes a drawn `racePlanSeed` instead of the legacy `0`, and both values live in `localStorage`. **Accepted on the production build on 2026-08-27** — the seed reads correctly on the setup panel and survives a browser restart. Nothing is outstanding |
| merge ROADMAP into BACKLOG | **DONE — PART TWO D24.** ROADMAP-FOLD-1 (2026-08-23) moved 35 sections; ROADMAP-FOLD-2 (2026-08-27) folded the last table and left a redirect |
| `D7d` — 100-racer performance | **downgraded to an observation — PART TWO D18.** Nothing is ordered |

**Nothing else in PART ONE is blocked on any of these.**

### THE SEVEN THAT ARE HIS — moved here whole on 2026-09-02 by BACKLOG-VERDICTS-1

**Moved, not rewritten.** Each entry below is verbatim from where it stood in PART ONE, with a verdict
line added above it. They were gathered into one place so they can be answered in a sitting, which is
the instruction this pass was given; the reasoning above for keeping such items in place is left
standing so a later reader can see the trade that was made. **Nothing else in PART ONE waits on him.**

**★ FOUR OF THE SEVEN WERE CLOSED ON 2026-09-05 — PART TWO D31 — AND WHAT THEY HAD IN COMMON IS
WORTH KNOWING ONCE.** Three of them attributed a question to the owner with no date and no source:
one said he "has raised" a simplification, and two recorded a parked item and a deferred design
question with nothing behind them. One of those contained no content at all — it recorded that a
symptom existed without recording the symptom. That is a fact about how this set was assembled, not
a rule for anybody to follow.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — NEEDS HIS WORD:** the repair moves the hash, so it is a mint and only he can order it. Re-verified at source today: `scripts/render-fingerprint.mjs` still builds the frame camera as a hand-written literal with three members (`hudState`, `comebackLockedRacerIndex`, `detectBattleGroup`); `frameCameraInputs` is imported by five client files and by that instrument not at all. The guard half still needs only BUILDING.

- [x] ★★ **ONLY THE GUARD HALF WAS LEFT — CLOSED 2026-09-24 (NIGHT-2026-09-24D, PIECE 6).** The repair
      itself was done on 2026-09-05 (`d2f10ab2`); this entry then went stale for three weeks. NIGHT-
      2026-09-24D built the guard: `scripts/check-frame-camera-inputs.mjs` scans `client/src/` for any
      `.js`/`.jsx` file that spells `anchorRacerIndex:`, `comebackLockedRacerIndex:` or
      `runInArrived:` as an object-literal key outside the ONE home (`frameCameraInputs.js`) and
      three named exceptions. **Sabotage-proven** by `scripts/check-frame-camera-inputs.test.mjs`: a
      hand-written literal in a fixture makes the guard exit 1; if it did not, the guard would be
      decoration. The four fingerprints did not need to move — the runtime repair already had.

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — NEEDS HIS WORD:** the choice he is asked for is unchanged — a short typable identifier that refuses to exist when it would lie, a long copyable one, or both. **Sharpened since it was written:** SEED-PARITY-1 (`0e11777b`, 2026-09-02) showed the seed field itself agrees across paths and the ROSTER is what diverges, so five of seven river-run seeds name races the browser cannot produce.

---

**CLOSED BY THE OWNER 2026-09-05 — PART TWO D31.**

- [x] ~~**Coarser fairness bands.**~~ **CLOSED — not traceable.** The entry asserted the owner had
  raised it and carried no date, no source and no evidence. PART TWO D31.
- [x] ~~**The story layer (owner-cast narrative toolkit).**~~ **CLOSED — the subject is implemented by
  the director.** PART TWO D31.
- [x] ~~**Camera block reset.**~~ **CLOSED — not traceable; the entry records no symptom, so there is
  nothing to investigate.** PART TWO D31.
- [x] ~~**Camera-weights design question — relative vs absolute weighting (deferred).**~~ **CLOSED for
  the same reason — no date, no source.** PART TWO D31.

## DELIVERY-CLEAN-1 — the shippable-state audit (2026-09-26)

★★ **Every row here came from [DELIVERY-CLEAN-1](../reports/audit/DELIVERY-CLEAN-1.md), a FINDING
run over the whole repository. Group A (threatens the operator) is EMPTY — and the report says in
the same breath which checks did not run, because an empty A from an incomplete sweep is not the
same claim as an empty A from a complete one.**

★★ **UPDATED 2026-09-27 — ALL ELEVEN PIECES ARE NOW PERFORMED.** The note that stood here said
the chain did not finish and named pieces 4, 5, 7, 9, 10 and the sub-sections 2.9, 2.11, 3.5, 3.6,
6.1 and 6.4–6.8 as unfinished. **Every one of them has since run**, §10 ran a second time over the
late pieces, and §11 was rewritten from scratch rather than amended. What remains unfinished is
named inside the report as UNKNOWN per piece, not as a missing piece — chiefly that **226 non-test
script headers were never read against their bodies** (§7.1) and that an address which resolves is
not an address which is right (§9.1).

- [x] ★★ **B5 — RE-RUNNING A RACE FROM ITS IDENTIFIER: VERIFIED 2026-09-27, AND IT WORKS.**
      This row read "UNVERIFIED — the single most valuable unfinished check in the chain", because
      it is the remedy every other result-integrity finding leans on. **It was tested against a
      real stored race from the owner's own database** — `W57FQA`, seed 9, 40 racers, stage
      `quiet` — exported with its roster, racer-type blob and whole `worldConfigs` and replayed
      through `scripts/diag/replay-stored-race.mjs`: **40 of 40 positions and 40 of 40 finishing
      times identical, to the millisecond** (§3.6).
      ★ **What it settles and what it does not.** It proves the ENGINE reproduces a stored record
      from that record's own inputs. It does **not** prove the record describes the race anybody
      watched — replaying a fabricated result (B1) would reproduce the fabrication faithfully.
      **The replay answers "did the engine do this", never "did this happen."** B1's remedy is
      therefore real, and bounded in a way the owner should know before leaning on it.

- [x] ★★ **B7 / P2 — CLOSED 2026-09-27 (DELIVERY-CLEAN-3 piece 2). THE THREE UPLOAD RESPONSES ARE
      ONE.** The row read "the upload size-and-type BOUND exists in three copies"; DC2 arc 1
      corrected that — the **bound** was already single-homed in `server/utils/imageUpload.js` and
      only the **error RESPONSE** was triplicated, so the risk was never that one route accepted a
      bigger file, only that one answered differently.
      ★ **What was done:** `uploadSingleImage(upload, field)` added to `server/utils/imageUpload.js`,
      the module that already owns the bound — so the rule that RAISES an error and the rule that
      ANSWERS it now sit together and cannot drift. The three 19-line anonymous middlewares at
      `brands.js:314`, `racers.js:281` and `tracks.js:595` are each one call.
      ★ **Behaviour-preserving, and proved by DRIVING it rather than by reading it:**
      `uploadErrorResponse.test.js` posts an oversized file and a disallowed type to all three
      routes and asserts the three responses are **identical**, status and body. Sabotaging one
      route back to its own handler reddens it and names that route. Server suite 869, all green.
      ★ **The arc-1 agreement test was DELETED, not repaired** — its own header said it was expected
      to go red the day this merge happened, because once there is one handler there is nothing to
      keep in agreement. The new test is strictly better evidence: text matching could not have
      caught a route wrapped in a different error handler, and this does.

- [x] ★★ **B9 — CLOSED 2026-09-27 (DELIVERY-CLEAN-3 piece 1). THE STARTUP NOW SAYS IT.** The
      finding: the whole cookie-`Secure` posture hangs on `NODE_ENV === 'production'`, which is set
      in **no shipped file**, so the default deployment serves sign-in in clear — and
      `startupReadiness.js` warned about three things and never about transport. **Nothing broke,
      which is why nobody noticed.**
      ★ **What was built:** a fourth readiness line. When the resolved cookie is literally `false`
      it names the consequence first — *"SIGN-IN TRAVELS UNENCRYPTED — the password and the session
      cookie are readable by anything on the network path"* — then the switch that fixes it and the
      section that explains it. Silent on `RA_COOKIE_SECURE=true`, silent under
      `NODE_ENV=production`, and ★ **silent on `'auto'`**, where trust-proxy decides per request and
      a warning would be the noise this file's header exists to prevent.
      ★ **NO RUNTIME BEHAVIOUR CHANGED.** The cookie default is untouched; only an advisory line
      appears. Changing the default remains the owner's decision and is NOT part of this.
      ★ **The rule moved to one home:** `server/src/auth/cookiePolicy.js` now owns
      `resolveCookieSecure`, re-exported by `session.js` so every caller is unchanged — it had to
      move because `startupReadiness.js` must not import `session.js`, which pulls in
      `better-sqlite3` and would break that file's promise to be judgeable without an environment.
      The alternative was a second copy of the rule.
      ★ **Sabotaged both ways:** forcing it never to fire reddens the FIRES test; forcing it always
      to fire reddens all three SILENT tests. 7 new tests; the server suite is 870.
      ★ **And adding it changed what "fully configured" MEANS** — seven of the ten existing
      readiness tests failed the moment the line existed, because their fixture had never answered
      the transport question. Updated deliberately, not weakened.

- [x] ★★ **THE README — DECIDED 2026-09-27: IT MATTERS, SO REWRITE IT. DONE THE SAME DAY.** §9.4 checked 24 of its
      claims, found 3 wrong, repaired them, and judged a wholesale rewrite to be churn against a
      document with that defect rate. **That judgment was overruled:** this is the page a stranger
      reads first, so a wrong sentence in it costs more than a wrong sentence anywhere else.
      ★ **REWRITTEN 2026-09-27**, 186 → 208 lines, with the method and every checked claim recorded
      in [README-REWRITE-2026-09-27.md](../reports/audit/README-REWRITE-2026-09-27.md). Sections:
      what it is · how to run it · how to test it (with the guard table and why bare `verify` green
      is not CI green) · how it is deployed (no production compose, no HTTPS) · how results are
      kept and restored · where the documents live · what this is not.
      ★★ **BOTH "DROPPED CLAIMS" WERE RE-EXAMINED 2026-09-27 AND BOTH FINDINGS WERE WRONG.**
      They read: *"up to 3 layered effects per track"* found nowhere in the code, and *"no mobile
      layout by design"* contradicted by nine CSS files carrying `max-width` queries.
      - **The 3-effect cap EXISTS.** It is enforced in the authoring control
        (`EffectConfig.jsx` → `EffectConfig`, `handleAdd`, `TrackEditorToolbar.jsx` → `TrackEditorToolbar`) and again on save
        (`trackEditorSave.js` → `buildTrackFromEditorState`). I searched `modules/track-effects/`, `TrackEditor.jsx` and
        `defaults.js` and **never opened `components/EffectConfig/`** — while
        `docs/TRACK_EDITOR.md` → § "Editor UI Scope — Version 1" names that very component. `ARCHITECTURE.md` → § "Key Design Decisions" was right all
        along and now records where the limit lives.
      - **The nine was the wrong measurement.** It counted the CSS *property* `max-width`, which
        limits an element's width and says nothing about screen size. **Three** files carry an
        actual `@media (max-width: …)` breakpoint. Dropping the owner's original sentence was still
        right — it claimed an intent nothing establishes — but the number given for dropping it
        did not support it.
      ★ **And `docker compose up -d`, written into the README unexecuted, WAS RUN on 2026-09-27** —
      port 4099, data mount redirected, because a plain run would have bind-mounted the owner's
      live `server/data` and this server writes at boot. Container `Up (healthy)`, log
      `serving the built client`, everything it created removed. The README's install section no
      longer contains an unexecuted command.

---

## HOW MUCH ACTION — a host-facing control (2026-08-22, the owner's order)

**verify (section-wide):** no command can decide these — **they are design questions, not claims about the tree.** The section closes when the dial is specified, and question 2 is already answered in place.


**THE REQUIREMENT, in his terms.** One control over **how much race action a race has**, reachable by
a **normal host** in the ordinary setup flow — **not a developer knob**. It has been raised before and
lost each time; this section is its home, and it is the reason the section sits first.

**NOTHING IS DESIGNED HERE.** No mapping, no key, no default, no range, no wiring. What follows is the
facts a later block would start from, and nothing else.

### The candidates — UNVERIFIED

**Every key below is a CANDIDATE ONLY.** They were gathered by reading `defaults.js` for keys that
plausibly govern how much action a race has. **No claim is made that any of them belongs on the dial,
that the list is complete, or that they are independent of one another** — several plainly are not.

**Their VALUES are deliberately absent and the addresses are given instead:** a config value has one
home, `client/src/modules/storage/defaults.js`, and no document may restate it (CONFIG-TRUTH-1). The
line numbers are the address; read the value there.

| candidate key | where | what it plausibly governs |
| --- | --- | --- |
| `gapRerollEnabled`, `gapRerollStrength`, `gapRerollThresholdLengths`, `gapRerollMode` | `storage/defaults.js` | how hard a gap is closed by re-drawing |
| `b2AttackHeroes`, `b2AttackPeakRank`, `b2AttackFinalRank` | `storage/defaults.js` | how many attackers rise, and how far |
| `reRollVariationPercent`, `reRollIntervalDivisor` | `storage/defaults.js` | how much and how often tempo is re-drawn |
| `choreoIntensity`, `choreoPackBandStrictness` | `storage/defaults.js` | how strongly the plan shapes the field |
| `pulkFrontPool`, `pulkLeaderBrake`, `pulkChallengerBoost`, `pulkEnvelopeMaxEffect` | `storage/defaults.js`, `pulkFrontPool` | the lead-rotation mechanism's reach and its realism clamp |
| `chaosSteerGain` | `storage/defaults.js` | the steering noise added to the field |

### The two surfaces, with addresses

- **HOST-FACING:** `client/src/screens/SetupScreen/SetupScreen.jsx` → `SetupScreen` renders the **Race Settings**
  panel, which delegates to `client/src/screens/SetupScreen/RaceSettings.jsx`. **That file is 86 lines
  and carries THREE controls today — Race Duration, Number of Winners, and an optional Event Name.**
  This is the surface the requirement names, and it is nearly empty, which is the useful part of
  this fact. ★ **2026-10-06 (REMOVE-WINNERS-SETTING-1): Number of Winners is removed by the owner's
  decision of that day** — the podium is three places everywhere — so the panel's own settings are
  Race Duration and the Event Name.
  **CORRECTED 2026-08-23, re-counted at source.** It said *"exactly ONE control today — Race
  Duration, at `RaceSettings.jsx` → `RaceSettings`"*. The line number was right and the count was wrong: the same
  file renders a winners stepper and an event-name field below it. **The correction is kept visible
  because of what it nearly cost** — the sentence was the evidence for "the host surface is nearly
  empty", and a wrong count is a bad reason for a right conclusion. The conclusion survives the
  correction; three controls is still nearly empty beside the Dev Screen.

- **DEVELOPER-FACING:** `client/src/screens/DevScreen/sections/DynamicsTuningSection.jsx` and
  `BehaviorTuningSection.jsx`. Every candidate above is reachable here today, and reaching them
  requires the Dev Screen — which is exactly what the order says is not enough.

  **★ THAT LAST CLAUSE IS NO LONGER TRUE, AND THE REQUIREMENT IS MET — corrected 2026-09-02
  (DOC-TRUTH-1).** The Dev Screen stopped being one undifferentiated developer surface: it has an
  **operator tier**, and `client/src/screens/DevScreen/DevScreen.jsx:44-47` declares **Race Defaults**
  with `tier: 'operator'`. Read at source today it is the FIRST operator-tier section and therefore
  the landing section, and it is what writes `raceActionStage` into the stored race defaults
  (`DevScreen.raceAction.test.jsx:68,123`). **So an ordinary operator reaches the dial without
  developer access**, which is what the order asked for. **The owner confirmed on 2026-09-02 that
  this satisfies his requirement.**

  **What made it false, dated, because the sequence is the interesting part.** The sentence was
  written on **2026-08-22** (`e826f23c`) and was TRUE that day. The operator tier already existed —
  it landed 2026-08-17 — but there was no action control in it. **`RACE-ACTION-CONTROL-1`
  (`b49bf4a5`, 2026-08-24) put `raceActionStage` into the operator-tier Race Defaults two days
  later**, and this sentence was not revisited. **False for nine days.** It is kept rather than
  deleted because the two surfaces it names are still the two surfaces, and because the ORDER it
  records is what that commit was answering.
  **Nothing else in this section changes** — open question 1, the mapping, is untouched: having a
  home is not having a decision about what the dial does.

### The open questions — THREE OF FOUR ARE NOW ANSWERED (2026-08-23)

**Struck rather than deleted, per D4.** Each answer names the decision that took it; the reasoning
lives there and is not restated here.

1. **What does one dial map onto?** **STILL OPEN — but no longer his to answer unaided
   (PART TWO D10).** The candidates are not independent: `gapReroll*` and the pulk rotation both
   close gaps, by different means. A single control is a mapping decision, not a selection — and it
   is a decision that cannot be taken from a reading of `defaults.js`. **It waits on a
   MEASUREMENT:** which candidate keys move the project's own action measure at all, by how much,
   and where two of them do the same job. That table is
   `reports/night/ACTION-KEYS-1.md`; the design block starts from it.
2. **~~Is the range discrete or continuous?~~ ANSWERED — THREE STAGES: quiet / medium / wild.**
   On record since **2026-07-06**. **The reason is the gate:** a STAGE can be measured against the
   fairness gate one stage at a time, so three stages means three gate runs with a verdict each. A
   continuous dial has no such decomposition — it would have to be sampled, and every value between
   the samples would ship unmeasured. Race Duration beside it being discrete is a consistency
   argument; the gate is the reason. **And D11 is what makes that reason pay off** — see below.
3. **~~What does the dial do to the band-fairness promise and its gate?~~ ANSWERED — THE DIAL IS
   BOUND BY THE GATE (PART TWO D11).** Of the two options this question named, the owner took the
   first: **each of the three stages must pass the fairness gate on its own, or that stage does not
   ship.** The gate does NOT become a function of the dial, and its thresholds — which live in
   [FAIRNESS.md](FAIRNESS.md) and nowhere else — are untouched by it.
4. **What happens to a saved race, a replay, and the fingerprints when the dial moves?**
   **HALF ANSWERED.** The **stage is stored with the race**, like the seed, so a replay is
   unambiguous (PART TWO D12). **The FINGERPRINT half is still open and is deliberately not
   answered here** — a host-facing control that moves the race is a ship-ceremony question
   ([SHIP-CEREMONY.md](SHIP-CEREMONY.md)), not a storage one, and it is the design block's to
   raise once the mapping in 1 exists.

**NOTHING ABOVE IS A PROPOSAL.** It is the record of an order, the facts a later block starts from,
and the four decisions of 2026-08-23 that narrowed it.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (the section):** question 1 waits on a MEASUREMENT, not on him — the table is `reports/night/ACTION-KEYS-1.md` and the design block starts from it; question 4's fingerprint half waits on question 1. Nothing here is blocked on a word from him.

---

## THE HYGIENE PHASE IS CLOSED (2026-09-04)

**The audit is finished, both of its open ends are closed, and the next thing to happen here is the
game.** This section is a STATE, not work: it records what the phase established so nothing has to be
remembered, and it proposes nothing. Full record:
[reports/audit/AUDIT-VERDICT-1.md](../reports/audit/AUDIT-VERDICT-1.md) with its two corrections,
[reports/evolution/CLOSE-AUDIT-CHAIN-1.md](../reports/evolution/CLOSE-AUDIT-CHAIN-1.md) and
[reports/evolution/IMAGE-NO-TESTS-1.md](../reports/evolution/IMAGE-NO-TESTS-1.md); the day-to-day
version is [MORNING.md](MORNING.md).

### The axes the audit found CLEAN

Duplicated facts (27 census disagreements → 0) · duplicated logic (0.37%, all in `scripts/`, none in
the product) · dead code · wired tests (320 files, 0 unwired) · security (0 exploitable) ·
mechanical document claims (2,789 checked, 2 false).

### What is held by a guard that PROVABLY FIRES

**22 of 26 guards were sabotaged and all 22 went red; 0 are inert.** In particular: the race cannot
move without a fingerprint saying so, and `render-fingerprint` is no longer the exception — a
one-pixel scoreboard shift moves it. A route cannot join without a role. A report cannot land
unindexed. An artwork byte cannot change without its seed version being raised. **And since
2026-09-04 the ROUTER's output is held too** — a track seed selecting the three fingerprints is
asserted, where two one-token sabotages used to pass all 44 tests.

### ★ WHICH AXES NOTHING HOLDS — the sentence that matters

- **Documents rot, and only a person catches it.** The mechanical classes are guarded; **a sentence
  is not, and cannot be** — prose has no enumerable population, so there is no denominator to check
  against. The rate is 0.07% today and was 97 false claims at a median age of 43 days three weeks
  ago. **The difference is not a guard. It is that somebody has been checking.** The one route that
  would work is converting claims into a checkable form, so the count measures adoption rather than
  truth; that is continuous discipline, not a project.
- **File and function growth is watched by nothing.** `sim-fairness.mjs` reached 6,195 lines with a
  2,766-line function and no instrument noticed, because none is looking.
- **Dependency advisories** are reported daily and gate nothing.
- **`.dockerignore` — the file that decides what the image contains — is held by no guard.** Nothing
  routes on it and `check-container-paths` does not read it (IMAGE-NO-TESTS-1).
- **`surfaceClasses` arrays** are outside `check-fallback-agreement` RULE A, which is scalars-only by
  its own declaration.

### What remains open — by name, with no verdict on any of it

**Listed so nothing has to be remembered. Whether any of it is worth doing is his call, and none of
these carries a recommendation.**

1. ~~**`RaceScreen` has no test that mounts it.**~~ **HALF ANSWERED 2026-09-04 ([RACESCREEN-MOUNT-1](../reports/night/RACESCREEN-MOUNT-1.md)),
   and the half that is not is the half this item actually measured.** `mount.test.jsx` now renders
   the real component past its placeholder, and three render-class sabotages of `index.jsx` all go
   red (see *`RaceScreen` is not testable — ✅ ANSWERED* in PART TWO). **BUT THE BACKGROUND SABOTAGE
   NAMED HERE IS STILL GREEN, re-measured on the night of 2026-09-04:** forcing `bgImagePath` to
   `null` at `index.jsx:435` (now `:578`, `const bgImagePath`) — which blanks every track background in the game — passes **31 files
   and 405 tests** in that directory, the new mount test among them.
   **★ AND IT CANNOT BE CAUGHT THERE.** The mount test stubs the 2D context, so nothing it does is
   drawn; it proves the screen RENDERS, never WHAT it renders. A test that asserted draw calls would
   be a worse copy of `render-fingerprint.mjs`, which draws the real bundle. So what remains open is
   **not** "mount the screen" — it is whether the render fingerprint's coverage should reach the
   background layer, which is a different question and belongs with the instrument. The file is
   **1,959 lines** (was 1,917 when this was written) and no rewrite is implied, proposed or wanted.
2. **`scripts/sim-fairness.mjs` is 6,195 lines with a 2,766-line function and no test.** **It is NOT
   product code and is on no product path** — nothing the game runs imports it. It is, however, **a
   declared `reach` entry of the world fingerprint**, so it is inside that instrument's dependency
   set and a change to it selects the fingerprint.
3. ~~dirt-oval fails gate item 7 at seed 3 — the one real thing a track exclusion still hides~~
   **CLOSED 2026-09-04 as a GRADING ARTEFACT.** Report:
   [ITEM7-MEMBERSHIP-1](../reports/evolution/ITEM7-MEMBERSHIP-1.md).

   **This item was false on both of its counts, and the corrections are worth keeping because both
   are the kind of mistake that recurs.** It was **not a picture defect**: item 7 graded
   `_abreastContenders`, and that function ends by falling back to the top two when nobody is level —
   a FRAMING device so the photo finish has somebody to hold, silent about who can win. The racer it
   demanded in shot was 3.66 body lengths back and the framing had already released him, 6,866 ms
   before the crossing, after which he sits exactly on the leader and constrains nothing. And it was
   **never specific to dirt-oval**: the payload builds that set on every drawn frame with no
   condition on track and none on camera state, and the same artefact failed **10 races of 80** —
   dirt-oval, city-circuit, space-sprint and ice-track, seeds 1 and 3, in both configs.

   Item 7 now grades the racers who can still win — the geometric loop's survivors minus every racer
   at contention weight 0 — and reads **0 failing of 80**, with **no race moving PASS → FAIL**.
   ★ **The question this was worth opening for is answered: not one off-canvas racer had a contention
   weight above zero, so no real defect was hiding under it.** Requirement 7's wording is unchanged;
   only the set that answers it changed.
4. **42 unconsumed exports in the trees the audit did not measure** — `scripts/` 37, `server/` 5,
   `shared/` 0. Measured, not acted on: two `client/` candidates turned out to be reached through a
   string a test generates at runtime, so each of the 42 needs that check individually.
5. **Gate item 2 measures the finish behaviour he accepted, under a different name.** ★ **ANSWERED
   AND ACTED ON, 2026-09-05.** He decided the acceptance reaches item 2 (PART TWO D27), and
   `scripts/endgame-sheet.mjs` now computes that cause from the crossing frame and prints it as a
   distinct outcome (GATE-WIRED-AND-CAUSED-1). ★ **The second half of this line was struck rather
   than kept, and the reason is the same block:** it read *"and luger-hill's exclusion rests on it"*,
   which describes a mechanism that does not exist. `GATE_TRACKS` NAMES the two tracks the gate runs;
   there is no exclusion list, no exception and no skip anywhere in `viewer-invariants.mjs`, so
   luger-hill is not kept out of anything and has no standing the five tracks nobody writes about do
   not also have. What luger-hill actually has is a FINDING from the sweep — item 2 at seed 9, whose
   crossing carries the accepted cause.

---

## ★ WHAT IS ACTUALLY OPEN — the whole list, 2026-09-05 (LEFTOVERS-1)

**Assembled so the next reader does not rebuild it from conversation.** Every entry was checked
against the tree on 2026-09-05 before it was listed; anything already done is not here. **This list
is complete as of that date and nothing else belongs on it.** Detail lives in the entries below and
in the reports named; this is the map, not a second home.

| what | where it stands, at source |
| --- | --- |
| **Cancel Race** — the open half of PR-G | **BUILT 2026-09-05 on `feat/playable-four-1`, UNMERGED — his eye owed.** ★ **This row was half wrong and the correction is the finding:** there is no `cancelRace` symbol (0 hits, all spellings), but a control that ends the race and returns to Setup ALREADY existed in the race HUD. What it did not do was leave FULLSCREEN, and it is the only screen that can. The fullscreen half is wired at `client/src/screens/RaceScreen/index.jsx:1763` and `:1765`, re-verified 2026-09-05 *(on 2026-10-17 at `:1486` and `:1488`, inside `toggleFullscreen`; since FULLSCREEN-USEFUL-1, 2026-10-17, at `:1563` and `:1565`)*. |
| **TLH-3** — offline fallback + status banner | **BANNER BUILT 2026-09-05 on `feat/playable-four-1`, UNMERGED — his eye owed.** `defaultTracks.js` still does not exist and was not created. ★ **The FALLBACK was already in the tree** — the track list falls back to `getCachedServerTracks()`, the geometry comes from localStorage, results come from sessionStorage, and the built-in racer types are static exports. What was missing was the TELLING: every failure was announced to the CONSOLE. So only the banner was built, per the brief's own rule against inventing work to fill a piece. |
| **A short race identifier to replace the seed** | **BUILT 2026-09-05 on `feat/playable-four-1`, UNMERGED — his eye owed, AND ONE DECISION IS HIS.** All three addresses re-verified: `SetupScreen.jsx:533` fixes the plan; `RaceScreen/index.jsx:476` and `:483` gathered config from the HOST'S storage, which is why one seed on two machines was two races. The identifier encodes all nine engine inputs EXACTLY — the config as a diff against the shipped defaults, which is lossless because those defaults are in the build, with a build stamp that REFUSES a foreign build rather than reproducing it wrongly. ★ **IT IS NOT TYPABLE, and that is his call, not a defect to fix by making it lossy:** measured at **210 characters for 4 racers, 450 for 20, 743 for 40** on shipped defaults. |
| **The comeback BEATS reaching the camera** | **MEASURED 2026-09-05 — D33's "measure first" is DONE and the decision is now his.** `comebackDetector.js:64-75` still keeps `role === 'comebacker'` and drops the `beats` array, and the beats were deliberately NOT passed through. Over N=40 the plan wrote 74 comebackers and the camera showed 11: it never names the wrong racer (0 of 11) and is early EVERY time (11 of 11, median 9.90 s before the resolve beat). The beats die in the DIRECTOR'S weighted contest, not in the detector. [COMEBACK-BEATS-1](../reports/night/COMEBACK-BEATS-1.md). |
| **Deployment — domain, TLS, where the data lives** | **Still his.** PART TWO D30 chose runtime resolution for the API address and states plainly: *"Still his, and not decided here: a domain, which reverse proxy terminates TLS, and where the data lives."* The server has no TLS and expects a terminator in front. |

**THREE ENTRIES LEFT THIS TABLE ON 2026-09-05 (PLAYABLE-FOUR-1 housekeeping), each re-checked at
source before it was moved rather than taken from a report:**

- **The render fingerprint's blind spot** — **DONE, and the mint is the owner's, taken on his order.**
  The record's `render` role carries the new value, dated 2026-09-05; the value itself lives only in
  [fingerprints.json](fingerprints.json) and is not repeated here. `render-fingerprint.mjs` now builds
  its frame camera from `frameCameraInputs(cd)` — importing the field list instead of retyping it, so
  a sixth field would reach the instrument with no edit. What the mint did NOT close is written beside
  the value: text measurement in the recorder is synthetic. See
  [MINT-RENDER-1](../reports/evolution/MINT-RENDER-1.md).
- **The missing `routing.mjs` guard** — **DONE by deletion, which is the honest outcome.** The guard
  was built, proved INERT against the tree, and removed: `dataReach` (`scripts/lib/routing.mjs:97`)
  already guarantees the property by construction, because it puts any tracked path a guard's own code
  NAMES into that guard's resolved set. A second check that can never fire is a maintenance cost
  pretending to be a safety net. Verified 2026-09-05: no `check-guard-imports` exists anywhere in
  `scripts/` or `package.json`. See [INVISIBLE-FOUR-1](../reports/evolution/INVISIBLE-FOUR-1.md).
- **`lint` and `format:check` are not in `verify`** — **DONE for the client, and the server needs
  nothing.** `scripts/lib/routing.mjs` → `SUITE_GUARDS` declare `client-lint` and `client-format-check`,
  both scoped to `client/` outside `client/e2e/`, and both were selected and passed in this chain's
  verify runs. ★ **The server is not a gap:** `server/package.json` declares exactly four scripts —
  `dev`, `restart`, `start`, `test` — so it has no `lint` or `format:check` to run.

---

## THE REST — open, in the order they were already in

## The night of 2026-08-25 — everything established, in one place (2026-08-26)


**He asked for the day's findings collected so they can be taken one at a time.** Every item below is
a FINDING. **No work is proposed here and no verdict is invented** — each says only what it is, what
establishes it, and which of three things it needs next: **MEASURING**, **BUILDING**, or **ONLY HIS
WORD**. Where a subject already has a home in this file it is LINKED, not restated.

**verify (section-wide):** none — nothing in this section is a change.

- [x] ~~**THE MERGE GATE STOPPED GATING ON 2026-08-18, and no test was edited to make it happen.**~~
      **✅ CLOSED 2026-08-26 by GATE-SERIAL-BCRYPT-1, and the close is verified at source rather than
      from its report:** `server/vitest.config.js` bounds the bcrypt group to **3 workers** and
      `server/test/suiteShape.mjs` owns the membership, which `scripts/verify.mjs` reads from the same
      module. The margin against the unchanged 5,000 ms timeout went from **21 ms to 1,894 ms** with
      no test over 4 s, and the suite is not slower (37.7 s against 39.1 s, inside variance). **The
      question below asked him to choose between restoring serialisation and teaching the gate to
      report INCONCLUSIVE; neither was needed — bounding the group made the gate honest at no cost.**
      The original finding is kept in full because it is the evidence:
      `20868394` dropped `--no-file-parallelism` from the server test script — correctly, having made
      test isolation real — and never measured wall clock. Sixteen bcrypt-heavy files went from
      one-at-a-time to as-many-as-the-machine-has-cores. The worst test with no timeout of its own
      runs **1,006 ms alone and up to 4,979 ms at fourteen workers, against a 5,000 ms limit**.
      **CI is green because a 2-core runner cannot crowd the suite — that green is honest.**
      Establishes it: [GATE-RED-1](../reports/evolution/GATE-RED-1.md).
      **NEEDS: ONLY HIS WORD** — restore the serialisation as a performance decision, or teach the
      gate to report a timeout-only failure as INCONCLUSIVE rather than as pass or fail.

- [x] ~~**THE HARNESS RUNS A CAMERA THE PRODUCT CANNOT PRODUCE, and 19 instruments make picture claims
      on it.** 43 of 53 `resolveIdentity` callers take the constant `1439767152`; the browser has
      derived the camera seed from the race seed since his decision of 2026-08-23. **Re-deriving the
      width-step hit list gave 30 races, not 26 minus 6 — a DIFFERENT POPULATION.** His twelve survive
      re-measurement. **The fingerprints are NOT affected** — they carry a private copy of the same
      number and never read the default.
      Establishes it: [HARNESS-CAMERA-SEED-1](../reports/evolution/HARNESS-CAMERA-SEED-1.md).
      **✅ CLOSED 2026-08-27 by [HARNESS-CAMERA-SEED-2](../reports/evolution/HARNESS-CAMERA-SEED-2.md).
      His word was given on 2026-08-23; this built it.** `resolveIdentity`'s default now derives the
      camera seed from the race seed through the BROWSER's own `cameraSeedForRace`, imported rather
      than re-implemented. A caller passing `cameraSeed` explicitly is untouched — only what an
      OMISSION means changed. **All four fingerprints were run on the changed tree and are
      byte-identical**, which the entry predicted and which was checked rather than trusted: the two
      camera-facing fingerprints declare their own private `CAM_SEED` and never reach the default.
      **The obstacle it named is handled the only way an append-only journal allows** — the tables
      stay and the report is the note saying from which date they stop matching their tools. 19 of 63
      callers already passed the seed explicitly and are unaffected; **the other 44 now measure a
      camera a viewer could actually get.**
      ~~NEEDS: ONLY HIS WORD — whether the default follows the browser, given that the obstacle is
      an append-only journal whose tables would stop matching their tools.~~

- [x] ~~**THE RUN-IN ADMITS A RACER INSTANTLY AND RELEASES HIM ON AN EASE, AND THE ADMIT IS WHERE THE
      VISIBLE STEP COMES FROM.** On river-run seed 13 a third racer crosses the one-length boundary
      **by a tenth of a pixel** and the shot cuts **198 to 386 px in a single frame**, 0.15 s before
      the line. His demand was fully formed **before** he joined. A chance-based membership removes 13
      of the 30 worst steps and costs no width — **but it moves seed 13 cut earlier rather than
      removing it**, because when the jump happens is a membership question and whether it happens is
      not. **The membership buys a median 2.28 s of warning and the width spends none of it.**
      Establishes it: [RUNIN-SEED13-ANATOMY-1](../reports/evolution/RUNIN-SEED13-ANATOMY-1.md) and
      [RUNIN-CHANCE-SET-1](../reports/evolution/RUNIN-CHANCE-SET-1.md).
      **✅ CLOSED 2026-08-26 by RUNIN-EASED-ADMIT-1, and ANSWERED YES BY ACCEPTANCE rather than by a
      separate word:** the width now eases onto a new member over `runInOpenMs`, he judged the result
      on a production build and accepted it, and it shipped as `v-ship-runin-calm`. Verified at
      source: `_levelEaseTo` (`CameraDirector.js`) re-anchors whenever the target moves and eases **in
      both directions**, leaving by ARRIVING rather than by being dropped. **The question below is
      what he answered** — it is kept because the answer is only legible beside it:
      ~~may the width ease onto a new member over about 1.25 s, accepting he is not fully guaranteed
      while it does?~~

- [x] ~~**AT EVERY CROSSING THE SHOT AIM IS THROWN OUT AND TAKES ABOUT A SECOND AND A HALF TO COME
      HOME, WITH THE LAST SECOND AT A CONSTANT ZOOM.**~~
      **✅ CLOSED 2026-08-26 by RUNIN-PIVOT-SCOPE-1, verified at source:** `update()` now calls
      `_resolvePanTarget()` AFTER it has settled this frame's zoom, on every path — the aim is stated
      at the scale the frame is drawn with. The split deleted two of the five compensating corrections
      the file carried. Shipped in `v-ship-runin-calm`. The finding is kept because it is the
      evidence: The pan target is resolved at the previous
      frame zoom and drawn at this one; multiplied by the subject distance from the world origin the
      aim is thrown **up to 2,427 px** and the leader leaves the canvas for 21 frames. **It is
      general — the counter-case race swings 959 px too — and worse at lower frame rates.**
      **The correction already exists in the file and is scoped to the frames where the schedule
      composes, so it stops one frame before the largest zoom move of the race.**
      Establishes it: [RUNIN-SEED13-ANATOMY-1](../reports/evolution/RUNIN-SEED13-ANATOMY-1.md), section 3.
      **NEEDS: ONLY HIS WORD** — the repair moves the camera fingerprint on every race with a moving
      zoom, so it is a ship-ceremony change and not a quiet fix.

## A seed alone does not reproduce a race (2026-08-23, from SEED-REAL-RACE-1)

**verify (section-wide):** the item names its own command. **This is a FINDING, not a proposal** —
nothing is designed here, no key is added, and no change is implied.

---

## Instrument coverage residuals (2026-08-05, from FINISH-MOTION-1)

- [x] ~~**THE BROWSER SWEEP STILL EXCLUDES GARDEN-PATH ON A CLAIM TWO OTHER HARNESSES HAVE
      RETRACTED.**~~ **ANSWERED 2026-09-04 (GP-SPEC-TRIM-1) BY ITS OWN VERIFY COMMAND, AND THE CLAIM
      IS FALSE.** The entry asked for a measurement rather than a grep, and it got one:
      `node scripts/viewer-invariants.mjs --tracks=garden-path --seeds=9 --arm=shipped` — 255 s, one
      race, a full acceptance sheet. **Garden-path finishes at seed 9 and IS scorable**: PHOTO_FINISH
      with the winner on canvas at (0.465, 0.695), graded on the twelve items, **passing ten and
      failing two** — item 9 (winner cut, 4 violations, worst at frame 6241) and item 10 (walk, 0.52).
      ★ **AND THE ENTRY'S OWN CLOSING LINE WAS WRONG TOO.** It said the exclusion *“costs nothing
      while it stands”* on the ground that there was nothing to score. There is, and two of the twelve
      fail. Both sites are corrected in place. **WHAT THE GATE RUNS IS NOT CHANGED** — that decides
      what reddens a build and is the owner's; it is on the morning sheet as his.

## Measurement and guard residuals (2026-08-05)

**verify (section-wide):** each item names its own instrument in its text. **The two standing-rule proposals that used to sit here are GONE from PART ONE** — both were adopted on 2026-08-23 (D19, D20) and are now [VERIFY-RULES.md](VERIFY-RULES.md) R16 and R17; the line that said "a rule is adopted, not checked" was true and no longer has a subject here.

## Worktree stubs — a helper that cleans up after itself (2026-08-05)

- [x] ~~**The `.git/worktrees` stubs cannot be removed by `git worktree prune`, and they keep
      multiplying.**~~ **CLOSED 2026-09-03 (SECOND-SITES-LIVE-1) BY ITS OWN VERIFY COMMAND:**
      `ls .git/worktrees | wc -l` returns **0**, and the entry said *"still open while it returns more
      than 0"*. Closing it is mechanical, not a new judgement. **THE COUNT IS DELIBERATELY NOT WRITTEN
      HERE** — it was wrong three times (ten on 2026-08-05, forty-seven on 2026-08-22, **fifty-one on
      2026-08-23**), which is what a number restated in prose does.
      **WHAT CLOSED IT:** WORKTREE-STUBS-1 (2026-09-02) cleared the three stubs then standing. The
      blocker was real and is named so a later reader does not think it was imagined — each stub was a
      OneDrive Files-On-Demand placeholder carrying `ReadOnly`, which blocks the delete; not a lock,
      an attribute. **The recipe is `attrib -R /d` at all three levels — the directory, `logs/` and
      `refs/` — because `/s /d` looks like it recurses and does not.**
      ★ **THE INSTRUCTION BELOW IS WITHDRAWN, and it was right when written.** This entry said
      *"do not add `prune` to the ship ceremony — it already fails here, and a ritual that cannot
      succeed teaches people rituals are optional (TAG-GUARD-2 §6.2)"*. **That was conditional on
      prune failing, and the condition is gone**: PRUNE-STEP-1 added it as SHIP-CEREMONY step 13 on
      2026-09-02 after reproducing the recipe against a freshly created stub. The reasoning stands
      whole; only its premise moved.
      **STILL TRUE and not done:** the upstream fix — whatever creates a throwaway worktree should
      remove it in a `finally`, so the stub is never created — is unbuilt. It is not what this box
      asked for, and it is filed as its own line below rather than kept open under a closed one.

---

## Camera residuals after CAMERA-COMPANY-ONLY-3 (2026-08-05)


Named rather than fixed. Nothing here is urgent; all of it is cheap.

- [x] **The company guarantee on a SPREAD field has never been measured.** The owner approved the
      new behaviour having seen both regimes — a torn-apart field where the guarantee opens the shot
      wide, and a tight pack where the camera stays at his 1.0. My measurement only covered the pack
      case (n = 65), where it binds ~0%, and on that basis I recommended raising his 5 to 15. **His
      observation corrects mine**: on a spread field it clearly binds and widens a lot at 5.
      **Measure the spread-field case across field sizes BEFORE anyone changes his value**, and show
      him the result. `minRacersVisible` keeps the value his eye settled on until then.
      **RE-AFFIRMED 2026-08-23 — PART TWO D15: his 5 STANDS.** What that decision settles is the
      ORDER, not the value: nobody changes it first and measures afterwards. **So this item is no
      longer waiting on his word — it is waiting on the measurement**, and it stays open until that
      measurement exists and he has seen it.

      **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** waiting on the spread-field measurement across field sizes, which does not exist. COMPANY-HEADCOUNT-1 (2026-09-02) measured the guarantee's promise on ten tracks and repaired its headcount, but it did not sweep FIELD SIZE on a spread field, which is what this asks for.

      **VERDICT 2026-09-25 (COMPANY-SPREAD-FIELD-1) — CLOSED on the measurement question.** The
      sweep now exists and is published at
      [COMPANY-SPREAD-FIELD-1](../reports/evolution/COMPANY-SPREAD-FIELD-1.md): 90 races, 5 tracks
      × 3 field sizes × 2 seeds × 3 arms (guarantee OFF, his shipped, and the earlier pack-only
      recommendation), per-cell N=2. At the shipped headcount the spread-tercile binding is LIGHT on
      the four closed tracks (0–11%) and 5–19% on space-sprint, with widening ratios 1.00–2.61×; at
      the earlier pack-only recommendation it rises to 11–63% with ratios 2.14–4.38×. The row
      closes on the measurement existing; the shipped `minRacersVisible` value is unchanged, per
      PART TWO D15.

## THE LEADER'S LATERAL MARGIN IS A RETIRED LEVER (2026-09-01, from MARGIN-PER-TRACK-1)

**Read this before proposing anything that moves `leaderLateralMarginPx` — per-track, adaptive, or a
single new number. The lever cannot do the job it looks like it can do, and the reason is mechanical
rather than a threshold nobody has found yet.**

- [x] **RETIRED — no margin can reach the unreachable set, by construction.** Lateral admissibility
      is **invariant under lateral translation of the camera**: shifting the pan target by `d` moves
      every screen point by `−v·d`, so the admissible interval merely re-centres. The set of frames
      where NO sideways move fits the leader's body is therefore a function of the along-track
      geometry and the zoom **alone**. Measured confirmation rather than argument: the bare-box
      residual is **bit-identical across eight margins on four tracks** (90/70/60/50/40/30/20/0 —
      space-sprint 591, river-run 0, seatrack 256, dirt-oval 409 at N=30). The margin moves only the
      line between *declined* and *admitted*; it never moves the line between *reachable* and *not*.
      **A per-track margin was ALONG-RESIDUAL-1's own P2 and it is closed.** Evidence:
      [MARGIN-PER-TRACK-1](../reports/evolution/MARGIN-PER-TRACK-1.md).

- [x] **AND THE COST OF LOWERING IT IS CLIPPING ALONE — the two steadiness measures move the OTHER
      way.** This is the half that gets assumed wrong. Lowering the margin does **not** make the
      camera swing: the centreline share **improves** (space-sprint 70.0% → 96.7% across the sweep,
      because a smaller margin more often reports "he already fits" and the rule contributes
      nothing), and the picture's largest single-frame movement does not move at all (`step p99`
      175.7 → 175.2, `loud` races 30/30 in every arm on every track). What it buys is **corner
      overflow — the leader visibly cut**, which is the exact fault the margin was introduced to
      remove. In episodes at N=300, space-sprint 90 → 70 removes 124 residual episodes and buys
      **+239 cut episodes**; not one arm on any track beats the shipped 90. **dirt-oval's clip count
      is identical at all eight margins** — the rule never fires there, so a per-track key would have
      had nothing to set on it.

- [x] **~~THE PARITY GOLDENS RUN FIVE RACER TYPES THE PRODUCT DOES NOT DRAW~~ — ✅ CLOSED 2026-09-01
      by [GOLDEN-TABLE-REGISTRY-1](../reports/evolution/GOLDEN-TABLE-REGISTRY-1.md), the owner's
      decision.** All ten entries now agree with the registry. **Three cases now run a different
      body** — river-run/duck seeds 3 and 7, city-circuit/motorbike seed 1 (hashes moved; the
      searound/manta control did not) — and river-run's duck went from aspect **1.500 to its true
      1.000**. **The suite stayed 50/50 green either side**, so no aspect-dependent divergence was
      being hidden; the equality assertions held because both arms read the one table and move
      together. No golden re-pinned: all four pinned expectations were re-enumerated at source and
      every one depends on manta, horse or dolphin, which already agreed. `engine-reach --check`
      selected nothing — the file is outside the engine hull. The original diagnosis is below.

      **THE DIAGNOSIS THAT LED TO IT (2026-09-01,
      [SPRITE-TABLE-DRIFT-1](../reports/evolution/SPRITE-TABLE-DRIFT-1.md)):**
      `scripts/parity/goldenRunner.mjs`'s `RACER_CONFIGS` disagrees with the racer-type registry on
      **snail, motorbike, duck, luge and boarder** (its duck is 44 / 0.5 / 0.75 against the
      registry's **36 / 0.875 / 0.875**). **The parity RESULT is sound** — all six consumers read
      that one table, so both arms get the identical body and no divergence can be manufactured or
      cancelled; the only pinned outcomes (`REAL_ARM_WINNERS`) are searound/manta, which agrees. **What
      is lost is coverage:** the `river-run`/duck and `city-circuit`/motorbike cases prove parity for
      a shape that is never drawn, so an aspect-ratio-dependent divergence would never be reached.
      **The numbers were deliberately LEFT** — correcting them changes which races the goldens run
      (different `drawnBodyLengthPx` → brake-T, avoidance, overlap → different hashes on both arms),
      which is a re-baseline of a recorded instrument and the owner's call. ~~**NEEDS HIS WORD: freeze
      the five, or re-baseline onto the real bodies?**~~ **ANSWERED 2026-09-01 — RE-BASELINE**, on his
      reasoning that five of ten cases were proving parity for bodies the product never draws. Done
      above; the guard below therefore needs **no allowlist**. **verify:** `node -e` comparing
      `RACER_CONFIGS` against `getRacerTypeById(id).config` — see the report.

- [x] **~~BUILD A DRIFT GUARD~~ — NOT NEEDED, and the proposal is deleted rather than parked.
      DONE 2026-09-02 by REGISTRY-LITERALS-1: THE COPIES IT WOULD HAVE WATCHED ARE GONE.** All four
      files now import the racer-type registry through `scripts/lib/racerFacts.mjs` instead of
      carrying `speedMultiplier` / `displaySize` / `bodyFillX` / `bodyFillY` literals, so there is no
      second copy left for a guard to compare against — a guard here would now police nothing. The
      owner ordered the removal on the reasoning that **a golden going red when a racer changes is
      the correct loud signal, where a literal drifting silently is not**; that cost is accepted and
      named in the report. Proven no-op: all four fingerprints UNMOVED and all 50 parity tests green,
      because the tables had already been corrected to match the registry earlier the same day.
      **Two duplications survive this removal and are deliberately NOT covered** — `surfaceClasses`
      (20 arrays in `sim-fairness.mjs`, agreeing, unguarded) and the fifth table nobody had counted,
      `scripts/audit-sprite-crops.mjs`, which has NEVER agreed. Both are recorded in
      [CENSUS-DUPES-1](../reports/evolution/CENSUS-DUPES-1.md) groups A1/A2/A3.

- [x] **The instrument trap that produced the wrong first reading, fixed 2026-09-01.**
      `along-residual.mjs`'s old `--margin=` changed only what the MEASUREMENT tested with while the
      director kept flying at the shipped value — so it showed a residual falling with no clipping
      cost, because the camera never moved differently. It is now `--probe-margin=` (same behaviour,
      honest name, and it still reproduces ALONG-RESIDUAL-1's 2,048 and 207 exactly) and the old
      spelling **exits 2** naming both replacements. To actually fly a different margin, use
      `scripts/diag/margin-both-axes.mjs --margin=`, which puts the value in the camera config.

## Phases 5–7 — the planned server, deployment and multi-tenant arc (moved from ROADMAP 2026-08-23)

★★ **THE MULTI-TENANT HALF OF THIS SECTION'S TITLE IS NO LONGER ITS SUBJECT.** It was folded into
the **TENANCY** row on 2026-09-25, and that row was **closed on 2026-10-01: the boundary will not be
built** (decision of the owner, 2026-10-01; PART TWO, with the survey archived as the tag
`archive/tenancy-survey-1`). **Nothing here is the home of a tenancy fact.** What this section still
owns is the SERVER and DEPLOYMENT work.

**MOVED WHOLE from `docs/ROADMAP.md` by ROADMAP-FOLD-1 (NIGHT-2026-08-23 piece 3), under his decision
D24. Not re-verified and no verdict changed** — the text below is the roadmap's, unedited. It sits
here because BACKLOG now owns the open work and ROADMAP is a REDIRECT that owns nothing — it was a phase-status table when this block was moved, and ROADMAP-FOLD-2 (`c49d5af5`, 2026-08-27) folded that table in here too. *(Corrected 2026-09-03: this sentence contradicted line 3 of this same file, which has said REDIRECT since that fold. Found as a SECOND SITE of the same claim in README.md, not on its own.)*

**verify (section-wide):** ★★ **CORRECTED 2026-09-25 (BACKLOG-TRUTH-1) — this line said "nothing
here is built" and that is no longer true.** Three of the thirteen are PARTLY built and the section
was still denying it: race outcomes ARE persisted, in a real database
(`server/src/races/raceStore.js`, `createRaceStore`, served by `server/src/routes/races.js`); branding profiles
ARE built (`server/src/routes/brands.js`); and server-side data isolation IS enforced for races
(`server/src/routes/races.js` → its header comment). Each of those rows now claims only the half that remains.
**What survives of the original line:** for the rows that are genuinely unbuilt, no command can check
the absence of a server that was never started, and each leaves by being built rather than by being
checked.

**Its relationship to *Before the VPS migration* (the next section):** that section is the LIST of
what must be true before anything goes online; this one is the FEATURE WORK those phases contain.
Neither subsumes the other and both were already open.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (the thirteen boxes that remain):** none of Phase 5's five remaining items, Phase 6's four or Phase 7's four exists in the tree; each leaves by being built, as the section says. **Two boxes were closed by this pass and moved to PART TWO** — Phase 5's *Basic admin auth* and Phase 6's *Environment config* — so the ⚠️ auth prerequisite above is discharged. Two more are further along than they read but are not closed: the client can now be SERVED by the server (SERVE-SPA-1, `719fd7fc`, 2026-09-01) and the image runs standalone (IMAGE-STANDALONE-1, `af0bb3b5`), neither of which is the VPS deployment Phase 6 names.

### Phase 5 — Race-Integrity Server & Leaderboard (planned)


⚠️ **Auth prerequisite:** Phase L (PR #44) added track write endpoints with no authentication. Before any VPS deployment, auth must be added to the Phase L backend. Phase 5 "Basic admin auth" covers this requirement.

Built fresh — the original server scaffold was deleted (incompatible architecture).

---

## Delivering to someone else — what still stands (2026-09-24)

★★ **THIS SECTION EXISTS BECAUSE THE SUBJECTS IN IT WERE NEVER HERE.** NIGHT-2026-09-24 established
five delivery gaps and wrote every one of them ONLY to `OPEN.md`, the short readable page — the
owning document was never told. That is backwards, and the owner's rule of 2026-09-23 (recorded in
[SHIP-CEREMONY.md](SHIP-CEREMONY.md)) says so: work that closes or changes an open item updates the
list in the same commit, and **this document owns the list**. The three that have since been closed
are in PART TWO with what closed them; these are the ones still standing.

★★ **THE OWNER'S DECISIONS OF 2026-11-13 (GOING-ONLINE-PREP-1),** recorded here because they set
the rows below:

- **D1:** RaceArena goes online in **website mode**, inside Seasonal Entertainment, on the same
  Contabo server as the website. It needs no domain and no certificate of its own.
- **D2:** the security contact address is `stentertainmentadmin@gmail.com`
  ([SECURITY.md](../SECURITY.md)).
- **D3:** in website mode the website's legal pages apply; the race links to them instead of to its
  own. *Built 2026-11-13 on `feat/going-online-prep` (piece 2, unmerged): the footer links and the
  race's `/legal-notice` and `/privacy` lead to the website's `/info/imprint` and `/info/privacy`;
  standalone unchanged. It had no PART ONE row.*
- **D4:** the backup copies off the server go to the owner's OneDrive.
- **D5:** the owner states that his server's SSH is already hardened. It is checked once on the first
  run (`sshd -T | grep -E 'passwordauthentication|permitrootlogin'`), not changed.
- **D6:** the first real install comes when everything else is finished.

- [ ] ★★ **GOING ONLINE — one row. (Four rows until 2026-09-25: this, "VPS deployment",
      "`RA_PUBLIC_ORIGIN` is a placeholder" and "admin auth hardened for public-facing use", all
      folded in here as one subject with one blocker.)**

      ★★★ **REWRITTEN 2026-11-13 FOR THE OWNER'S DECISIONS D1 AND D6** (GOING-ONLINE-PREP-1 piece 4;
      the decisions are at the head of this section). **The first run is the website-mode install on
      the Contabo server where the Seasonal Entertainment website runs** (D1). RaceArena runs there
      under `/games/race`, behind the website's proxy, with the website's accounts. **It needs no
      domain and no certificate of its own:** the address and the certificate are the website's. **It
      comes when everything else is finished** (D6).

      **What that run must do**, in this order:
      1. **Install** in website mode, on the website's server ([VPS-INSTALL.md](VPS-INSTALL.md),
         *Inside Seasonal Entertainment*). The website's installer must have enabled the race first
         (`RACE=yes`). It asks only for the team.
      2. **Sign in through the website** — `Sign in through Seasonal Entertainment` at
         `https://<the website>/games/race/` — as a host, and see a race run.
      3. **The SSH check of D5, once, changing nothing:**
         `sshd -T | grep -E 'passwordauthentication|permitrootlogin'` must print
         `passwordauthentication no` and `permitrootlogin no` (the SSH HARDENING row below).
      4. **The backup copy:** `sudo racearena backup-copy setup`, with the OneDrive authorisation and
         the crypt password stored safely, then `racearena backup-copy status` (the COPY THE BACKUPS
         row below).
      5. **The written pre-exposure bar is still open** and is the one piece of work left before that
         run: what must hold before the app is reachable (auth item 2 below). The CSP, item 1, has been
         on since 2026-10-12.

      **Struck by D1, 2026-11-13:**
      - buying a domain;
      - the race's own certificate (Caddy and Let's Encrypt on the race's own name);
      - "his word plus a purchase".

      Nothing is bought, and the race's own Caddy is not started in website mode. **The standalone
      path stays documented and available, unchanged:** `deploy/install.sh` on a server of its own,
      with its own domain and Caddy ([VPS-INSTALL.md](VPS-INSTALL.md)), and the plain-`node` path
      ([DEPLOYMENT.md](DEPLOYMENT.md)). The history below is kept as it was written, with the
      purchase it assumed.

      **verify:** on the website's server, `racearena status` passes in website mode, a host signed in
      through the website ran a race, the D5 check printed both `no`s, and `racearena backup-copy
      status` names a copy newer than 2 days.

      ~~★★★ **THE CORRECTION HE NEEDS BEFORE HE BUYS ANYTHING: THE PURCHASE IS NECESSARY AND NOT
      SUFFICIENT.**~~ *(struck 2026-11-13 by D1: nothing is bought; kept as written)* `docker-compose.yml` has exactly **ONE service** and no TLS-terminating proxy of
      any kind. [DEPLOY-NOTES.md](DEPLOY-NOTES.md):195-200 lists **four more things that do not exist
      yet** and are still needed after the domain arrives: a compose file that includes the proxy, the
      secrets generated rather than copied from an example, a named volume for `RA_DATA_DIR`, and a
      decision on whether the image builds the client or is built by him and pulled. A domain does not
      put this online by itself.
      ★★ **AND THE RISK IS NOT WHAT THIS ROW SAID.** It read *"without HTTPS sign-in does not merely
      become insecure, it STOPS WORKING."* That is true only if the cookie is left `Secure`, which is
      the production default — `resolveCookieSecure` (`server/src/auth/session.js`) returns
      `isProduction` when nothing is set. **Set `RA_COOKIE_SECURE=false` and it is honoured
      explicitly, and sign-in works over plain HTTP.** So the true reason to want HTTPS is not that
      the app breaks: it is that the sign-in POST carries the password and the cookie carries the
      session, and **over plain HTTP both are readable by anything on the path**
      ([DEPLOY-NOTES.md](DEPLOY-NOTES.md):167-171). That changes the risk, not the plan. `racearena.example.com` is a
      placeholder in documentation and in `deploy.yml.disabled`; it is nowhere as a real origin.
      ★ **The value itself is not a code task**: `npm run configure` already writes the real origin
      into a gitignored `docker-compose.override.yml`, so there is nothing in the repository to edit
      when the domain exists. `RA_PUBLIC_ORIGIN` being the placeholder `racearena.example.com` is the
      same fact from the other end, which is why it is no longer its own row.
      ★ **The proxy is deliberately NOT chosen here.** The old wording named *nginx + Let's Encrypt*;
      [DEPLOY-NOTES.md](DEPLOY-NOTES.md):173-178 leaves it explicitly open between Caddy and nginx
      plus certbot, so naming one in the row was a decision nobody took. **Struck.**
      ★★ **THE AUTH QUESTION, NARROWED TO TWO FALSIFIABLE ITEMS.** "Admin auth hardened for
      public-facing use" was an open row with no bar, which is why it could not be settled. The
      decisions behind it are settled; what is measurable is exactly two things:
      **(1) ~~CSP is switched off~~ — ANSWERED 2026-10-12:** the Content-Security-Policy is on
      (`server/src/csp.js`, AUDIT-1 D1, accepted by the owner and merged with review/2026-10-12;
      PART TWO); **(2) no written pre-exposure bar exists** anywhere
      live in `docs/` — no threat model and no checklist of what must hold before the app is
      reachable. Both are checkable, and both belong to this purchase rather than to a separate row.
      ~~**His word plus a purchase, and then four build items.**~~ *(struck 2026-11-13, D1)*

      **VERDICT 2026-09-25 (BACKLOG-TRUTH-1) — STILL OPEN, and it NEEDS HIS WORD — it is not work.**
      Re-checked at the tree: `racearena.example.com` appears in exactly two places, neither of them
      a running origin — **`.github/workflows/deploy.yml.disabled:39`** (inside a comment listing
      this very blocker) and **`docs/DEPLOYMENT.md`** three times. Nowhere is it a real value.
      ★ **And the code half is genuinely ready.** `scripts/configure.mjs` exports `withPublicOrigin`,
      which writes the real origin into a gitignored `docker-compose.override.yml` — so there is
      nothing in the repository to edit when the domain exists. What is missing is a domain, a proxy
      choice and a decision about where `RA_DATA_DIR` lives: **his word plus a purchase.**
      ★ **2026-10-01 (RELEASE-BASICS-1): the plain-`node` path is written and PROVEN** — install from
      a release download, update, roll back, followed literally with the data checked at every step
      ([DEPLOYMENT.md](DEPLOYMENT.md)). It puts `RA_DATA_DIR` outside the release directory. The
      Docker items above are unchanged.
      ★ **2026-10-04 — reachability decided (the owner, that day):** the default stays on every
      interface; behind a reverse proxy the operator sets `RA_BIND_ADDRESS` per
      [DEPLOYMENT.md](DEPLOYMENT.md), which carries a tested Caddy example (PROXY-PROBE-1). B4 is closed
      on that decision. **The domain, the proxy and HTTPS are still open, and so is this row.**

      **2026-10-07/08 (VPS-INSTALL-1) — THE INSTALL IS BUILT, AND NOT YET RUN ON THE VPS.** ★ **Merged to `master` on 2026-11-11** (the owner's merge approval that day); built on `feat/vps-install`.
      **Decided 2026-10-07:** the game goes online on the owner's own VPS (Contabo); he installs it
      himself, with one command from GitHub; Docker is used inside it.
      **What it is** ([docs/VPS-INSTALL.md](VPS-INSTALL.md),
      [reports/release/VPS-INSTALL-1.md](../reports/release/VPS-INSTALL-1.md)):
      - `deploy/install.sh` (the one command);
      - `deploy/racearena` (status, logs, backup, restore, update with automatic rollback,
        rollback, version);
      - `deploy/docker-compose.prod.yml`, with Caddy in front and only 80/443 published.

      **It answers the four items of [DEPLOY-NOTES.md](DEPLOY-NOTES.md):195-200 for a single
      server:**
      - a compose file WITH the proxy (Caddy, pinned by digest);
      - secrets generated at install, not copied;
      - the data in `/var/lib/racearena` on the host;
      - the image built on the server from the checked-out version.

      **Still open** *(as of 2026-11-13, D1 and D6 — the list at the head of this row replaces this
      one)*:
      - ~~the domain itself;~~ *(struck, D1)*
      - the first run on the server with the owner, which tests what a local Docker cannot. Since D1 it
        is the website-mode install on the website's Contabo server. It covers the system detection,
        the Docker install, the systemd timers and the alerts. ~~ufw, the DNS check, the real
        certificate~~ belong to the standalone install, not this run (D1);
      - the written pre-exposure bar (auth item 2 above; item 1, the CSP, is on since 2026-10-12).

      **Observed 2026-10-18 (the end-to-end test, seven runs to 2026-10-19, local Docker on
      Windows):** in 2 of 14 starts on an EMPTY data directory, right after the image was built, the app did not
      pass its health check within the compose `start_period` and retries, compose marked it
      unhealthy and did not start Caddy, and `racearena start` failed after 120 s; the next command
      that runs `compose up` (here a restore) started Caddy and everything answered. The other 12
      starts were healthy within seconds. Today's behaviour is kept. On the first VPS run, if
      `racearena start` reports this, running it (or the install command) again runs `compose up`
      again, which is what started Caddy in the test — expected to repair it, not yet seen there.
      **★ FIXED 2026-10-22 — the cause was the start, not the app's speed.** When the app overruns
      the compose health window, `compose up` gives up on Caddy, and nothing in `racearena` started
      it again; the app turned healthy seconds later, but with no Caddy https never answered and the
      start failed after the whole bound. What makes a first start slow is first-boot work before the
      server listens — the 52 MB of seed files copied into the empty data directory — on a busy
      host. `wait_healthy` (`deploy/racearena`) now starts the stack again once the app is healthy
      and Caddy is not running, and says every 15 s what it is waiting for; the 120 s bound and the
      update's automatic rollback are unchanged. The installer test gained a start on a version
      whose server listens only after 70 s: compose gives up on Caddy, `racearena` starts it, https
      answers — 79 of 79. [reports/release/VPS-INSTALL-1.md](../reports/release/VPS-INSTALL-1.md).
- [ ] ★ **COPY THE BACKUPS OFF THE SERVER (VPS-INSTALL-1, 2026-10-07).** The install makes a backup
      every day into `/var/backups/racearena` on the SAME disk as the data, keeping 14 days. A copy
      on the same disk does not survive losing the disk. Nothing copies them elsewhere yet. The
      install's closing text and [VPS-INSTALL.md](VPS-INSTALL.md) say so. Where they go — another
      machine, storage he rents — is the owner's choice.
      ★ **2026-10-18 — THE EMERGENCY DRILL PASSES on a local Docker** (`deploy/test/e2e-local.sh`,
      its last section): a backup taken on one install and copied off it, that install removed with
      `--purge-data`, a NEW install made (its own session secret, its own first admin), the carried
      archive put into the new `/var/backups/racearena` and `racearena restore <archive>` run — the
      old install's admin signs in, its race reads back, and the new install's own admin is gone
      (the backup's accounts replace it). The whole test: 71 of 71 on the third run; the first two
      runs failed only on a slow first start (the GOING ONLINE row above), the drill's restore checks
      passing in the second. Run again after master `fbcbe1e7` was merged in: 71 of 71 on the first
      run; and on 2026-10-19 after the major upgrades (master `d80dc945`), again after better-sqlite3 13
      was reverted (master `faf2387f`), and after React 19 (master `e371938b`): 71 of 71 on the first
      run each time. On 2026-10-22, after player registration (master `6470e2e6`), with three new
      checks — a registration through Caddy, and back after the restore: 74 of 74 on the first run.
      What it cannot show is the copy itself to another machine.
      ★ **2026-11-13 — THE COPY IS BUILT** (GOING-ONLINE-PREP-1 piece 3, branch
      `feat/going-online-prep`, unmerged), for the owner's decision D4 that day: the copies go to his
      OneDrive. `racearena backup-copy setup` (once, by the owner, on the server, in either mode)
      does four things:
      - installs rclone from the distribution's package repository;
      - connects the OneDrive: he runs `rclone authorize "onedrive"` on his PC and pastes the token;
      - adds an rclone **crypt** layer, whose password is generated, stored root-only (0600) and shown
        **once** on his terminal, never in a log;
      - writes a test copy and reads it back.

      From then on `racearena backup` — the daily timer's command — copies each new archive and its
      checksum there, and the copy keeps 14 days by the date in the name. `backup-copy status`,
      `test` and `fetch` exist too, and `racearena status` fails once the newest copy is older than
      2 days. Without the setup nothing changes.

      Tested in a Debian 12 container (`deploy/test/backup-copy-check.sh`), with the real rclone and a
      local directory standing in for the OneDrive: 39 of 39 — copied encrypted (not readable as a
      tar), read back and restored, pruned, stale warned. Two sabotages went red where they should.
      [VPS-INSTALL.md](VPS-INSTALL.md), *The copy off the server — on the first run*.

      **Still open: the OneDrive authorisation itself and a real copy.** Both are the first real
      run's (D6); that run cannot be done without his Microsoft account.
      **verify:** `racearena backup-copy status` on the server names a copy on the OneDrive and does
      not warn (a copy newer than 2 days).
- [ ] ★ **SSH HARDENING — WITH THE OWNER, ON THE VPS (VPS-INSTALL-1, 2026-10-07).**
      ★ **2026-11-13, D5:** the owner states that his server's SSH is already hardened. It is
      **checked once on the first run, not changed**: the verify line below is that check.
      `racearena harden-ssh` stays available, but D5 does not ask for it to be run. The row stays open
      until the check has run. `deploy/install.sh`
      deliberately does not change the SSH configuration: a mistake there locks the owner out of his
      own server. ★ **Since 2026-10-09 (AUDIT-1 piece E) it is GUIDED, not manual:**
      `sudo racearena harden-ssh --user <him>` plans it, and a confirmation run from a SECOND session
      — which sshd's journal must show signed in with a key — switches off passwords and root sign-in
      (refusals and the dry run tested in Debian 12, `deploy/test/hardening-check.sh`). fail2ban guards
      SSH from the install on. What remains is running it, with him, on the VPS.

      **verify:** on the VPS, `sshd -T | grep -E 'passwordauthentication|permitrootlogin'` prints
      `passwordauthentication no` and `permitrootlogin no`.

★★ **THE OWNER'S FACTS OF 2026-10-01, recorded here because they set this section's scope.** The
software is to be downloadable for many server operators, and every operator must be able to host
several organizers on one server. **On 2026-10-01 the owner also decided that the tenancy boundary
will NOT be built:** organizers on one installation share everything that is shared today, and races
stay scoped per team as already built (the TENANCY row, PART TWO).
[reports/release/](../reports/release/INDEX.md) is where the release work reports.

- [x] **~~Nothing records which migrations an instance has already applied~~ — CLOSED 2026-09-24
      (NIGHT-2026-09-24D, PIECE 4).** `scripts/migrate.mjs` is the runner: it reads
      `<dataRoot>/migrations.json`, applies only pending ids, and REFUSES to run any id twice.
      `scripts/migrate.test.mjs` covers this with 8 tests, including a SABOTAGE test that stubs the
      ledger write and proves the double-run guard fires. On an instance that ran the standalone
      `migrate-teams.mjs` before this runner existed, an observable-state probe reads the DATA
      (`users.json` state) and backfills the ledger without re-running. `DEPLOYMENT.md` step 6 now
      names one command instead of "read the migrations section and decide". Verified against the
      live `server/data/`: `node scripts/migrate.mjs --status` reads `teams-1: backfilled-from-state`.

## Three production-arm specs fail, and nothing has been saying so (2026-09-25)

## Before the VPS migration

### What the long run found (SOAK-1, 2026-10-07)

A 9-hour soak of the Docker image at `56bdb8d7` under 566,225 requests, plus a static audit of the
production server: [reports/release/SOAK-1.md](../reports/release/SOAK-1.md). No crash, restart or
5xx. Each row below is a FAIL or an unbounded structure from it, opened here and not fixed in that
block. ★ **All six are closed as of 2026-10-08**, and are in PART TWO under the same heading.

## Evolution Act 2 — finale front-compression (CLOSED 2026-07-26, all three builds reverted)

**verify (section-wide):** the ARC is closed and the section head says so; what remains open here is a successor CANDIDATE, which is a direction rather than a claim, so no command decides it.

- ❌ **Three flag-gated finale builds (fixed dice overlay → DevScreen toggle → adaptive spread-scaled
  gates) all REVERTED after the decisive adaptive SCREEN failed its pre-registered bar.** Act 2 added
  contest as a scheduled-dice overlay on the gap-cap re-roll (front-band only, finale window, never the
  servo/target), first with fixed gates then with gates scaled to the live front spread S. Neither the
  fixed nor the adaptive dose could lift BOTH topologies with one track-agnostic law: the adaptive variant
  held the floor and even cured the closed over-churn, but STILL could not restore the open over-calm
  (luger-hill lead-changes 3.00→2.32), and the realized gates barely separated (open G_c 1.01 / closed 1.47)
  — proving front spread is NOT the distinguishing variable. **Root cause is structural physics:** the open
  track's long `[0.90,1.0]` run-out re-expands any `[0.80,0.90]` compression, while the closed track's
  bunched laps churn — so no single track-agnostic finale-dice law serves both topologies. All builds were
  DEFAULT OFF / byte-identical throughout; reverted for source hygiene, recoverable @`8d5e9fd` (fixed) /
  @`7404bd9` (toggle) / @`197763d` (adaptive). Lab journal kept in
  [reports/evolution/](../reports/evolution/) (FINALE-DESIGN-CC, FINALE-SCREEN, FINALE-ADAPTIVE-CC,
  FINALE-ADAPTIVE-SCREEN). Scaffolding tags `pre/finale-compression`, `pre/finale-devscreen`,
  `pre/finale-adaptive`, `pre/finale-remove`.

## Evolution Act 1 — assignment-follows-field (CLOSED 2026-07-26, reverted)

**verify (section-wide):** as above — the arc is reverted and closed; the open lines are leads for a future block, not statements about today's tree.

- ❌ **AFF built flag-gated (default OFF, byte-identical) then REVERTED after a NEGATIVE SCREEN.** The
  code-verified diagnosis: making the pack's target rank follow the live field drives `rankError→0`, which
  _removes_ the servo's within-band restoring force rather than adding contest — so band-reach fell below
  the 70% floor (71.1%→66.8%) and finales went deader/runaway-ier (same "liberation settles the field"
  family as the retired B2 pack-release / universal band-arrival). Build reverted for source hygiene,
  recoverable @`cd520e0`; the lab journal stays in [reports/evolution/](../reports/evolution/)
  (AFF-DESIGN-CC, AFF-SCREEN, AFF-NEXT-CC).

- 🔜 **Successor candidate (future act, not scheduled):** finale-window / front-band contest that ADDS a
  bounded chase term while KEEPING the static endpoint pin — see AFF-NEXT-CC.md.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** a direction, not scheduled, from a closed arc. Waiting on somebody ordering a future act.

## Gap-reroll — SHIPPED DEFAULT ON (July 2026)

**verify (section-wide):** the feature shipped; the open items are follow-up MEASUREMENTS, and a measurement is its own check — each names the harness that would run it.

- **Shipped-default fingerprints (current):** the ON hash moved with every world change since the retune
  (plan-grid unification → speed/duration ship → step-order alignment → speed-150 → the 2026-07-26 flip) —
  the current pair is recorded in [reports/parity/REBASELINE.md](../reports/parity/REBASELINE.md) §3 and
  the flip's docs commit; the **OFF** invariant is **`f8f7d9c2fd3283e9`** (byte-identical to the pre-feature
  world, `node scripts/fingerprint-default.mjs off --gapRerollEnabled=false`). Historical ON hashes
  `e93ffa70dad562a1` (retune) and `efd0f4ad8eca08fa` (G=1.5/s=1.0) are superseded.

- **Sim follows the shipped default.** `sim-fairness.mjs` never read `gapRerollEnabled`; it does now,
  so a flagless sim run reproduces the shipped game. **A flagless run is therefore no longer the OFF
  world** — OFF arms must pass `--gapRerollEnabled=false`, and every OFF arm in
  `exp-runaway-leader.mjs` was updated so the committed baselines stay reproducible.

- ⚠️ **MEASUREMENT CAVEAT — quote the headline with this qualifier.** The **23.0% → 8.3% runaway**
  result (N=200, all 10 tracks) was measured **pre-branch-priority-fix**. The fix was validated as
  **within-noise and directionally favourable** on a 4-track paired test at identical seeds
  (A0, `67a1053`): **8.3% → 7.5%, 5/400 flips, all away from runaway, −0.55 sd**. The other 6 tracks
  are untested post-fix. A full 10-track re-measurement is **not** required before shipping, but the
  headline is a pre-fix number and should never be quoted bare.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (all three bullets):** the feature is shipped; what stands here are the OFF invariant, the sim-follows-default note and the measurement caveat, which is a standing qualifier on how the 23.0% → 8.3% headline may be quoted. Waiting on nothing; do not quote the headline bare.

## Measurement infrastructure — next up (from the independent reviews, 2026-07-23)

**verify (section-wide):** each item IS a proposed instrument, so the check is "does the script exist": `ls scripts/` against the name in the item.

- 🔜 **Paired per-seed delta evaluation in the gate driver.** `exp-gate-retune.mjs` already runs
  **truly paired** arms — identical seed sequence per track, per-race seeds recorded — but then
  aggregates each arm _independently_ and compares the aggregates. The pairing is currently an
  experimental control, not a statistical estimator. Computing per-seed deltas (arm A minus arm B on
  the SAME race) and reporting their distribution would cut the variance the comparison has to see
  through, and would surface the flip-level detail the branch-priority A0 check had to be run by hand
  to get. Identified in `reports/proposals/review-pre-greenfield-proto-gate-driver-bf4ff90-copilot.md`.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** unbuilt. `scripts/exp-gate-retune.mjs` still compares AGGREGATES (`deadDelta`/`frontDelta` at `:316-317` are arm-level), and its `gate-per-seed.csv` records per-seed rows without computing the paired distribution the entry asks for.

- Reporting discipline for both: see the **Reporting rule** in SWEEP-HARNESS.md — episode- and
  tilt-derived metrics are mechanically G-coupled and comparable only at fixed G; gate primaries must
  be G-independent; "Holm" in these drivers is a flagged-track count, not a family-wise procedure.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** a standing reporting rule pointing at SWEEP-HARNESS.md, not a task. Waiting on nothing.

---

## Front Act / C1 — July 2026

**verify (section-wide):** a design direction from a closed arc — no command decides whether it should be built.

- ❌ **B1 lead rotation + role-biased scheduled dice — REMOVED (2026-07-23).** Built sim-first,
  default OFF, byte-identical. Measured as the WORST arm of the greenfield night run (a suppressor,
  not a lever), so the whole mechanism — keys, generator code, servo hooks, telemetry observer, and
  unit tests — was deleted in the dead-mechanisms cleanup ship. Both fingerprints unchanged. The code
  is recoverable from git history at commit `0555f9d` — the TAG this line named was deleted in the
  2026-07-23 collapse (CITATIONS-1, 2026-09-03); the planned sweep is
  cancelled, not deferred. Concept + both independent reviews remain archived under
  `reports/proposals/`.

---

## Race-Action Arc (feat/race-action) — June 2026

**verify (section-wide):** **the largest open section, and mostly owner decisions and sweep results.** No per-item command: an item here closes on a measured sweep or his verdict, both of which are named in the item text. Treat the section as a reading list, not a checklist.


Catch-up for the period since the last backlog refresh. Full per-commit detail is in
ROADMAP.md (**Phase D** and **Phase R** sections); only hashes are repeated here. All hashes
verified against `git log` / `git tag`.

**✅ Completed**

- **Phase D — server-side storage migration** (groups/brands/racers): D1 `999f45e`, D2 `c263106`, D3 `6f4deb3`, D4 `ee3735d`, D5 `6aa8bc1`, D6a `5d75d12`, D6b `d22ecee` (2026-06-14/15).

- **Lateral physics redesign** — Layer 1 Soft Steering (`35b6b29` → default `8ad6a62`) + Layer 2 Hard Separation (`82c1806`/`f535fc2`/`0815aac`/`07bf2f1`/`bf44a8b`); legacy forces removed in Commit A `bc68c37` + Commit B `f311622` (2026-06-25/28).

- **Controller on closed tracks** — C0 leader-progress phase clock `14f3c6f`, C0-fix `712f334` (2026-06-21/22).

- **Closed-track geometry expansion (3072px world)** — garden-path `8f73dc7`, dirt-oval `72da109`, city-circuit `1b3260e`, ice-track `b06d946`; cumulative-t fix `9a4148e` (2026-06-28/30).

- **§4a soft-steering asymmetric fix** `aef203a` + cleanup/regression test `0b33f3c` (2026-06-30).

- **Sim browser-parity** — passThroughCount telemetry `f7b6100`, finishT/speed parity `8f57cba`, shared-config defaults `9cfa953` (2026-06-30).

- **Reviewed, no fix needed** — controller-on-closed phase timing confirmed correct (leader-progress based, `14f3c6f`); sim determinism verified resolved (likely side-effect of Commit A `bc68c37`, no commit to cite).

- **Cleanup-C (auth)** — items 7-8 `3729d1c` (tag `backup/cleanup-c-paths-cli`), item 9 dead `randomUUID` import removed `0dda9db` (tag `backup/cleanup-c-dead-import`), recover-admin hardening follow-up `16d3bf9` (tag `backup/recover-admin-hardening`). All committed **and tagged** — supersedes the older "awaiting Copilot review + tag" status. Verified: `randomUUID` now appears only in `*.test.js`, not production `authRouter.js`.

- **Governor vision-pivot → race-action director** — ⚠️ **SUPERSEDED/HISTORICAL:** this reactive governor/director was replaced by choreo + PulkLeadRotation and then **removed entirely** in THE GREAT PULK CLEANUP (Stages 1–6); the commits below are history, none of the governor/director knobs or streams survive. (anchor `d9c9cd3` = `stable/pre-governor-04jul`). Governor core `307d6dc`/`294550a`/`0da9048`/`24c99b6`/`9947892`; **Stage C** leader-brake retired → pure tail-lift `a0105ed`; **Stage A1** contest-injector director (rank-blind, own master + `DIRECTOR_SEED_XOR`) `a7e4a64`; **Sim-1** front-action metric + governor telemetry propagation fix (read-only) `b930b1b`. Full detail in ROADMAP §R.7. The pivot idea (a limiter cannot create a contest) endures — see LESSONS 160.

**🔜 / ⏳ Open**

- **B2 — per-hero intensity budget** 🔜 _(added 2026-07-14 reconciliation)_ — `clampIntensityToBudget` (`heroCurveGenerator.js`) reduces the WHOLE cast's realized intensity from the assigned winner's geometry alone (winner feasibility → one `realizedIntensity`, applied to every hero at `checkPositiveBudget`). Concern: one hero's tight geometry throttles every other hero's drama. **Done =** the budget is computed per-hero so a single constrained hero no longer flattens the rest. Eye-test whether it visibly matters before building. Owner-approved step.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** unchanged at source — `clampIntensityToBudget` (`client/src/modules/heroCurveGenerator.js:168`) still produces one `realizedIntensity` for the whole cast at `:535`. Waiting on the eye-test the entry itself asks for before building.

- **B4c — faller shot (now unblocked by B4)** 🔜 _(added 2026-07-15)_ — a faller is cast front-post-chaos with a deep target band, so its target rank is > 5 and it is **structurally absent from `b1Indices`** — the camera literally cannot see it today. The stored `cameraPlan` carries `role: 'faller'` + beats and is the only channel that can. Same design as B4b: the plan names WHO, a reality check still authorises the cut. The camera-timing-levers item above applies here too — a faller shot hits the same weight contest. **AND SO DOES THE OPEN POINT IT NOW CARRIES (PART TWO D14):** the beats a faller shot would need are delivered to the director and discarded by `comebackDetector.setPlan` along with everybody else's.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** blocked on the same decision as the camera-timing-levers entry, which this pass moved into the NEEDS HIS WORD section — the beats a faller shot needs are still discarded by `comebackDetector.setPlan`. Waiting on that word.

- **E3 — PULK→OUTCOME speed differential** ✅ **CLOSED 2026-08-23 — ACCEPTED AS DESIGN (PART TWO D16).** The remaining open half was the `trajectoryMult` differential: the pack is pinned to 1.0 in PULK and the P-controller returns at the boundary, so racers are genuinely faster in OUTCOME than in PULK — a real speed step, not an onset artefact. **The owner's verdict is that the step is INTENDED DRAMATURGY**, and it is documented as design in the living document that owns the mechanism, [RACE-ACTION.md](RACE-ACTION.md) § *Phase discipline — how forces fade*. **DO NOT RE-OPEN EITHER HALF.** The other half — the `rowBonus`/`rowEnvMult` sub-step — was smoothed by a 1 s `easeInOutCubic` in the shared `raceStep.js` (`computeRowEnvSmoothed`, config `enableRowEnvSmooth` + DevScreen toggle), shipped dormant at `v-rowenv-easing-complete` and flipped to default ON on 2026-07-19 at `v-rowenv-default-on-complete` after an owner eye-test; a 4-track × 100-race sim sweep (SLEW 1%/frame vs EASING 1 s) confirmed both arms fairness-neutral. Design verified at source: `racePlanner.js`, the PULK branch that pins the pack and zeroes rowBonus.

- **OUTCOME climb-capacity investigation (2026-07-17/18) — deep-band band-reach vs `choreoOutcomeStart`** ✅ **CLOSED 2026-08-23 BY THE OWNER (PART TWO D17).** — B3–B5 band-reach degrades as `choreoOutcomeStart` rises (SWEEP 2). **Two fixes MEASURED + REJECTED:** (a) _band-checkpoint proportionalization_ (Phase 1 dry-run, 6 variants × 4 tracks × 40 races): max +0.3pp B3 = noise — band-reach is **endpoint-determined** (the servo steers to the Fisher-Yates target over [choreoOutcomeStart→finish]); the checkpoint only reshapes the mid-race curve, not the destination. (b) _unified speed-ramping_ (remove the distributed smoothers, replace with one global 0.5%/frame cap; 4 variants × 4 tracks × 100 races): **−5pp B2, −9pp B3** — the distributed smoothers are load-bearing for servo accuracy (Lesson 177). **Faller diagnosis (mountainstreet, N=100):** fallers **UNDERSHOOT** (a climb-capacity deficit, NOT "enter OUTCOME too fast"); worst on the long open 60-racer track. **Open lever:** add OUTCOME servo runway/authority for deep bands — earlier per-band steering onset and/or higher `trajectoryMult` authority for B3–B5 — measured against band-reach. Reports under `results/` (gitignored). **NOTE (2026-07-20):** this is the remaining open action item after B2-Heroes shipped (below); the two share the "deep bands need more servo authority" diagnosis but B2-Heroes solves front-action a different way (authored attackers, not deep-band climb-capacity). **~~Deferred pending owner decision on drama-at-leader vs. deep-band reach.~~ THAT STATUS WAS WRONG AND IS CORRECTED: it is decided, and the OPEN LEVER above is NOT ORDERED.** Nobody is to build OUTCOME servo runway or extra `trajectoryMult` authority for B3–B5 on the strength of this item. **What survives it are two general findings, which is why the entry is kept in full:** band-reach is ENDPOINT-determined (the servo steers to the Fisher-Yates target over [`choreoOutcomeStart` → finish]), so a mid-race checkpoint reshapes the curve and not the destination; and the distributed smoothers are load-bearing for servo accuracy (Lesson 177).

- **Built, measured, shelved — then REMOVED (dead-mechanisms cleanup, 2026-07-23):** the **pack strictness release** — non-hero pack runs strictness-0 inside band — **broke B2 band-reach** on luger-hill + searound (67–69%) + Holm 3/4 via an **endgame edge-leak** (92% of leaks after progress 0.90; free racers at the band edge get shuffled out with no runway — diagnosis archived under `reports/exp-archive/`). Dominated by B2-attackers (more action, cleaner fairness). The **universal band-arrival** variant — free B1-heroes + normal pack inside their assigned band — held fairness (immediate re-steer) but cost **−6% action**. Both were deleted with their config keys and DevScreen control; the re-steer threshold survives because the live B2-attacker release reads it. Recoverable at commit `0555f9d` — the tag this line named was deleted in the 2026-07-23 collapse (CITATIONS-1, 2026-09-03).

- **Closure principle (validated 3 ways): action lives in ORCHESTRATION, not liberation.** Servo steering along authored curves CREATES top-5 churn; freeing racers (strictness 0 inside band) causes SETTLEMENT and REDUCES action. Evidence: B2-attackers +21% (scripted climb-and-fall); the pack strictness release broke B2 fairness (free); universal band-arrival −6% action (free). **Future front-action work must AUTHOR scenarios (curves/casting), not liberate constraints (release the servo).** See LESSONS if extended.

- **`rubberBandEndgameThreshold` field split** — ⚠️ **SUPERSEDED / MOOT (2026-07-14 audit)** — the rubber-band FORCE is removed (`raceRubberBand.js` deleted; no `flatBoost`/`rubberBand` in source); with no force there is nothing to give a dedicated endgame threshold to, and the old `index.jsx` cross-reuse of `endgameThreshold` for a rubber-band gate no longer exists. NOTE: the camera BATTLE-gate `endgameThreshold` read by `CameraDirector.js` is a DIFFERENT, still-live thing and is unaffected. Its value lives in `client/src/modules/storage/defaults.js` and is deliberately not restated here — it moved on 2026-08-18 (ENDGAME-THRESHOLD-095) and the line numbers this note used to carry went stale long before that.

- **Governor/director — open items (from the pivot):** ⚠️ **SUPERSEDED (2026-07-14 audit)** — this whole block references the REMOVED reactive governor/director. That mechanism was replaced by choreo + PulkLeadRotation and then removed entirely in THE GREAT PULK CLEANUP, Stages 1–6 (`14cf58c` S1, `c8649dc` S2, `d32e165` S3, `e4caaaf`/`399c266`/`0b42f72` S5b, `9f71e3e` S6a). None of the reactive knobs (spread-cap, anchor-to-front, contest-injector, tail-lift, the ~15 governor values) survive in source. The one surviving `raceGovernor.js` is the NEW PULK-phase contest director (`applyPulkLeadRotation`), a different mechanism.
  - ~~**Stage C2 — generous front spread-cap**~~ — superseded (reactive governor removed).
  - ~~**A1b — anchor-to-front**~~ — superseded (reactive director anchor removed).
  - ~~**The Action sweep** over the ~15 governor/director values~~ — superseded (those values no longer exist).
  - **DevScreen knob-reduction** — ✅ **DONE, on the new world (2026-07-14 audit)** — realised in PULK CLEANUP Stage 5b-ii/5b-iii (`399c266`/`0b42f72`): DevScreen collapsed to one PULK Phase card with 5 visible controls and pinned internals (see DynamicsTuningSection.jsx:128-130, "reset only the 5 VISIBLE controls … pinned internals … have no DevScreen control"). Realised on choreo+pulk, NOT the removed governor knobs listed here.
  - ~~**OUTCOME decompression**~~ — superseded (the reactive director that clustered the front is gone).

## Hot — next PR

**verify (section-wide):** per-item checks are not written here — this section is a QUEUE, and its items are verified by the PR that takes them.


### 1 — Camera Phase + RaceScreen Refactor ✅ Shipped (PR-A1…PR-F) — only PR-G (UI bugs) open

> **Status update:** This is the May 2026 camera rebuild, and it has effectively shipped — all of
> PR-A1, PR-A2(-Diagnose), PR-A3, Phase 4, PR-B, PR-C, PR-D, PR-E, PR-F are ✅ (see list below),
> and Bug A/B/C are all fixed. The **only** remaining sub-item is **PR-G (UI bugs: Cancel Race +
> Fullscreen API)**. Not to be confused with later camera-polish work (e.g. leader-zoom floor
> `9db8188`, ratchet fix `9339e3d`, 2026-06-24). Kept under "Hot" only for the open PR-G remainder.

**Concept documentation sprint fully completed. PR #60 merged 2026-05-03.**
Authoritative specification in `docs/CAMERA_DIRECTOR.md` (13 sections, all §13.2 questions UI-1–UI-8 answered).

**3 structural bugs identified** (empirically from code analysis):

- `DEFAULT_SPEED_SCALE_CONFIG.maxScale=4.0` in `defaults.js:112` → Fix: `maxScale=10.0`

- Space Sprint at ~131 px/s (reference), race duration ~144s

- Open tracks: duration slider in setup screen, finishT dynamically from track physics

**Camera direction philosophy decided (TENDENCY LOGIC, not constraint system):**
LEADER_ZOOM as default tendency, lead-group duels trigger BATTLE_ZOOM (minGapInSpitzengruppe),
sprite corridor [min, max] as hard camera constraints, OVERVIEW random jitter [15s–25s].
N=4–100 considered; lead group = clamp(round(N×0.1), 3, 10). Cross-reference: D7d.

**Sub-PR plan (9 PRs):**

- PR-G: UI bugs (Cancel Race + Fullscreen API)

Approach: PR-A1 → PR-A2-Diagnose → PR-A2 → PR-A3 → Phase 4 → PR-B → PR-C → PR-D → PR-E → PR-F → PR-G.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (PR-G, the one open remainder):** half of it has landed and half has not. `requestFullscreen`/`exitFullscreen` are wired at `client/src/screens/RaceScreen/index.jsx:1763` and `:1765` *(as of 2026-09-02; on 2026-10-17 they are at `:1486` and `:1488`, inside `toggleFullscreen`, and since FULLSCREEN-USEFUL-1 the same day at `:1563` and `:1565`)*; **Cancel Race is not in the client at all** — no `cancelRace` and no such control. Waiting on the Cancel Race half.

---

### Race Duration Recalibration for Race End ⏳ Low Priority

**Status:** Accepted with doc clarification (PR-A2.6). No user complaint trigger so far.

Currently `race_baseSpeed` is calibrated to the **median racer**. Race end (last finisher) can
deviate ±6–8% from `targetDuration` — intrinsically due to the spread mechanic (minimum of N draws
from U[spreadMin, spreadMax]).

If user complaints about race duration deviations ever arise:

- Calibrate `race_baseSpeed` formula to **race end** instead of median (different `E[min_n]` correction)

- Race end would then be within a ±5% guarantee

**Effort:** 1–2 days. Including re-verification of all race tests.
**Priority:** Low. Currently accepted with explicit doc clarification in ARCHITECTURE.md.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** accepted with a doc clarification and gated on a trigger that has not occurred — waiting on a user complaint about race duration.

---

### TLH — Track Lifecycle Hybrid — TLH-1 ✅ TLH-2 ✅ Track Delete Safeguards ✅ → TLH-3 ⏳ deferred

Three conceptual problems were uncovered while attempting to draw default track geometries (user browser test 2026-05-01, data loss bug):

1. "Draw Geometry" button opens blank track editor without preset context → creates a new unconnected track
2. Backend PUT ignores client geometryId (`existing.geometryId` hardcoded) → geometry link is broken on save
3. Track delete deletes associated geometry via `removeCachedTrackData` without usage check
4. Default tracks exist only as code constants, not as server records → UI flow for them does not work

**TLH-1 — Backend Fixes + Migration (Sub-PR 1) ✅**

- Frontend load order: server → cache → code bundle (`defaultTracks.js`)

- Code bundle initially with empty geometries (bootstrap)

- Status banner when code bundle mode is active: "Server unavailable — showing default tracks (limited functionality)"

- Export button in dev screen: writes current server tracks as JSON snapshot (user commits manually)

> **Order matters:** TLH-1 makes the system safe (backup + no data loss bugs), TLH-2 makes it usable (correct UI flow), TLH-3 makes it resilient (offline fallback). TLH-3 was deferred until after the Camera Phase. See `docs/TRACK_LIFECYCLE.md` for the full spec.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (TLH-3 only):** TLH-1, TLH-2 and the delete safeguards are shipped; the code-bundle fallback and status banner are not in the client. Waiting on the Camera Phase, by its own deferral.

### 1a — Draw Default Tracks ✅ Completed 2026-05-02

All 5 geometries drawn and saved in the track editor:

- **D7d** — 100-racer performance (spatial grid, smarter camera, LOD) — deferred until after Camera Phase

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE as an echo only:** this is the *Draw Default Tracks* completion plus the D7d status line, and D7d is an OBSERVATION since 2026-08-23 (PART TWO D18), not a work item. Waiting on nothing.

---

## Ready — spec exists, concept decided

**verify (section-wide):** these carry a spec but no acceptance number, so a command can say whether the code exists and not whether it is right. Each needs its spec read before a check can be written.


### CI / dependency hygiene — owner decisions (from the 2026-07-22 audit episode)

**BOTH ARE NOW DECIDED — 2026-08-23, PART TWO D21 and D22 — and both are struck below rather than
deleted (D4).** Context: CI's `npm audit --audit-level=high` step failed on five
consecutive runs (back to 2026-07-20) with no code change on our side — two fresh upstream
advisories against DEV dependencies (`js-yaml` GHSA-52cp-r559-cp3m, `brace-expansion`
GHSA-3jxr-9vmj-r5cp). Fixed lockfile-only in `869615b`.

**AND THE THIRD GAP THIS EPISODE NAMED IS ALREADY CLOSED — stated here because a reader arriving at
the audit questions will look for it.** CHECK-AUDIT-1 found that **`server/` was audited by
nothing**; SERVER-AUDIT-1 closed it, and it was re-confirmed at source on 2026-08-23:
`scripts/audit-gate.mjs` takes a `--tree=` argument, `.github/workflows/ci.yml` runs it with
`--tree=server` on every push and pull request, and `audit-schedule.yml` runs **both** trees daily
under `--report-only`. The struck entry is in PART TWO, *Before the VPS migration*.

- [x] ~~**Audit-gate policy for DEV dependencies.** ⏳ OPEN.~~ **ANSWERED 2026-08-23 — PART TWO D21:
  DEV DEPENDENCIES REPORT, THEY DO NOT BLOCK.** His reason is that a dev dependency never runs in
  front of a viewer, so the split he chose is the second of the two options this item listed:
  hard-fail on runtime dependencies, report-only on `dev` ones. The trade-off it named — prompt
  patching vs. unrelated red builds blocking merges — is decided in favour of not blocking.
  **THE POLICY QUESTION IS CLOSED; THE BUILD IS NOT ORDERED HERE.** What it needs is already
  half-present and is written down in D21 so the next block does not re-derive it:
  `scripts/audit-gate.mjs` already runs `npm audit --omit=dev` alongside the full audit and annotates
  each blocking line `PRODUCTION` / `dev-only` / `reachability UNKNOWN`; the PASS/FAIL policy simply
  does not read that annotation yet, and `reachability UNKNOWN` must not become dev-only by default.

- [x] ~~**`body-parser` LOW runtime advisory (GHSA-v422-hmwv-36x6) in `server/`.** ⏳ OPEN.~~
  **RECORDED, NO ACTION — 2026-08-23, PART TWO D22.** Below the `high` gate, so CI is unaffected and
  the gate prints it as an advisory line. It was deliberately NOT bundled into the CI-unblock commit,
  and it stays unbundled: unlike the two client fixes this is a **runtime** dependency, so the bump
  deserves its own decision and its own verification rather than riding along in a chore commit.
  **It is revisited when `server/` is next bumped for another reason**, not on its own schedule.

### Browser seed — follow-ups (noted, NOT built; owner decision)

Quick-Test races are seed-deterministic as of 2026-07 (see `docs/SIM.md` → _Browser determinism_).
An empty seed field draws a fresh seed per race and shows it in the HUD; a typed number fixes the
race. Typed values persist for the browser session. Status of the follow-ups:

**THE FIRST TWO WERE DECIDED TOGETHER ON 2026-08-23 — PART TWO D23 — because they are one thing:**
a real race gets a real seed, and the seed outlives the browser session. **BUILT on `feat/race-seed`
and NOT MERGED — it waits for his eye.** See
[SEED-REAL-RACE-1](../reports/night/SEED-REAL-RACE-1.md).

**WHAT SHIPPED ON THAT BRANCH, so the two items above can be read against something concrete.** The
normal start path resolves its seed through the SAME module Quick Test uses
(`client/src/screens/SetupScreen/quickTestSeed.js`) — empty field draws, typed value fixes, 0
unreachable. The field is a host-facing control in the **Race Settings** panel, and it persists in
`localStorage`; the seed the last race actually RAN with is kept under its own key, because a DRAWN
seed is never written back into the field and would otherwise have no record. It is shown on the
**Result screen** beside track and time, stored on the race-history entry, and offered back in the
setup panel as *"Last race: N — run it again"*. **The third follow-up below is untouched.**

**THE FALLBACK FOR AN OLDER STORED RACE, decided and proved rather than left implicit:** a payload
with no `racePlanSeed` keeps the legacy meaning — **0, unseeded** — and is **never back-filled**.
Handing a stored race a seed it never ran with would be a worse lie than "not reproducible", so the
result screen and the history entry both apply `> 0` rather than `!= null` and report such a race as
having no seed at all.

- [x] ~~**Seed for the normal "Start Race" path.** ⏳ OPEN — owner decision.~~ **DECIDED
  2026-08-23 — BUILD IT (PART TWO D23).** Of the two options this item named — adopt the Quick-Test
  model, or leave it unseeded on purpose — he took the first, and the reason is the one the item
  understated: it hardcoded `racePlanSeed: 0`, so **no race he watches is reproducible, including
  the ones he judges.** The Quick-Test model is adopted rather than a second one invented: same
  semantics, same module.

- [x] ~~**Seed persistence beyond the session.** ⏳ OPEN — owner decision.~~ **DECIDED 2026-08-23
  — IT MUST OUTLIVE THE SESSION (PART TWO D23).** The condition this item set — *only if eye-tests
  need a pinned seed to survive a restart* — is exactly the case he described: he watches a normal
  race, closes the browser, comes back and re-runs that race. `sessionStorage` cannot serve that.

- **Replaying a browser seed in the sim.** The two engines are deterministic _individually_, but a
  browser seed does not reproduce frame-for-frame in the sim (different per-race seed derivation and
  timestep). Making one seed mean one race in both engines is a separate, larger piece of work.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE, and it is now better understood:** SEED-PARITY-1 (`0e11777b`, 2026-09-02) established that the seed FIELD means the same thing in both paths and the divergence is the ROSTER — a nameless field runs a different race at the same seed, because `stablePairBit` hashes the name. Waiting on the larger piece of work the entry names.

- **Visual Racer Effects** — Surface-class-driven trail system. Four sub-PRs:
  - ✅ **VRE-1** — Foundation: 4 generator modules (`particle`, `cloud`, `splash`, `line`), 9 default surface classes, registry with override resolution, `/api/surface-classes` backend API (CRUD, atomic writes), `surfaceClassLoader.js` cache, `surfaceClassApi.js` service layer. 64 frontend + 24 backend tests. No UI, no race integration.
  - ✅ **VRE-2** — Surface class editor in dev screen. Master-detail layout: class list with Default/Modified/Custom badges on the left, animated live preview canvas + generator config editor on the right. `SurfaceClassManager.jsx`, `SurfaceClassPreview.jsx`, `useSurfaceClasses.js`. 36 new unit tests + 31 new e2e tests (smoke + UX verification). 1084 unit + 183 e2e tests total.
  - ✅ **VRE-3** — Racer/track association: `surfaceClasses` on SpriteRacerType + `getSurfaceClasses()`, all 20 racer types with classes, surfaceClasses in TUNABLE_FIELDS + CONFIG_SNAPSHOT, `filterRacerTypesForTrack()` in registry.js, surfaceClasses on DEFAULT_TRACKS + server migration, pill multi-select UI in RacerEditModal + TrackManager, SetupScreen filter + surface hint. 1134 frontend + 60 backend tests. 2 Playwright specs (smoke + UX verification) written.
  - ✅ **VRE-4** — Race integration: `trailResolver.js` with `resolveTrailEmitter()`. RaceScreen dispatches trail via emitter per racer; home trail fallback when no match. `trackSurfaceClasses` in raceData. 14 new unit tests + Playwright specs.

---

## Completed Items (Phase Completions)

**verify (section-wide):** the section is a record; the one open line is a pointer into it.


| Item                            | PR     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ✅ **D3.5.1**                   | #13    | SpriteRacerType config-driven base class, tintSpriteWithMask                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ✅ **D3.5.2**                   | #15(?) | Horse/Duck/Snail → SpriteRacerType migrated, `_createTrail` removed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ✅ **D3.5.3**                   | #16    | 9 new racer types (Elephant, Dragon, Snake, Giraffe, Buggy, Motorbike, Plane, F1, Rocket)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ✅ **B-7**                      | #17    | Dev screen UI drift: code registry as single source of truth, racerTypeOverrides map                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ✅ **B-8**                      | #17    | SetupScreen footer/pills emoji mapping: from getRacerType().getEmoji() instead of hardcoded map                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ✅ **W3**                       | #17    | Session-only racer override selector in setup track tab, filters disabled types                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ✅ **B-9**                      | #17    | Test-3.1 filter: override selector shows only active types                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ✅ **Q-1 to Q-5**               | #17    | Dead exports, unused imports, TODO tags, JSON.parse hygiene, file headers                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ✅ **D9**                       | #19    | Race engine speed refactor: speedMultiplier affects race speed, explicit lap/time choice, dynamic finish line for open tracks, runout behavior, 2s result delay, 22 Playwright e2e tests. Master `dad3300`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ✅ **D3.5.5**                   | #21    | Per-type tuning UI in dev screen: 6 fields (speedMultiplier, displaySize, basePeriodMs, leaderRingColor, leaderEllipseRx, leaderEllipseRy) live-apply via edit modal. CONFIG_SNAPSHOT, normalizeOverrideMap (legacy migration), InfoTooltip component. 678 unit + 36 e2e tests. Master `2d76bc3`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ✅ **D10**                      | #23    | Track size variability + auto sprite scaling + image-first workflow. worldWidth/worldHeight automatically from image dimensions (naturalWidth/naturalHeight). Hard limit 8000×4096. Image required to save. Dimension mismatch dialog. TrackEditor zoom+pan. trackWidth variable. Auto sprite scaling formula. All 8 requirements (A1-A8) met. Hotfix `13a2dd2` (🏁 default icon). 694 unit + 75 e2e tests. Master `13a2dd2`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ✅ **B-Wave**                   | #25    | UX polish sweep: B-1 (player group load StrictMode fix), B-3 (winners max 5→20), B-10 (InfoTooltip auto boundary), B-11 (display size tooltip), B-12 (maxPlayers configurable), B-13 (language selector removed), B-14 (TrackManager hint), B-15 (all German UI strings → English). 694 unit + 88 e2e tests. Master `697e081`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ✅ **B-16 + B-17**              | #26    | Large tracks: B-16 CameraDirector adaptive zoom (zoom = worldW/VIEW_W, max 6), B-17 track speed scaling (baseSpeed ÷ pathLengthPx/referencePathLength). pathLengthPx calculated on track save + migration for existing geometries. SpeedScaleSection in dev screen. 719 unit + 100 e2e tests. Master `7cdde15`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ✅ **fix/list-tracks**          | #27    | Root cause fix for large-track render bug: `listTracks()` did not return worldWidth/worldHeight → bsX=1.0 → only ~549px visible on 6000px world. A1: 2-line fix in trackStorage.js. A2: migration IIFE in storage.js. 723 unit + 103 e2e tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ✅ **fix/camera-polish + Q-14** | #28    | CameraDirector: adaptive zoom (zoom=worldW²/VIEW_W/worldW, clamp 0.15–6), clampOffset 2-anchor formula, top-3 focus. cameraZoomFactor invariant (REFERENCE_CAMERA_ZOOM/cam.zoom, closed tracks only). BaseSpeedSection in dev screen: tunable min/max baseSpeed, spread preview, 2-lap gap estimate. Q-14 lapUtils SoT: DEFAULT_BASE_SPEED_CONFIG from defaults.js, private constants, optional params on openTrackFinishT/estimatedSecondsPerLap. camera-polish-ux-verification.spec.js (31 tests, permanent). 759 unit + 157 e2e tests. Master `750d826`.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ✅ **D11**                      | #30    | Racer behavior: soft avoidance + drafting. Asymmetric avoidance (trailer yields, leader holds lane) — eliminates symmetric force cancellation in packs. Proximity-scaled force, configurable avoidanceDistance/lateralForce/maxLateral. Speed brake for adjacent racers. Drafting boost for close followers in same lane. World-edge camera clamp (finding 2, prevents black strips at high zoom). Camera-zoom-aware sprite scaling for open tracks: `computeOpenTrackCameraZoomFactor()` produces identical on-screen size as closed-track reference at any zoom. Pixel-floor logic: `minVisiblePixels` (default 32) ensures sprites never vanish on wide tracks. All 5 params tunable in dev screen. 809 unit + 183 e2e tests. Master `d46cab2`.                                                                                                                                                                                                                               |
| ✅ **D7a**                      | #33    | Proportional sprite scaling + min-size floor + relative zoom ratios + label scaling. cameraZoomFactor + REFERENCE_CAMERA_ZOOM removed. computeRenderDisplayScale as single source of render pipeline: max(proportionalScreenPx, minTargetScreenPx). CameraDirector: overviewZoom × ratio per state (LEADER:1.4, BATTLE:1.6, COMEBACK:1.3). Label scaling with effZoom. Q-15 structurally addressed: 4 scaling factors → 1 pipeline. 808 unit + 183 e2e tests. Master `a49baa0`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ✅ **D7a-Plus**                 | #35    | Per-type minTargetScreenPx with live preview. Slider + animated canvas preview in RacerEditModal. Global default hint, modified badge, reset. getEffectiveMinTargetScreenPx() in render pipeline. Scroll indicator follow-up (fade gradient). CC smoke test convention: verification sources clarification. Master `27cba65`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ✅ **D7b**                      | #37    | Lane-free: physicalY system fully replaces currentLaneY/targetLaneY. physicalY ∈ [-1,+1] (0=centerline). Home force spring, anisotropic avoidance distance (t×tWeight + physicalY×yWeight), cone drafting (world coordinates), speed brake for adjacent racers, soft repulsion + hard clamp. 13 new/updated tunable parameters in dev screen. Lane code hard removed. Unit + e2e tests updated.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ✅ **D7b-fix B1+B2**            | #37    | Follow-up commit on branch D7b: B1 — start spread: racers start evenly distributed over [-startSpreadRange, +startSpreadRange] instead of all at physicalY=0 (computeStartPhysicalY, new dev screen parameter). B2 — yDiff=0 edge case: when both racers have the same physicalY, no lateral force is applied (prevents all trailers flying toward +1).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ✅ **D7b-fix B3**               | #37    | Anti-stacking (force imbalance, was listed as D11 finding in backlog): avoidance forces are normalized by sqrt(neighborCount) — prevents boundary clinging with 20+ racers where linear force accumulation overwhelmed restoring forces. New defaults on 2026-04-29: homeForceStrength=0.04 (+122%), softRepulsionStrength=0.10 (+67%), lateralForce=0.010 (−33%) — that day's values, not today's.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ✅ **D7c**                      | #39    | Row start + speed bonus + track capacity. `computeRowLayout` (shuffled, row assignments), `computeRowPhysicalY` (full spread also for last incomplete row), `computeSpeedBonus` (factor 1.0 = pole-neutral), `computeMaxRacersDefault` (auto capacity from pathLengthPx). Closed tracks: back rows start at negative t (tPos wraps correctly). Open tracks: t=0 through EditorShape clamp. `maxRacers` on track with "modified" badge. Setup screen: row hint + capacity warning. Dev screen row start section: 4 parameters. 21 unit + 6 e2e tests.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ✅ **D7c-fix**                  | #39    | Bug: `trackWidth` metadata (140 px, calibrated for 1280px world) gave `racersPerRow=1` on large worlds (6000px) → all 20 racers in single rows → single vertical line. Fix phase 1: `EditorShape.getActualTrackWidth()` measures real geometric width (median, cached). Fix phase 2 (D7c-fix-v2): formula completely in world pixel space: `computeRacersPerRow(trackWidthPx, frameSizePx)` = `floor(2×trackWidthPx/frameSizePx)`. `trackWidth` field completely removed from track data model — TrackManager dropdown removed, `raceData.trackWidth` and `track.trackWidth` removed. Fix phase 3 (D7c-fix-v3): floating-point rounding. **Note (scale-cleanup 2026-06-07):** `getActualTrackWidth()` is now the FALLBACK only. Physics reads `track.width` first (`track.width ?? getActualTrackWidth()`). The Track Editor stores the true physical lane width as `track.width`; `getActualTrackWidth()` can overestimate (e.g. Space Sprint: 449 px spline vs 300 px stored). |
| ✅ **D7c-Phase4**               | #39    | Three fixes on feat/d7c-row-start-with-speed-bonus. (1) **startSpreadRange 0.7→0.95**: default increased; migration: saved value 0.7 is updated to 0.95 on load. (2) **Formula mismatch fix**: `computeRacersPerRow` now receives `effectiveWidth = geometricWidth × startSpreadRange` — packing calculation now matches actual racer distribution (before: formula used 100% of track width, distribution only 70%). Updated in RaceScreen, TrackManager, SetupScreen. (3) **Open track layout**: a) Assembly area — rows start at `t = (totalRows − rowIndex) × deltaT_per_row` instead of negative t → no more clamping, all rows within track. b) `runoutZone` parameter (default 0.05) — finish line on open tracks at `1.0 − runoutZone` (tunable in dev screen). No more `openTrackFinishT` in RaceScreen. Setup screen shows finish % from runoutZone. Migration for startSpreadRange + runoutZone validation in loadRaceBehaviorConfig.                                 |

| ✅ **D7b-fix B4** | #98 | Free-lane separation + home force reduction. Additive impulse logic on geometric overlap: `isSideFree()` checks left/right space against all other active racers; deterministic direction choice via `stablePairBit` when exactly equal physicalY. `homeForceReductionOnOverlap: 0.3` on 2026-05-14 — home force reduced to 30% during geometric overlap so free-lane can complete the separation. Geometry metadata (`frameSizePx`, `trackWidthPx`, `pathLengthPx` — field names from scale-cleanup rename) passed from RaceScreen to racer. `reRollVariationPercent: 45 → 58` (2026-05-14; both superseded since). 13 new unit tests. 94 files / 1741 tests. |
| ✅ **Scale Cleanup** | `feat/open-track-overlap` | Foundation fix: physics now measures the world that is drawn. Three sources of truth corrected: (1) `trackWidthPx` reads `track.width` (stored by Track Editor, e.g. 300 px for Space Sprint) first, `getActualTrackWidth()` only as fallback for legacy tracks without stored width. (2) `drawnBodyWidthPx` = `bodyRef.bodyNarrow` from `computeBodyNarrowRef` (true visible body width), not `physicalSpriteSize × bodyFillX`. (3) `drawnBodyLengthPx` from render primitives independently. (4) physicalY ↔ px helpers `pxToPhysicalY` / `physicalYToPx` route ALL lateral conversions; raw `× trackWidth` was off by 2×. Six denominator/BLOCKED sites in `raceBehavior.js` fixed. Naming cleanup: 9 field renames, 2 getter renames, dead branches removed. All 19 sweep scripts + diag scripts updated. 2629/2629 tests. See `docs/ARCHITECTURE.md` § Scale & Size and `reports/open-track-overlap/34-scale-build.md`. |

| ✅ **Priority System** | #100 | 4-mode home force priority system (Phase 2). OVERLAP / COOLDOWN / BLOCKED / NORMAL — home force only active in NORMAL, so free-lane and avoidance resolve collisions first. `priorityExtras` param in `applyRacerBehavior`; legacy path (`homeForceReductionOnOverlap`) kept for tests. Escape hatch: after `blockedTimeoutFrames` (default 60) consecutive BLOCKED frames, `blockedEscapeForce × homeForceStrength` (default 30%) kicks in. M-overlay: colored rings, frame count, avg/max stats, blocker detail panel. DevScreen: PrioritySystemSection with cooldownMs, blockedTimeoutFrames, blockedEscapeForce. **BLOCKED check iterations:** (1) bounding box (false positives — Decision Log #9) → (2) line segment distance (too restrictive, racers with forward movement on path block incorrectly) → (3) **target point check** (final): checks only point (r.t, physicalY=0), distance < spriteSize → BLOCKED; reactive per frame, no lookahead needed. `lookaheadFrames` removed from DevScreen. |
| ✅ **Phase 3B** | squash `07bea7b` | BATTLE_ZOOM (isolation+greedy expansion+centroid), COMEBACK_ZOOM (green ring, globalAlpha), LEAD_CHANGE_ZOOM (lead change). Direction system: weighted candidate pool + OVERVIEW scheduler. Fixes: OVERVIEW zoom fix (L83), OVERVIEW pan jump (L84), ctx.filter→globalAlpha (L86), overlay sets clear. 3 new HUD components. +54 unit. 2041/2041 ✅. Master HEAD `07bea7b`. |

- **B-6** (speedMultiplier bug) — subsumed by D9. Was planned as a separate fix,
  fully resolved by the D9 refactor (PR #19).

---

## Planned — needs spec

**verify (section-wide):** for an item with **no spec** there is nothing a command could compare the
tree against, and that is this section's own name — such an item leaves here by being specified, not
by being checked.

**BUT THAT IS NO LONGER TRUE OF THE WHOLE SECTION, corrected 2026-08-23 (BACKLOG-SORT-42).** Sorting
the 42 found that a number of these items are not unspecified at all — they name a file, a key or a
function, and a one-line command decides them. **Those now carry their own `verify:` line and it
takes precedence over this paragraph.** The section-wide claim covers only the items that still have
none. **The distinction matters because "no spec" was doing double duty**: it described items nobody
had thought through *and* items nobody had checked, and the second group turned out to contain four
already-settled questions.


### Phase D (Racer Design Development)

- **D3.6** — File reorganization: `racer-types/` → `racer-configs/` (~~39 files~~ — ★ **80 tracked
  files, counted 2026-09-24 with `git ls-files client/src/modules/racer-types/`**; the 39 is from an
  earlier tree and understates the move by half).
  Separates configuration from engine code. Small standalone PR.
  **verify:** `git grep -l "racer-configs" -- client/src` returns nothing and
  `client/src/racer-types/` still exists, so **still open**. *(Path repaired 2026-09-27,
  DELIVERY-CLEAN-1 §9: the folder moved from `client/src/modules/racer-types/` to
  `client/src/racer-types/` on 2026-09-24, recorded at `docs/OPEN.md:164`. Both halves re-run at
  the new path today — 0 hits for `racer-configs`, 80 tracked files — so the verdict is
  unchanged; only the address was stale, and as written the command had stopped being able to
  answer.)*

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** its own command still decides it — `git grep -l "racer-configs" -- client/src` returns nothing and `client/src/racer-types/` still exists (address repaired 2026-09-27; see the verify line above). **Now more expensive than when it was written:** REGISTRY-LITERALS-1 (2026-09-02) put the registry inside the engine hull, so this rename is a 40-file reach and pays the world fingerprint.

- 👁 **D7d** — 100-racer performance. **DOWNGRADED 2026-08-23 FROM A WORK ITEM TO AN OBSERVATION —
  PART TWO D18.** **THE LIVE ENTRY** (a status echo of it also sits in *Order of Next Steps*; edit
  only this one).
  **His decision rests on his own use: he runs 100-racer races routinely and has seen nothing
  wrong.** So the three mechanisms below are **NOT ORDERED**, no direction is given on them, and
  nobody is to build one against a performance problem nobody has observed. **If it ever bites it
  shows as STUTTER — and then it is a MEASUREMENT question, not this item.**
  - ~~Spatial grid for O(N) avoidance performance~~ — not ordered
  - ~~Smarter camera for pack overview~~ — not ordered
  - ~~LOD or similar strategies for 100 racers~~ — not ordered

  **verify:** `git grep -lni "spatial grid\|spatialGrid" -- 'client/src/**'` — it returns nothing, and
  `\bLOD\b` over `client/src/**` is also empty (checked 2026-08-23), so neither named mechanism
  exists. **That command no longer decides an OPEN item** — it now only confirms the observation's
  premise, which is that none of this was ever built. The pattern can match; it is ordinary
  vocabulary.
  **A NAMING COLLISION, so it is not read as a cross-reference:** this item is `D7d`, a Phase-D
  sub-item. It has nothing to do with **decision D7** in PART TWO.

### Phase B (Wiring Gaps + UX Improvements)

- ~~**B-UX-Pause** — Pause + resume race~~ — **BUILT 2026-10-13 on branch `feat/pause-resume`,
  accepted by the owner the same day and merged with review/2026-10-13.** Moved to PART TWO, *Pause and resume a running race*, with its
  original description.

- **B-UX-MinMax** — Dev panel min/max pairs UX: replace silent rejection with visual warning, consistent for speed range (RaceTuningSection) + overviewCooldownMin/Max (CameraZoomTuningSection) + any future min/max pairs. Currently an invalid value (min > max or max < min) is silently ignored — no feedback for the user. Fix: red border or inline text ("Min must be less than Max") when limit is violated. Small standalone PR.
  **A PRECEDENT NOW EXISTS TO COPY, found 2026-08-23 (BACKLOG-SORT-42):** `DynamicsTuningSection.jsx`
  already renders *"Invalid: min must be > 0 and < max."* inline. **Neither section this item names
  has one** — so the work is to apply an existing pattern in two places, not to invent one.
  **verify:** `git grep -ni "must be" -- client/src/screens/DevScreen/sections/RaceTuningSection.jsx client/src/screens/DevScreen/sections/CameraZoomTuningSection.jsx` — returns nothing, so **still open**
  _(Arose during Phase 4 slider implementation 2026-05-06, Severity: LOW — currently consistent with existing speed range convention)_

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** its own command still decides it — `git grep -ni "must be"` over `RaceTuningSection.jsx` and `CameraZoomTuningSection.jsx` returns nothing, while the precedent it names still exists. Waiting on somebody applying it in two places.

- ~~**B-2** — TrackSelector: custom track behavior when geometry is missing~~ — ✅ **CLOSED
  2026-08-23 (BACKLOG-SORT-42). Closed by `5bde5a94` (QUIET-FAILURES-1, 2026-08-17)**, confirmed at
  source: `SetupScreen.jsx` computes `selectedGeometryReady` from `getTrack(geometryId)` — the cache,
  not the summary — and gates `canStart` on it, so a track whose geometry is missing is **REFUSED**
  rather than started as the wrong race mode. **The general rule this leaves behind:** a missing
  geometry used to resolve to `false` = CLOSED, so an OPEN track quietly ran as a laps race; where
  there is nothing honest to guess, the answer is to refuse rather than to default.
  **verify:** `git grep -n "selectedGeometryReady" -- client/src/screens/SetupScreen/SetupScreen.jsx`

- **B-5** — System backup/restore/reset: **end-to-end verification only — THE WIRING EXISTS.**
  Corrected 2026-08-23 (BACKLOG-SORT-42): `SystemSettings.jsx` imports and calls `exportAllStorage`,
  `importAllStorage` and `exportDiagnosticSnapshot`, downloads a `racearena-backup-*.json`, and
  re-seeds defaults after reset. **"Wiring missing" was already false** — see the correction at
  *Order of Next Steps* item 18. What is open is an end-to-end pass over export → import → reset.
  **verify:** `git grep -n "importAllStorage\|exportAllStorage" -- client/src/screens/DevScreen/sections/SystemSettings.jsx`

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** its own command still decides it — `exportAllStorage` and `importAllStorage` are imported and called in `SystemSettings.jsx:12-27`, so the wiring is there and what is open is the end-to-end pass. Waiting on somebody performing export → import → reset.

### Phase Q (Quality Hygiene)

**Refactor chunks (high structural debt — addressed in upcoming phases):**

- ~~**Q-19 — `TrackEditor.effects.test.jsx` flaky**~~ — ✅ **CLOSED 2026-10-13 AS FIXED, by the owner's
  decision on the history in [OLD-ITEMS-1](../reports/release/OLD-ITEMS-1.md) §3** (PART TWO has the
  closing entry). Before that: ★★ **MEASURED 2026-09-24: 0 failures in 20 full
  parallel suite runs. NARROWED, NOT CLOSED.**
  The measurement this item has been waiting on since 2026-08-23 has been taken: twenty full client
  suite runs against an unchanged tree, counting, no retries. **20 GREEN, and the suspect file did
  not fail once.**
  ★★ **What that does and does not establish — the difference is why this stays open.** It BOUNDS the
  rate: a one-in-five flake would almost certainly have shown (chance of missing it 0.8^20 = 1.2%); a
  one-in-fifty very likely would not (0.98^20 = 67% chance of missing it). **A FREQUENT flake is
  refuted; a RARE one is not.** The honest verdict is *not reproducible at this rate*, never *fixed*
  — and nothing was changed to make it pass.
  ★ The configuration has also moved since the flake was last seen (the suite is bounded at 4 workers
  since 2026-08-27), so this counts against a different arrangement than the one that produced it.
  **Close it only on a much larger N, or delete it when the file goes.**
  Evidence: `reports/evolution/POLISH-2026-09-24B.md` §1.
- **Q-8** — Watch list: TrackManager.jsx and BrandingProfiles.jsx. **THE LOC FIGURES ARE REMOVED
  RATHER THAN UPDATED.** Recorded as 535 and 330; measured 2026-08-23 as **654** and **559** — both
  now past the 400-line threshold this watch exists to enforce, having grown while the watch
  produced no action. **A watch that produces no action is a comment.**
  **verify:** `git grep -c "" -- <file>` — **still open while either exceeds 400.**
  Consider refactor at next extension.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** re-measured today — `TrackManager.jsx` **654** lines and `BrandingProfiles.jsx` **566**, both still past the 400-line threshold the watch exists to enforce.

- **Q-9** — Watch: `racer-types/index.js` — candidate for splitting. Recorded at 286 LOC;
  **540 on 2026-08-23**, nearly doubled.
  **verify:** `git grep -c "" -- client/src/racer-types/index.js` — **still open above 400.**
  *(Path repaired 2026-09-27, DELIVERY-CLEAN-1 §9 — at the old address the command matched
  nothing and exited 1, so this check had quietly stopped being able to answer.)*
  (override API vs. registry vs. boot logic). Not a problem today, monitor.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** re-measured today — `client/src/modules/racer-types/index.js` is **540** lines, still above 400.
  ★ **Re-measured 2026-09-27 (DELIVERY-CLEAN-1 §9): `client/src/racer-types/index.js` is 478
  lines**, 62 fewer than the 2026-09-02 reading. Still above 400, so the row stays open on its
  own criterion — the verdict is unchanged and only the number was stale.

- **Q-10** — Watch: `RacerEditModal.jsx`. Recorded at 302 LOC and described as *already 75% of
  the 400-LOC threshold*; measured 2026-08-23 at **670 — 68% PAST it**, and the file has moved to
  `client/src/screens/DevScreen/sections/`.
  **verify:** `git grep -c "" -- client/src/screens/DevScreen/sections/RacerEditModal.jsx` —
  **still open above 400.**
  Keep an eye on it at D8 (full config editor).

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** re-measured today — `RacerEditModal.jsx` is **670** lines, still above 400.

- **Q-27** — Background image weight. ★★ **MEASURED 2026-09-24, AND THE QUESTION HAD THE WRONG
  SHAPE.** This item, and `OPEN.md` after it, asked what 51.6 MB of backgrounds costs **at first
  paint**. The answer is **nothing**: there are **ZERO image bytes in the client bundle** (3.49 MB
  across 52 files — 0.89 MB JS, 0.06 MB CSS, 2.54 MB fonts and sprites). Backgrounds are fetched at
  runtime by URL (`trackLoader.js:53`) and cached per session (`bgImageCache.js`), so **no background
  is ever on the first-paint path and all ten are never loaded together.**
  **The real cost is per track, paid when one is chosen:** median **3.61 MB**, worst **9.69 MB**
  (river-run); seatrack 9.53 and mountainstreet 9.32 are the only others above 5 MB.
  ★ ~~**Still open as a DECISION rather than a measurement**~~: the worst single track is nearly three
  times the entire application bundle — roughly 8 s on a 10 Mbit link before it is drawable. Whether
  to re-encode is a visible change and is the owner's. **No optimisation was attempted.**
  ★★ **THAT SENTENCE WAS ALREADY FALSE WHEN IT WAS WRITTEN — corrected 2026-09-25.** The decision had
  been taken the day before: **Q-27 is CLOSED in PART TWO, decided by the owner on 2026-09-23** — the
  backgrounds keep their current quality, `river-run` at 9.69 MB stays, no re-encoding. This
  measurement is dated 2026-09-24 and called the question open anyway, so the same subject sat in
  both parts saying opposite things. **PART TWO is the verdict; this stays only as the measurement
  behind it.**
  Evidence: `reports/evolution/POLISH-2026-09-24B.md` §2.
- **Q-20a** — Track editor load mode: background upload is now optional (F1-revised fix). But when a load-mode track has no background and the user saves without uploading one, the race engine is left without a background image. Consider: hint text "No background — race will show empty canvas" when a track is saved in load mode without a background.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** no hint text exists; waiting on somebody adding it.

- ~~**Q-12** — localStorage quota with large data-URL images~~ — ✅ **SUPERSEDED 2026-08-23
  (BACKLOG-SORT-42) by the background-cache removal of 2026-06-18 (L.4-BgCacheRemoved)**, which is
  recorded in the *Background cache for offline play* entry above. **Its premise no longer holds:**
  `git grep -n "data:image" -- client/src/modules/storage client/src/modules/track-editor` returns
  nothing, `trackCache.js` is still deleted, and backgrounds are served as server files
  (`server/data/backgrounds/`), not persisted as data-URLs. The storage layer also catches a failed
  write rather than throwing (`storage.js`, covered by a QuotaExceededError test).
  **The general rule kept:** localStorage is not an image store — 4–10 MB backgrounds cannot fit a
  5–10 MB total quota, which is why the cache was removed rather than tuned.

- ~~**Q-18** — RaceScreen integration test infrastructure~~ — ✅ **SUPERSEDED 2026-08-23
  (BACKLOG-SORT-42) by his decision D2 of 2026-08-23** (PART TWO): *"`RaceScreen` is not testable —
  the finding STAYS, nothing is done."* **Q-18 asks for precisely the work D2 declines.** The finding
  it rests on is still true and is still recorded in PART ONE; what is closed is whether to act on it.
  **Not evidence of testing coverage either way:** `client/src/screens/RaceScreen/` does carry unit
  tests today, but of extracted pieces (HUDs, ceremony, ending schedule, framing inputs) — not the
  integration tests this item asked for.
  _(Deep audit 2026-05-01, Severity: MEDIUM.)_

- **Q-21** — `.json.tmp` orphans on OneDrive EPERM fallback (TLH-1)
  `atomicWriteJson` writes `.tmp` first, then `renameSync`. If `renameSync` fails (OneDrive
  EPERM), fallback `writeFileSync` writes to the target file — after which `unlinkSync(tmp)` should delete the
  `.tmp` file. If that also fails, a `.json.tmp` file remains. `findBackupFiles`
  searches for `endsWith('.json')` and does not find `.json.tmp` — such orphans are never cleaned up.
  Possible approach: server boot routine scans `tracks-backups/` for `*.json.tmp` and deletes them,
  or `findBackupFiles` includes `.json.tmp`.
  **verify:** `git grep -n "json.tmp" -- server/src` — the only hits are test assertions that a
  `.tmp` does NOT remain after a normal write; **no boot sweep and no `.json.tmp` branch in the
  server's own `.json` filter (`tracks.js`), so still open** (checked 2026-08-23).
  _(Discovered TLH-1 2026-05-01, Severity: LOW)_

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** re-checked — the only `json.tmp` hits in `server/src` are the two test assertions that a `.tmp` does NOT remain after a normal write; there is still no boot sweep and no `.json.tmp` branch in the server's own filter.

- **Q-23** — Two-step save: no differentiated error message on background upload failure
  Track save is two-step: step 1 `PUT /api/tracks/:id` (geometry), step 2 `POST /api/tracks/:id/background`
  (image file). If step 1 succeeds and step 2 fails, the user sees a generic
  save error — not "geometry saved, background not". The background file remains permanently
  without upload in this case. Possible solutions: (a) separate error message per step with "Retry Background"
  option, (b) atomic save (rollback geometry if background fails). Effort: small–medium.
  _(Arose 2026-05-02 after background diagnosis dirt-oval, Severity: MEDIUM)_

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** the two-step save is unchanged and no differentiated error message exists. Waiting on a choice between the two solutions the entry names.

- **Q-13** — Sprite frame animation stutters with large sprites
  On 6000-tracks sprites become very large — frame changes appear jerky.
  **THE STRUCTURAL HALF HAS SHIPPED — confirmed at source 2026-08-23 (BACKLOG-SORT-42).**
  `maxTargetScreenPx` is live in `client/src/modules/autoSpriteScale.js`, the render-pipeline single
  source, as the CEILING term (`result = maxTargetScreenPx / (displaySize × frameEffZoom)`). The item's
  own closing condition was *"after PR-E + browser verification"*; **PR-E is in, the browser check is
  not evidenced anywhere.** So what remains is an EYE-TEST, not code.
  **verify:** `git grep -n "maxTargetScreenPx" -- client/src/modules/autoSpriteScale.js` — present, so
  the code half is done; **still open only until someone watches a 6000-track race and says so.**
  Fallback solutions (basePeriodMs scaling, frame interpolation) only if
  maxTargetScreenPx calibration is insufficient.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE, and only the eye-test half:** `maxTargetScreenPx` is present in `client/src/modules/autoSpriteScale.js`, so the code half is done; nothing in the tree evidences the browser check. Waiting on somebody watching a 6000-track race and saying so.

- **Q-29** — Shared RangeSliderSection component _(Post-Phase-4 audit 2026-05-06, Severity: LOW)_
  Three Phase-4 Dev-Screen sections share a 36-line slider pattern:
  `NameTagVisibilitySection.jsx`, `SpriteSizeRangeSection.jsx`, `CameraZoomTuningSection.jsx`.
  Extract into a shared `RangeSliderSection` component before more Dev-Screen sections are added.
  Estimated effort: ~2h.
  **verify:** `git grep -l "RangeSliderSection" -- client/src` returns nothing (checked 2026-08-23),
  so **still open**.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** `git grep -l "RangeSliderSection" -- client/src` still returns nothing.

★ **2026-10-13 — the owner closed V-1, V-2, V-6, V-7 and V-8 as obsolete or covered, and kept V-5 and
V-9 as one short sitting with him** (row *Owner sitting: V-5 backup/restore/reset and V-9
fullscreen*, held and closed 2026-10-17 — PART TWO; the reasons for each id are in [OLD-ITEMS-1](../reports/release/OLD-ITEMS-1.md) §2).
Each entry below is marked with its fate; the text under it is the history.

- ~~**V-1**~~ — ✅ **CLOSED 2026-10-13, obsolete:** the code it checks is gone — saved player lists
  became server-side player groups (`999f45ed`, `aea89b22`), covered by `playerGroups.test.jsx`.
  PlayerSetup B-1 loading-saved-lists bug. **ITS BLOCKER IS GONE — B-1 SHIPPED** in the
  B-Wave (PR #25, master `697e081`), recorded in *Completed Items* above. **So this is no longer
  "cannot start"; it is an unperformed verification of shipped work**, which is a different and much
  cheaper thing. Re-sorted 2026-08-23 (BACKLOG-SORT-42).
  **verify:** none can exist — it is a manual UI check of loading a saved player list.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE, and it cannot be established mechanically:** it is a manual UI check of shipped work. Waiting on somebody performing it.

- ~~**V-2**~~ — ✅ **CLOSED 2026-10-13, covered:** `SetupScreen.test.jsx` checks the refusal of a track
  whose geometry is missing. TrackSelector B-2 custom track behavior. **ITS BLOCKER IS GONE — B-2 IS CLOSED**
  (`5bde5a94`, QUIET-FAILURES-1); see the struck entry above. **This is now an unperformed
  verification of shipped work:** select a track whose geometry is missing and confirm Start is
  refused with a reason rather than starting the wrong race mode. Re-sorted 2026-08-23
  (BACKLOG-SORT-42). *(The same downstream shape holds for V-1↔B-1 and V-5↔B-5.)*
  **verify:** none can exist — it is a manual UI check.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE, and it cannot be established mechanically:** a manual UI check of shipped work — `selectedGeometryReady` is confirmed present at `SetupScreen.jsx:190` and gates `canStart` at `:192`, so what remains is the eye on it.

- ~~**V-3** — Result screen winner count B-3 (configurable?)~~ — ✅ **ALREADY ANSWERED 2026-08-23
  (BACKLOG-SORT-42): YES, it is configurable.** `winners` is a key in `defaults.js` with a DevScreen
  control and an InfoTooltip in `RaceDefaults.jsx` (decrement guarded at 1). The question this item
  asks has an answer at source; there is no work in it.
  **verify:** `git grep -n "winners" -- client/src/screens/DevScreen/sections/RaceDefaults.jsx`
  ★ **SUPERSEDED 2026-10-06 (REMOVE-WINNERS-SETTING-1):** the owner decided that day to remove the
  setting; the podium is three places everywhere (`PODIUM_PLACES`, `shared/podium.mjs`). The verify
  above now finds nothing, which is the point.

- ~~**V-5**~~ — ✅ **CLOSED 2026-10-17 by the owner sitting** (PART TWO, *Owner sitting: V-5 and V-9*):
  backup, import and reset were performed on the production preview at `78f1860e` and did what their
  texts say. System backup/restore/reset B-5 (data loss risk). **NOT INDEPENDENTLY OPEN —
  downstream of B-5** above. *(Its "data loss risk" note still stands as the REASON B-5 is worth
  doing, which is why this line is kept rather than struck.)*

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** not independently open — it lives or dies with B-5 above.

- ~~**V-6**~~ — ✅ **CLOSED 2026-10-13, obsolete:** the Dev Screen was rebuilt (DEVSCREEN-CHAPTERS-1), the
  owner looked at it and accepted it on 2026-10-05, and `devScreenChapters.guard.test.jsx` holds every
  control in place. Multiple dev panel sections — visual verification

- ~~**V-7**~~ — ✅ **CLOSED 2026-10-13, covered:** `goldenRealArm`, `repeatRace`, `raceStep`, the avoidance
  tests and the fingerprint record. Physics + collision behavior — smoke test

- ~~**V-8**~~ — ✅ **CLOSED 2026-10-13, obsolete as written:** it names no specific edge case;
  `storage.test.js` covers quota and corrupt JSON. localStorage persistence edge cases — stress test

- ~~**V-9**~~ — ✅ **CLOSED 2026-10-17 by the owner sitting** (PART TWO, *Owner sitting: V-5 and V-9*):
  pause works in fullscreen, and Cancel Race leaves the app's own fullscreen. Fullscreen toggle — functionally unverified

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (V-6 through V-9, all four):** each is a manual verification that nobody has performed, and none can be established mechanically. Waiting on a verification sprint (Phase V). *(V-9 is narrower than it reads: `requestFullscreen`/`exitFullscreen` ARE wired — in `toggleFullscreen`, `RaceScreen/index.jsx:1561`, at `:1563` and `:1565`, re-cited 2026-10-17 after FULLSCREEN-USEFUL-1 (`:1484`, `:1486`, `:1488` before it); the verdict named `:1763` and `:1765`, which moved — so what is unverified is the behaviour, not the existence.)* ★ **All four are closed:** V-6 on 2026-10-13, V-9 by the owner sitting of 2026-10-17.

### Phase T (Tooltip Retrofit)

All existing dev screen fields that are unclear without a label. Uses `InfoTooltip` component
from D3.5.5.

**Measured 2026-08-23 (BACKLOG-SORT-42) — three of the four have been retrofitted in substance and
one has not been touched.** The count below is `InfoTooltip` occurrences in each section. **A count is
not a completion test**: this phase's closing condition is *"all fields that are unclear without a
label"*, and which fields are still unclear is HIS judgment, not a grep's. So the three are left OPEN
rather than struck, with the evidence attached.

- **T-1** — RaceDefaults fields. **8 `InfoTooltip` uses present** — retrofitted in substance.
  **verify:** `git grep -c "InfoTooltip" -- client/src/screens/DevScreen/sections/RaceDefaults.jsx`

- **T-2** — TrackManager fields. **10 `InfoTooltip` uses present** — retrofitted in substance.
  **verify:** `git grep -c "InfoTooltip" -- client/src/screens/DevScreen/sections/TrackManager.jsx`

- **T-3** — BrandingProfiles fields. **8 `InfoTooltip` uses present** — retrofitted in substance.
  **verify:** `git grep -c "InfoTooltip" -- client/src/screens/DevScreen/sections/BrandingProfiles.jsx`

- **T-4** — SystemSettings fields. **ZERO `InfoTooltip` uses — genuinely untouched**, and the only
  one of the four that is.
  **verify:** `git grep -c "InfoTooltip" -- client/src/screens/DevScreen/sections/SystemSettings.jsx`

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (T-1 through T-4, all four):** re-counted today — RaceDefaults **9**, TrackManager **10**, BrandingProfiles **8**, SystemSettings **0**. Three are retrofitted in substance and T-4 is untouched, but the phase's closing condition is *which fields are still unclear*, which is his judgment and not a count. Waiting on his read.

---

## Order of Next Steps

**verify (section-wide):** a sequencing note, not a claim — it closes when the order is no longer useful.


1. ✅ **B-Wave** (B-1, B-3, B-10..B-15) — PR #25, master `697e081`
2. ✅ **B-16 + B-17** — PR #26, master `7cdde15`
3. ✅ **fix/camera-polish + Q-14** — PR #28, master `750d826`
4. ✅ **D11** racer behavior — PR #30, master `d46cab2`
5. ✅ **D7a** proportional sprites + zoom + labels — PR #33, master `a49baa0`
6. ✅ **D7a-Plus** per-type sprite minimum size + live preview — PR #35, master `27cba65`
7. ✅ **D7b** lane-free + physicalY avoidance — PR #37
8. ✅ **D7c** row start + speed bonus + track capacity — PR #39
9. 👁 **D7d** — 100-racer performance — **an OBSERVATION since 2026-08-23 (PART TWO D18), not a
   work item.** **DUPLICATE — the live entry is in the Race-Action Arc section above**, which carries
   the three sub-items (spatial grid, pack-overview camera, LOD), all three not ordered. This line is
   a status echo; do not edit it independently.
10. ✅ **Visual Racer Effects** (VRE-1 → VRE-2 → VRE-3 → VRE-4) — Master `c857a7e`
11. ✅ **Quick wins post-VRE** (server vitest v4, backend validation, window.alert, JSON.parse, doc drift)
12. ✅ **Error boundary** (deep audit HIGH finding addressed — top-level React error boundary, PR #51)
13. ✅ **Race track lights** — boundary lines + lane fill removed, replaced by glowing track lights. `trackLights` field in data model, track editor UI, server migration, `trackLights.js` module with animation styles (steady / sequence / sync_pulse / random_flash). Cache bug (L37) + CSS fix in same PR.

- **L37 drift risk (not fixed in PR #52):** `buildTrackFromEditorState` in `trackEditorSave.js` contains an explicit output field list — intentional there (form only knows its own fields), but new editor features require an explicit update of this function. Not an acute bug, but a reminder for future features.

14. ✅ **TLH-1 — backend fixes + migration** — geometryId client-authoritative, delete preserves geometry, auto-backup, default track seed migration. PR #55.
    14b. ✅ **TLH-2 — UI flow + cleanup** — edit modal geometry status display, track editor two-mode (load/new), two-path load, geometryId first draw. PR #56/#57, squash-merged.
    14c. ✅ **Track delete safeguards + background race condition fix** — remove background button, DELETE background endpoint, isDefault 403 guard, migrateDefaultTracks idempotent, useEffect cancelled flag (L43). PR #58, squash-merged `fc5690f`.
    14a. ✅ **Draw default tracks** — all 5 geometries drawn and saved (2026-05-02): Dirt Oval, River Run, Space Sprint, Garden Path, City Circuit.
    14d. ✅ **PR-A2.5 — Visual Race Naturalness** — arc-length-uniform spline resampling (`catmullRomSpline` default) + jitter amplitude ±5% relative (`race_baseSpeed * 0.05`). T-uniform max/min ratio was 1.36–7.72×; after fix ≤1.01×. +28 tests (1314 total). UX vision "constant pixel velocity" from 2026-05-03 browser test addressed. UX-1…UX-4 (Setup-Screen layout/settings) remain open in UX_FOLLOWUPS.md — planned for B-Wave after Camera-Director phase.
15. 🔜 **Camera phase + RaceScreen refactor** — revise CameraDirector, split RaceScreen (Q-7). Concept documentation sprint first. Q-25 (track canvas size) as parallel consideration in concept sprint.
    15b. ✅ **Phase 3A — Race plan + area bonus** (feat/phase-3a, 2026-05-19) — `racePlanner.js` (B1–B5 area assignment, P-controller trajectoryMult [0.85,1.10], seeded PRNG), `areaBonusMult` in physics loop (fade after OUTCOME), symmetric start rows (bottom-up), dynamic finish line open tracks (ssf-based), 5 HUD overlays (RP DIAG), `racePlanBonusStrengthMultiplier` DevPanel + Sim. Defaults: avoidanceDistance=0.15, bonusMult=2.0. Sim smoke 120s: χ²=0.3–0.6 ✅. User-validated.
    16 (shifted). **TLH-3 — code fallback + status banner + export** — deferred until after Camera Phase.
    15c. ✅ **STUCK mode** (master `50c9740`, 2352 tests) — bilateral avoidance suppression. When `totalPressure > 0.008`, `imbalance < 25%`, `|physicalYVelocity| < 0.0015`: set `delta = 0` so racer holds position silently until pack geometry resolves. `stuckModeSuppress: true` (default). Sim: −18% zigzag / −10% overlap / −25% lateralSpeedScore (Space Sprint); −29% lateralSpeedScore (Dirt Oval). Lesson L108.

15d. ✅ **Adaptive zoom + rubber-band catch-up** (master `b5947b2`, 2382 tests) — Per-frame visibility ratchet, `minRacersVisible=8` as of 2026-05-31; slow zoom-out floor (`leaderMinZoom=0.4`), phase-locked. Rubber band: flat boost (`flatBoost=0.10`) for all non-leaders when gap > `gapThreshold=0.003`; deactivates at OUTCOME phase. Lessons L109 (phase-locked zoom floor), L110 (flat boost vs. proportional formula).

15e. ✅ **Race Plan timing sweep** (master `9f6c0d9`, 2399 tests) — Two-phase sim sweep (Phase 1: 41 combos step 0.10, 10 races/track; Phase 2: top 3 × 100 races/track; seed=42; Dirt Oval/Luger Hill/Space Sprint). Winner: BTE=0.75, CS=0.55, CE=0.95. Zone success 52.4% → 64.5% (+12pp), stableOvt 9.95 → 13.20 (+33%). Decoupling corridorStart (0.55) from bonusTransitionEnd (0.75) gives the P-controller 12 extra seconds of OUTCOME phase. 4 timing sliders exposed in Dev Screen with amber warning banner. Reusable sweep script `scripts/sim-sweep.mjs`. Lesson L111.

15f. ✅ **New racer types + camera fixes + track cleanup** (master `d33c28d`, 2543 tests) — 7 new racer types: Beetle, Boarder, Koi, Turtle, Manta, Dolphin, Snowmobile (registry 13→20). New default tracks: Mountainstreet (6th), Ice Track (7th), River Run updated. Track ID cleanup + localStorage migrations v2/v3. OVERVIEW sprite-size normalization (L116). Adaptive ratchet stops at `min(minRacersVisible, activeCount)` (L117). Motorbike artifact fix (L115). Lessons L112–L117.

15g. ✅ **Closed track speed normalization + sea tracks + UI fixes** (master `066a0ed`, 2559 tests) — `closedSsf = pathLengthPx / 3200` applied to `race_baseSpeed`; Searound now races at comparable speed to standard closed tracks (L118). Seatrack (open, dolphin) and Searound (closed, manta) promoted as 8th and 9th default tracks; v5 migration; hash-ID duplicates deleted. `MinSpriteSizePreview` fixed for all mask-mode racer types. `black-sea` custom surface class removed. Sim: 7 new racer types + 4 new tracks wired.

15h. ✅ **Server ReadStream error listener** (master `d615ab7`, 2559 tests) — `createReadStream` without `.on('error', ...)` converts stream errors into uncaught process exceptions that kill the Node.js server. Added error listener with `!res.headersSent` guard; covers ENOENT, EISDIR, and Windows/Docker bind-mount race conditions. Lesson L119.

15i. ✅ **Sprite crop — tight-crop 12 spritesheets, restore displaySizes** (master `11093ff`, 2560 tests) — Audited all 20 racer types for bounding-box fill ratio. 8 types were adequate; 12 had excessive transparent padding and were cropped (horse, rocket, giraffe, snake, motorbike, luge, koi, snowmobile + associated masks). All displaySizes restored to values appropriate for cropped frame sizes. Lesson L120.

15j. ✅ **MAX_INVERSE_ZOOM 5.0 → 10.0** (master `ee9b664`, 2560 tests) — Raised ceiling for inverse (spriteScale-based) cam.zoom in `CameraDirector`. Closed tracks with worldW > ~3500px (e.g. worldW=6144 → rawZoom≈8.69) were previously capped to 5.0, rendering sprites at 57.5%. Headroom now extends to worldW≈12800. Note: Mountainstreet is `"closed": false` (open track) — fix only applies to future large closed tracks. Lesson L121.

✅ **bodyFillX/bodyFillY per racer type** — merged to master (2026-06-04, 2564 tests). Adds `bodyFillX` and `bodyFillY` to all 20 racer type configs for use in sim collision detection. Tests added in `racer-types.integration.test.js` and `sim-fairness.test.js`.

16. **Surface Zones** — follow-up phase after VRE. Track editor zone tool, `getZonesAtPosition()`.
17. **B-UX phase** — dev screen cleanup (B-UX2/B-UX3), help modal. Before D8.
18. **Backup/export** (B-5) — ~~UI exists, wiring missing~~ — **"wiring missing" IS FALSE, corrected
    2026-08-23 (BACKLOG-SORT-42):** `SystemSettings.jsx` calls `exportAllStorage` / `importAllStorage`
    / `exportDiagnosticSnapshot` and re-seeds defaults on reset. **A status echo; the live entry is
    B-5 under Phase B — edit only that one.** What is open there is end-to-end verification.
19. **D3.6** file reorganization (`racer-types/` → `racer-configs/`, 39 files)
20. **D8** — full racer config editor (after B-UX phase)
21. **Phase V** (verification sprint)
22. **Phase T** (tooltip retrofit — uses InfoTooltip from D3.5.5)
23. **Phase 5** VPS deployment — ⚠️ auth (JWT) first

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (the section):** a sequencing note, and its open tail (16–23) is echoes of live entries that live elsewhere in this file. Waiting on the order stopping being useful. *(Item 18's correction and item 9's duplicate warning both still hold; item 23 says "auth (JWT) first" and the auth that shipped is session-based — see the Phase 5 verdict now in PART TWO.)*

---

## Physics — Open Issues

**verify (section-wide):** each needs a sim run to decide, and the item names it; no grep can substitute.


### P-1 — Longitudinal overlap during passing on open tracks _(backlogged 2026-06-05)_ — ⚠️ **ROOT-CAUSE PARTIALLY MOOT — RE-VERIFY (2026-07-14 audit)**

> **2026-07-14 audit note:** The stated root cause below leans on "rubber-band boost (+10%) exceeds
> the speed-brake reduction," but the rubber-band FORCE is now REMOVED (`raceRubberBand.js` deleted; no
> `flatBoost`/`gapThreshold` in source — only the pre-existing `draftingBoost` remains). Kept OPEN, not
> closed: the overlap phenomenon may still occur via drafting/threshold coupling, but the specific causal
> chain is no longer accurate. Needs a fresh top-down measurement to confirm whether the symptom
> persists without the rubber band. Flag for owner.

**Symptom:** In open-track races with ≥20 racers, planes and other racers visibly cross/stack during overtaking events. Visible in top-down view — not an illusion.

**Root cause:** `speedBrakeYThreshold` (= 0.18) and `avoidanceDistance` (= 0.18) are coupled to the same value. When two racers are more than 80.8 px apart laterally (`|dY| > 0.18`), neither the speed brake nor the avoidance force fires. Rubber-band boost (+10%) exceeds the speed-brake reduction (−5.5%), so trailers continue closing the gap and `dT → 0`. Free-lane separation pushes passing racers to adjacent lateral slots; at `dT = 0`, rendered longitudinal bodies (31.7 px at N=80 for plane) fully overlap. On screen at the camera zoom used mid-race (~2.8× OVERVIEW), this is ≈89 px of visible body overlap per passing pair. With 80 racers and brakeRate ≈93%, multiple such passes happen simultaneously.

**Pre-existing:** Exists on both master and current branch. Branch bodies are SMALLER than master (31.7 vs 35.1 px at N=80), so the branch is slightly better. The body-sizing rebuild (feat/closed-track-overview-normalization) did NOT introduce or worsen this.

**Fix direction:** Decouple `speedBrakeYThreshold` from `avoidanceDistance`. Add a longitudinal-separation mechanism that works at all `|dY|` values (not gated by the lateral threshold). This is a **PHYSICS** change.

**Impact on sims:** Targeted sweep only — specifically low/medium N on wide open tracks (e.g. Space Sprint × plane × N=9, 20, 40). The full 8-parameter sweep does NOT need to be re-run; the fairness metric (win rate distribution) is not affected by rendering or passing overlap.

**Reference:** `reports/closed-track-overview/15-topdown-overlap.md`

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** the audit note's premise is confirmed — `raceRubberBand.js` is deleted and no `flatBoost` survives in `client/src` — and the coupling it names is unchanged: `defaults.js` still carries `avoidanceDistance` and `speedBrakeYThreshold` at the same value. Waiting on the fresh top-down measurement the note asks for.

### P-3 — Speed-brake lateral: body-based same-lane filter on narrow tracks _(backlogged 2026-06-08)_

**Resolved in report 45:** Speed-brake lateral now uses `contactWidth × 1.0` (body-based same-lane filter). The ×1.5 attempt (report 43 revert) failed because the multiplier expanded the zone into adjacent rows for wide-body racers on narrow tracks (luge/250px: 22.5px→37.5px, caught all adjacent pairs).

**Remaining edge case:** For very narrow tracks or unusually wide bodies, `contactWidth × 1.0` can be slightly wider than the old normalized threshold (luge: 25px vs 22.5px old — 11% wider). Currently safe (luge p=0.585). A future fix would introduce density-awareness: cap the lateral threshold so it stays below the typical row spacing on the current track.

**Fix direction:** `min(contactWidth, effectiveWidth / racersPerRow × 0.9)` as the lateral threshold — this ensures the filter never catches ALL adjacent pairs regardless of body/track density ratio.

**Priority:** Low. Current ×1.0 solution is safe across all 10 tracks + 20 racer types.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** an edge case recorded with a fix direction and a stated low priority. Waiting on a narrow track or wide body making it bite.

---

### P-4 — getWidthAtT: non-uniform track width _(backlogged 2026-06-07)_

`getTrackWidthAtTpx` returns a single track-width value per racer (the stored `track.width` constant). For tracks with variable lane width (e.g. banked curves, chicanes), avoidance thresholds should scale with the local width at `racer.t`. Extension hook is documented in `raceBehavior.js`. Implement by querying `EditorShape._centerWidth(t)` or equivalent per frame.

**Priority:** Low. No existing track has variable width. Build only when the Track Editor gains variable-width curves.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** unchanged at source — `getTrackWidthAtTpx` (`client/src/modules/raceBehavior.js:258`) still returns the constant, with the extension hook documented in the line below it. Waiting on the Track Editor gaining variable-width curves, by its own condition.

---

### ✅ P-5 — Luger Hill hex track-ID rename _(completed commit 2410d78, 2026-06-08)_

Luger Hill's track ID was the hex UUID `90d3020197da`. Renamed to `luger-hill` in commit `2410d78` (`refactor(data): rename Luger Hill track id to slug (luger-hill)`): `90d3020197da.json` → `luger-hill.json`, `90d3020197da.png` → `luger-hill.png`, all script references updated. Live server confirms `"id": "luger-hill"` in the JSON.

---

### P-6 — Spatial grid for O(N) avoidance (D7d) _(backlogged)_

Current avoidance loop is O(N²) over all active pairs. At N=100 this is 4950 pair checks per frame. A spatial grid (cell size ≈ avoidance gate threshold) would reduce to O(N) average by only checking pairs in adjacent grid cells.

**Already planned as D7d** in the roadmap. Prerequisite for 100-racer races.

**Priority:** Medium. Required for D7d; no urgency at current N=40–60.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE as a physics note, but nothing is ordered:** it is the mechanism behind D7d, which was downgraded to an OBSERVATION on 2026-08-23 (PART TWO D18) and is explicitly not ordered. Waiting on a measured stutter, if one ever appears.

---

### P-2 — liteOverlapRate metric blind to longitudinal passing overlap _(backlogged 2026-06-05, partially resolved 2026-06-05)_

The sim's `liteOverlapRate` measures center-to-center proximity (threshold ~3.5 px lateral, ~3.9 px longitudinal). The physics never allows centers that close. Real visual overlap at `dT = 0` (31.7 px body) is invisible to the metric — it reported 0% while ~89 px on-screen overlap was occurring.

**Fix direction — status:**

1. ✅ **Longitudinal + lateral body-extent overlap metric** — `honestOverlapRate` added to sim: uses `effectiveDisplaySize × bodyFillX/Y` as thresholds, checks all active pairs every frame after 4 s warmup. Covers open AND closed tracks.
2. ✅ **Closed-track overlap coverage** — honest overlap now emits for both topologies (wrapping uses `tPos mod 1`, matching the browser's own normalization — see Lesson 127).
3. ⏳ **Dead-zone guard metric** `physSlot / trackWidth > avoidanceDistance` — not yet added to sim.

**Two distinct phenomena — do not conflate:**

- **(a) Same-lap pack crowding on short closed tracks** (5–8% honest overlap): many bodies on a short perimeter (path ≤ 3300 px). Measured directly: max spread is 0.2–0.55 laps, 100% same-lap events, 0% cross-lap. NOT caused by lapping — lapping does not occur in 60s homogeneous fields. Not a physics bug.

- **(b) Longitudinal rendered-body overlap during open-track overtaking** (P-1 bug): rubber-band overcomes speed brake, dT → 0 at crossing, ~31.7 px body overlap per pair on screen. Pre-existing physics issue, still open.

**Reference:** `reports/closed-track-overview/14-full-diagnosis.md` §Q8, `reports/closed-track-overview/15-topdown-overlap.md`, `reports/phase1-metrics/03-n50-lapping-confirmation.md`

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (item 3 only):** items 1 and 2 are done and marked so; the dead-zone guard metric is still absent — `git grep -n "physSlot" -- scripts/sim-fairness.mjs` returns nothing. Waiting on that metric being added.

---

## Known Limitations — Deliberately Accepted

**verify (section-wide):** no `verify:` line by construction — an accepted limitation is not a defect waiting for a check; it closes only when somebody decides it is no longer acceptable.

- **SEC-2 — Race state manipulation via React DevTools** _(audit-2026-04-29, Severity: High — accepted)_
  `g.current.racers` in RaceScreen lives as a mutable `useRef`. Technically proficient guests can use
  React DevTools / `__reactFiber$` to access racer objects and set fields like `t`, `baseSpeed`,
  `finished` directly. `Object.freeze()` only protects direct properties and is bypassable through DevTools.
  **Not fully fixable client-side.** Full protection requires server architecture with race replay or
  cryptographic signing (Phase 5).
  The other three security findings (SEC-1 r.t-clamp, SEC-3 sessionStorage validation,
  SEC-4 file size guard) were addressed in PR cleanup/security-and-crash-protection
  (audit report: docs/internal/audit-2026-04-29.md).

- **TEST-RaceScreen** — RaceScreen integration test for `isOpenTrack` propagation _(Priority: low)_
  Requires canvas + `requestAnimationFrame` mocking in jsdom. Currently no test infrastructure for the
  animation loop. Was tracked as TODO in `RaceScreen/index.jsx` and moved to backlog in cleanup PR 2/3
  (audit-2026-04-29.md).

- **DIAG-OpenTrackPan** — Open track pan verification after Phase 4 merge _(Priority: low)_
  Diagnosis session 2026-05-06: Space Sprint browser test showed BATTLE pan possibly outside
  the racer cluster. Unclear whether real bug in `openTrackCamera.js` / `openTrackPanTarget()` or
  browser state artifact (browser zoom was known as error source in the same session).
  CameraDirector's `cam.offsetX/Y` are irrelevant for open tracks — `st.camX/Y` via
  `openTrackPanTarget()` control the pan. Clarify with separate browser test after Phase 4 merge.

- **Snowmobile sprite improvement** — The current snowmobile spritesheet (`snowboard-ride.png`, downscaled to 192×192) is a generic snowboard-riding animation not specifically designed for a snowmobile racer. A dedicated snowmobile sprite with clearer vehicle silhouette and more distinct rider/chassis separation would improve tinting results and visual identity. _(Priority: low — cosmetic)_

- **Mountainstreet OVERVIEW inversion fix** — The Mountainstreet track is a steep downhill open course. The OVERVIEW camera shows the track with the finish line at the bottom of the canvas and the start at the top, which is counter-intuitive for a downhill track (should feel like racers are descending toward the viewer). Consider adding an `overviewFlip` or `baseRotationOffset` field to the track config that rotates the OVERVIEW camera 180°. _(Priority: low — cosmetic)_

- **Pan target identification** — Camera does not reliably show the race leader _(Priority: medium)_
  LEADER_ZOOM and BATTLE_ZOOM zoom onto the centroid of the top-N lead group (`focusRacers.slice(0, N)`).
  That is the t-value centroid — not necessarily the standings leader (position 1 by lap logic).
  In tight packs with multiple lap changes, the "geometric centroid" can diverge from "who is actually leading".
  Consequence: camera may not show the player viewers perceive as the leader.
  Mitigation: replace `focusRacers` with standings-sorted list; calculate centroid only within
  the top-N of the actual race order. Standalone PR after the camera phase.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (all six, as accepted limitations):** none is a defect waiting on a check and each closes only when somebody decides it is no longer acceptable, which is the section's own rule. **One is arguably work rather than a limitation** — *Pan target identification* carries priority medium and a named mitigation — and it is left here rather than promoted, because promoting it would be a decision this pass has no authority to take.

---

## Parking Lot — Future / Unclear Scope

**verify (section-wide):** no `verify:` line: the scope is undecided, so there is nothing definite enough to test.

- Strecken-Wähler (track-picker diagnose tool) Phase 2 — optional extension of the completed Phase 1 (closed-track selection with per-track caps from finish math); scope undefined, non-mandatory

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE (all five):** the scope of each is undecided, which is the section's own name. Waiting on somebody deciding the scope. *(Phase 5, i18n, multi-tenant and mobile tuning are duplicated as planned work in Phases 5–7 above; that overlap is recorded, not resolved here.)* *(i18n: decided 2026-10-18 — the owner decided that the whole game stays English-only, so there is nothing to plan; see the closed i18n entry in PART TWO.)*

---

## 2026-07-10 — added (INFRA: sim-trust)

**verify (section-wide):** these are sim-trust follow-ups whose check is a parity or fingerprint run named in the item, not a text search.

- **FORCE-PARITY latent seams** (`archive/FORCE-PARITY.md`, O1–O6). **O1 is the sharpest:** the sim's
  `computeFinishT` hardcodes its own `runoutZone` while the browser reads `behaviorConfig.runoutZone` —
  identical at default, diverges if the owner ever changes it (open tracks only). O2 (`--rerollVariant=2`
  sim-only), O3 (lap-normalisation duplicated), O4 (browser-only run-out decay, no outcome impact),
  O5 (auxiliary sweep scripts omit the phase-split), O6 (shared-module parity conditional on geometry).

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE for O2–O6, and its HEADLINE is already closed:** **O1 is RESOLVED** — `computeFinishT` no longer exists in the sim and `scripts/sim-fairness.mjs:1101` passes `runoutZone: behaviorConfig.runoutZone`, closed by the speed/duration ship (`9e41c2bd`, 2026-07-24) and recorded as closed in `docs/archive/FORCE-PARITY.md`'s own row 7. The entry calls O1 the sharpest and it is the one that is gone; O2–O6 are unchanged latent seams.

- ~~**Pre-existing start-row WIN bias on luger-hill and dirt-oval**~~ — ✅ **CLOSED 2026-08-24 by his
  decision D25** (PART TWO). It was recorded from `startRowUnfair = true` under v4-OFF. **Two things
  are now known that were not when it was written:** the watchdog that produced that flag **trips on
  the shipped world on 8 of 10 tracks** at the definitive N, so the flag carried no information about
  any arm; and the effect it was reaching for **has since been measured as a magnitude** rather than a
  detection — see D25 and the two reports it points at. **The general rule it leaves behind: a
  detection test that trips on the baseline has stopped being evidence about anything else.**

### Re-apply --jobs parallelism cleanly (perf)

worker_threads parallelism for the sweep race loop (~5x speedup at jobs=8). Originally on
`diag/look-before-brake` commit `0c20f9b`, but a clean cherry-pick isn't possible — master's per-race
body diverged (3 extra observers: COMEBACK_ANALYSIS, HERO_MAP, GAP_METRICS), making it a ~1-2h manual
core-loop refactor with fingerprint + observer-parity gates. Deferred as nice-to-have (2026-07-19).
When re-applied: extract `runRaceForCombo`, split run/fold for all observers, add worker + pool, gate on
`--jobs=1` fingerprint parity AND serial-vs-parallel observer parity (hero-map /
gap-metrics / comeback). The `--jobs` parallelism work (`0c20f9b`) lives on branch
`diag/look-before-brake`, whose tip is **`c32cc61`**. **Plan (cleanup step 5, 2026-07-20):** the branch's
whole LBB-diag history is preserved at `c32cc61` via an archive tag `archive/diag-look-before-brake`, then
the branch itself is deleted — so re-apply the parallelism by cherry-picking from that tag, not from a live
branch.
**NOTE (2026-07-20):** since B2-Heroes shipped default `b2AttackHeroes=3`, `fingerprint-default.mjs`
(default config) now yields `72c3360fb75225ef`. The pre-feature `4ec8e64dd2641ad3` now requires
`b2AttackHeroes` at zero. Pin the parity gate to the current default hash (or run with count=0 for `4ec8e64`).

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** deferred, and the return point it depends on exists — the tag `archive/diag-look-before-brake` is present. Waiting on somebody choosing to pay the 1–2 h core-loop refactor.

## 2026-07-31 — added (DOC-SYNC-2: long-term items, owner's hand)

**verify (section-wide):** **his own list, in his words.** No command decides any of them; they close when he says so.


These lived only in the planner's chat-side handoff and had no home in the repo. All are **UNSCHEDULED —
owner's hand**: parked here with enough context to be actionable months from now, none scheduled.

- ⏳ **Bundle code-split.** The production client bundle exceeds the 500 kB warning threshold (the vite build
  prints "Some chunks are larger than 500 kB after minification"; `dist/assets/index-*.js` ≈ 763 kB / 222 kB
  gzip). Split via dynamic `import()` / route-level code-splitting (or `build.rolldownOptions.output.codeSplitting`)
  so the first paint doesn't pull the whole app. Pure build/perf work, no behaviour change.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE, and the number has grown:** the built bundle is **874 KB** today (`client/dist/assets/index-*.js`), against the ≈763 KB the entry records and the 500 kB warning threshold. Waiting on the code-split.

  ★ **DECIDED 2026-10-12: left as is** — AUDIT-1 A9-01 (1,007 KB, 295 KB gzipped) was decided that
  day, and the decision covers this entry; see PART TWO.

- ⏳ **CAMERA-GLIDE-PATH-1 — view-change detour.** A camera view change travels fast but takes a visible
  DETOUR rather than the direct line. Standing hypothesis: the pan is interpolated in **track space (T-lerp)**
  and so follows the curvature of the track, instead of on a straight **screen-space** line between the two
  view positions. Investigate by tracing the pan interpolation space; candidate fix is to lerp the screen-space
  target, not the track parameter. Owner-visible feel item.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** an investigation nobody has run; the hypothesis is untested. Waiting on somebody tracing the pan interpolation space. *(Adjacent but not the same subject: ANCHOR-MISS-1 (`b8147c7f`, 2026-09-02) decomposed the 74 px anchor miss into four terms and found the pan lerp to be the honest cost — it does not answer this item's T-lerp question.)*

- ~~⏳ **Start-row gradient project — SHELVED WITH DOCUMENTATION, opens only on the owner's explicit
  word.**~~ — ✅ **CLOSED 2026-08-24 by his decision D25** (PART TWO): the start-row advantage is
  acceptable and nothing changes. **The reasoning below is kept because it states what was known when
  it was shelved**, and because D25 rests on newer evidence rather than replacing this. The
  original entry read: The
  definitive N=300 native pooled Holm found a small PRE-EXISTING start-row gradient on searound / luger-hill /
  seatrack (space-sprint clean); owner verdict 2026-07-31 = document and shelf. Canonical home: the
  [FAIRNESS.md start-row-gradient residual subsection](FAIRNESS.md) (evidence
  [HOLM-300-COMBINED.md](../reports/evolution/HOLM-300-COMBINED.md)). Candidate direction on record if it ever
  opens: **chaos traffic for the rear rows** (give the back rows more chaos-window mixing), which would aim to
  raise the bar to "silent even at N=300". Do NOT start without the owner's explicit word.

---

## AUDIT-1 — what the audit of 2026-10-09 leaves open

★ **Source: [reports/release/AUDIT-1.md](../reports/release/AUDIT-1.md)**, which carries the evidence
for every row below. Its security fixes were merged as `980b13d4`; its safe cleanups land in
`chore/audit-1-cleanup`. What remains here is what needs the owner's word, plus two pieces of test
hygiene. **Ids are the report's; each row's evidence is in the report and its appendices.**

### Security and access — his word

*(The SECURITY.md contact e-mail left this list on 2026-11-13: the owner named the address that day
(D2), so it no longer waits for a domain — PART TWO.)*

### Records and decisions

*(AUDIT-1 A7-03, the major upgrades, left this list on 2026-10-19: ESLint 10, vitest 5, Express 5
and React 19 merged; better-sqlite3 stays on 12 by the owner's decision of that day — PART TWO.)*

---

# PART TWO — CLOSED

**Nothing here is deleted** — that is the owner's decision of 2026-08-23 (D4 below). Every item
names what closed it and when, and any reasoning that states a general rule is kept, because the
rule outlives the item.

**Why keep it at all:** a struck claim with its cause is the only thing that stops the same
proposal arriving again in six months looking new.

- [x] **chore/audit-minimatch-1207 · two moderate Dependabot alerts on minimatch — CLOSED
      2026-12-07, merged to `master` 2026-12-08 as `2cd4df13`** (branch `chore/audit-minimatch-1207`,
      PR #161; the owner checked the diff and approved the merge on 2026-12-08). On master `e40b3a35` two alerts stood open against
      `client/package-lock.json`, both minimatch 10.2.6, development scope, transitive:
      **GHSA-g3hv-75wg-m249** (CVE-2026-118764, denial of service via globparts amplification,
      fixed in 11.0.1) and **GHSA-c859-jr93-m5j4** (CVE-2026-140006, `minimatch.escape()` output
      matching more or less than the literal input, fixed in 11.0.8). The copy came from the client's
      own `overrides` entry `"minimatch": "^10.2.5"` (set by `028f1eb6` for `eslint-plugin-react`,
      which asks for `^3.1.2`; `eslint` and `@eslint/config-array` already ask for `^11.0.5`). **No
      parent update clears it:** `eslint-plugin-react` 7.37.5 is the latest and still asks for
      `^3.1.2`. **Fixed by raising the existing override to the first fixed version,
      `^11.0.8`** (locked at 11.0.11; one new dev dependency, `@isaacs/nonrecursive-glob-match`
      1.1.0). Nothing else moved. `npm audit` in `client/`: 0 vulnerabilities; `npm ci` from the new
      lockfile succeeds; client lint and tests pass; `engine-reach --check`: both paths outside the
      hull, so no fingerprint or golden race can move. eslint-plugin-react's five rules that call
      `minimatch()` as a function already met an object export under 10.x; they run only when a rule
      is given glob options, and the project's lint passes.

- [x] ★ **WEBSITE-CONTRACT-2: the website contract's missing pieces, built by the race itself
      — CLOSED 2026-12-07, merged to `master` as `b23898c7`** (opened 2026-12-07; branch
      `feat/website-contract-2`). **What closed it:** the owner looked at it on 2026-12-07 through
      the website stand-in on his machine (website mode, `http://localhost:4790/`), with D7 and D9
      built, and approved the merge the same day.
      The owner's decision of 2026-12-07 (KIT-FIT-1, PART TWO): the race does NOT move onto the
      seasonal-kit; it builds the missing pieces of the website's `docs/GAME-INTEGRATION.md` itself —
      the way back (§8), the chat frame's sandbox (§5), test rounds (§4, the kit's HANDBOOK K139
      semantics in the race's own code, no dependency on the kit) and its health address (§6). The
      §12 checklist is gone through item by item on the morning sheet,
      [reports/night/MORNING-WEBSITE-CONTRACT-2.md](../reports/night/MORNING-WEBSITE-CONTRACT-2.md).
      ★ **The owner's decision of 2026-12-07 on deleting test runs:** in production only test runs
      may be deleted — a test registration together with every race the server marked as started
      from it. A real registration or a real race is never deleted by these actions. This is the
      one exception to "races are kept forever" (decided 2026-10-08); every statement of the
      delete carries `WHERE test` or joins the test side table.
      **Built on the branch (2026-12-07):** all four pieces, commits on the sheet.
      ★ **The owner's decisions of 2026-12-07 on the sheet's two open questions:**
      **D7** — in website mode, every screen whose top-left corner is not free gets a thin strip at
      the very top holding the "← Seasonal Entertainment" link (same link, same target `/games`,
      same tab, a 44 px target, the race's own styling). Exceptions: the race screen and the start
      ceremony get no link and no strip (an audience sees them). The sign-in and result screens
      keep the link in their corner. Standalone: no strip, nothing changes.
      **D8** (superseded the same evening by D9, below) — a director may delete a real (non-test)
      registration only while no race has been started from it. Once a race was started from it (the raced marker, or a race linked to it),
      the delete is refused server-side and the button is not offered. Test rounds keep their own
      delete as built.
      **D7 built (2026-12-07):** the strip on setup (all tabs), the registration panel, the join
      page, the Dev Screen, both editors and every other website-mode screen but sign-in, results
      and `/race`; in the page's flow, 49 px high, measured at four windows down to 360 px.
      **D9 (the owner's decision of 2026-12-07, evening; replaces D8):** in website mode a
      registration may be deleted ONLY if it was created as a test round; a real registration is
      never deletable, whether or not a race was started from it. Standalone: unchanged.
      **D8 built (2026-12-07; superseded by D9):** website mode — the director's delete of a REAL registration a race
      was started from answers 409 `RACED` (in the store's DELETE statement) and the panel does not
      offer the button ("Kept: a race was started from it."); a test round keeps both deletes;
      standalone unchanged.
      **D9 built (2026-12-07):** website mode — `DELETE /api/registrations/:id` on a real
      registration answers 409 `REAL_KEPT` ("Only a test round can be deleted here; a real
      registration is kept."), the rule in the store's DELETE statement (`remove(…, { testOnly })`:
      `AND test_round = 1`); `RACED` is gone. The panel offers "Delete registration" only on a test
      round and shows "Kept: only test rounds can be deleted." on a real one. Every other delete
      path already touches test rounds only (`removeTestRounds`); removing a player is not a
      registration delete. Standalone unchanged.
      **The late upload (2026-12-07):** a NEW race whose `testRoundId` names no registration of the
      team (its test round deleted before a failed upload's retry) is refused 400 `TEST_ROUND_GONE`
      and leaves the client's pending queue — never stored unmarked as a real race.
      Left outside the race after the merge: the health line in the website's own repository
      (the sheet's "Needs the owner").

      **verify (met 2026-12-07 by his look and approval):** the owner's look through the stand-in (the back link in its corner and in its
      strip, none on the race screen and ceremony, a test
      registration as host, as tester, absent for a plain member and a guest, the TEST badge in a
      race started from it, the testers-only notice, "/" unchanged), then the merge with his
      approval.

- [x] **KIT-FIT-1: the owner's decision on moving the race to the kit — CLOSED 2026-12-07.**
      Opened the same day after
      [reports/release/KIT-FIT-1.md](../reports/release/KIT-FIT-1.md) measured the real race inside
      the seasonal-kit's dock (the chat strip took 38–48% of the picture on the common desktops) and
      gave three options: the full kit 24–35 h, a partial kit 15–20 h, or the race as it is plus the
      missing website pieces 9–12 h. **What closed it:** the owner's decision of 2026-12-07 — the race
      does NOT move onto seasonal-kit; it builds the website contract's missing pieces itself: the
      way back (§8), the chat frame's sandbox (§5), test rounds (§4) and its health address (§6).
      That work is the row WEBSITE-CONTRACT-2, in PART TWO since its merge on 2026-12-07. The spike branch `spike/kit-fit` (never
      merged) and its screenshots were deleted the same day, as decided.

- [x] **SECURITY.md contact e-mail — CLOSED 2026-11-13** (branch `feat/going-online-prep`,
      GOING-ONLINE-PREP-1 piece 1). Opened 2026-10-12 by AUDIT-1: SECURITY.md named no e-mail
      address, and was to get one at the project's own domain. **What closed it:** the owner's
      decision D2 of 2026-11-13 (recorded with D1-D6 under *Delivering to someone else*): the
      security contact is `stentertainmentadmin@gmail.com`, and with D1 there is no own domain to
      wait for. [SECURITY.md](../SECURITY.md) names it as the first channel and keeps GitHub's private
      vulnerability reporting as the second. The old verify bar ("an address at the project's
      domain") was written for a domain that D1 made unnecessary; the bar met is "SECURITY.md names a
      contact address".

- [x] **Unpin ubuntu-24.04 in browser-gate.yml once Playwright supports ubuntu 26.04 — CLOSED
      2026-11-13, merged to `master`** (branch `fix/playwright-ubuntu-26`, the owner's merge approval
      of 2026-11-13). On 2026-11-12 `ubuntu-latest` became ubuntu-26.04 and the gate's install step
      failed: "Playwright does not support chromium on ubuntu26.04-x64" (Playwright 1.59.1) — the
      scheduled run on 691f7429 and the push of f247dafb; `fix/ci-2026-11-12` pinned the job to
      `ubuntu-24.04`. **What closed it:** Playwright 1.61.0's release notes say "Playwright now
      supports Ubuntu 26.04"; the client moved to Playwright **1.65.0** (only `@playwright/test`,
      `playwright` and `playwright-core` moved in the lockfile) and `runs-on` is `ubuntu-latest`
      again. The gate dispatched on the branch ran on `Image: ubuntu-26.04` and passed, 127 of 127
      (run 43466631108). `ci.yml` installs no browser and was never pinned.

- [x] ★ **WEBSITE-EMBED-1 7a and 7b — CLOSED 2026-11-12, MERGED to `master` 2026-11-13**
      (WEBSITE-EXTRAS-1, branch `feat/website-extras`, merged with a merge commit by the owner's
      merge approval of 2026-11-13 after his look at `e4ca907e`, then deleted). **It contains:** the
      open registrations on the website (7a, shown by default), the website chat as a side panel
      (7b), every raw control in the app styled (follow-up 4: 31 controls), and two cleanups — the
      five components imported nowhere removed, and the diagnostics route in English
      (`/diagnose-distribution`, no alias).
      **What closed it:** both pieces built, website mode only, standalone unchanged.
      - **7a — open registrations on the website** (OWNER-4): `GET <base>/api/public/open-rounds` in
        the website's open-rounds contract (its `docs/OPEN-ROUNDS.md`), only registrations open now
        and marked **Show on the website** (a checkbox on the create form, ON by default since the
        owner's decision of 2026-11-13, and on an open registration); no player name, entry, team or
        internal id.
      - **7b — the website chat** (OWNER-5): `/embed/chat?room=race&theme=auto` on the join
        page and the director's registrations — since 2026-11-13 behind a "Chat" button, in a side
        panel at the window's right edge (the owner's decisions that day, a trial) — never on the race screen, the start ceremony, the
        result screen or the QR stage; `frame-src 'self'` in website mode only, standalone's CSP
        byte-identical (pinned by `server/src/csp.test.js`).
      The facts from the website's docs with their lines, the forks, the tests and sabotages are on
      `reports/night/MORNING-WEBSITE-EXTRAS-1.md`.

- [x] ★★ **WEBSITE-EMBED-1 — run RaceArena under the website's path, with the website's accounts —
      CLOSED 2026-11-12, merged to `master`** by the owner's merge approval of 2026-11-12 (branch
      `feat/website-embedding`, merged with a merge commit and then deleted). **What closed it:**
      pieces 2–6 built, and the rehearsal against the real website (master `eb1bbe9`, installed by its
      own harness with RACE=yes) passed in BOTH variants on 2026-11-12, nginx and Caddy, every check
      (the screens drawing "Deleted player" were not driven there — no browser; their client tests
      cover them). The rest of the owner's planning — 7a and 7b — stays in PART ONE under its own row.
      *As it stood when it closed:*
      Pieces 2, 3a, 3b and 4 of the race planning's plan, built on branch `feat/website-embedding`,
      NOT merged: it is merged once, after the rehearsal, with the owner's approval. Every new
      behaviour is off unless `RA_MODE=website`; standalone at "/" is unchanged. The state of each
      piece, every fork decided and why, and what needs his word are on the morning sheet
      [reports/night/MORNING-WEBSITE-EMBED-1.md](../reports/night/MORNING-WEBSITE-EMBED-1.md).
      - **Piece 2 — the base path (built):** `RA_BASE_PATH` (e.g. `/games/race`) mounts the whole app
        below it, 404 outside it; one build serves "/" and the base path (`base: './'`, a rewritten
        `<base href>`); router, API address, sprites, join link and the session cookie follow it.
      - **Piece 3a — website sign-in (built):** `RA_MODE=website`, `<base>/auth/website` believed only
        from a trusted peer with the proxy secret, the role mapping recomputed at every sign-in, the
        race's own account doors closed, a local stand-in proxy (`scripts/website-standin.mjs`).
      - **Piece 3b — the account-changes feed (built, server part):** the poller, the durable cursor,
        locked / unlocked / rights / deleted. Masking a deleted member in PAST races: piece 6.
      - **Piece 4 — members join through the race's own join page (built):** a member joins as
        themselves, one entry per account (source `website`, the website id as external id); the
        director chooses *Website members only* (default) or *Anyone with the link*; website entries
        are marked "from the website".
      - **Piece 5 — the Dev Screen in website mode (built):** *Your password* and *Race directors*
        are not shown there (the owner's decision of 2026-11-11); standalone shows both.
      - **Piece 5a — the race's route file in the website's proxy (built, third chain):**
        `deploy/website-route.sh`, one generator for nginx and Caddy; proven behind both real proxies
        (`deploy/test/route-test.sh`).
      - **Piece 5b — the installer's website mode (built, third chain):** `install.sh` offers
        "inside Seasonal Entertainment" when the website's markers exist (`--mode`), asks only the team,
        and places the route file; `racearena` keeps the mode through updates; tested in a throwaway
        Ubuntu 24.04 machine behind real nginx and real Caddy (`deploy/test/e2e-website.sh`). The rehearsal
        on the real website followed in the fourth chain (below).
      - **The rehearsal against the REAL website (fourth chain, 2026-11-12):** `deploy/test/real-site.sh`,
        website master eb1bbe9 installed by its own harness with RACE=yes; the race installed into it;
        the six proofs in nginx and Caddy mode, both passed (the morning sheet has the table). Merged
        with the owner's approval of 2026-11-12.
      - **Piece 5c — five fixes from the website planning's answers (built, fourth chain):** the
        feed read exactly as the website sends it; the website's record /etc/seasonal/install.conf
        (RACE=yes, SITE_DOMAIN, MODE, INSTALL_DIR); the site container by its compose labels; port 3940
        and subnet 172.30.251.0/24; race.conf / race.caddy in the website's real layout.
      - **Piece 6 — "Deleted player" in past races (built):** the owner's decision of 2026-11-11
        (OWNER-3) — a side table beside the race (`race_website_racers`), the stored race
        byte-identical; the result screen and the race history show "Deleted player". **Decided by the
        owner, 2026-11-11:** a re-run race ("Run again") keeps drawing the stored names on the race
        screen (name tags, start board, standings, winner card) — the result and the race history mask
        them; not to be built. Also as built: Export CSV keeps the stored names, and a repeat from
        another device's server row carries no mapping.

      **Closed by:** the rehearsal's two passes (`deploy/test/real-site.sh`) and the owner's merge
      approval of 2026-11-12. The owner's look at "/" unchanged and the "Website members only / Anyone
      with the link" choice was folded into that approval.

- [x] **fix/audit-launch-editor · master's CI red on the audit gate — CLOSED 2026-10-22, merged.**
      From `6470e2e6` (2026-10-21) every CI run on master failed one step, the client's *Security
      audit gate*, on **GHSA-587h-7wmj-h5pm** (CVE-2026-112942, high, published 2026-10-20):
      launch-editor's `fs.existsSync()` existence check can be bypassed on Windows; launch-editor
      `<= 2.14.1`, fixed in 2.14.2. The client has no launch-editor package of its own: **Vite 8
      bundles it**, so the advisory is filed against `vite` (8.0.0–8.1.5 fixed in 8.1.6, 8.2.0–8.2.3
      in 8.2.4, 8.3.0–8.3.2 in 8.3.3), and the client's devDependency `vite@^8.0.0` was locked at
      8.0.16. launch-editor serves only the development server's "open in editor" request; it is not
      in the built bundle, not in `vite preview`, and not in the server. **Fixed by the first option
      the order allowed** — Vite upgraded within its major to 8.3.5 (`client/package.json`
      `^8.3.5`); no `overrides` entry and no allowlist entry were needed, and the gate is unchanged.
      `npm audit` in the client: 0 vulnerabilities (the four lesser advisories that rode along — two
      moderate launch-editor ones, a moderate and a low one in Vite — are closed too); `npm ci` and
      the build pass.

- [x] **CITE-BY-NAME-1 · living documents and comments cite by name — CLOSED 2026-10-22, merged.**
      The owner's decision of 2026-10-22: living documents and code comments cite a source location
      by its name, not by a line number; dated records keep theirs. The rule is
      [VERIFY-RULES.md](VERIFY-RULES.md) R19, rewritten. Converted on `chore/cite-by-name`: about 620
      `file:line` citations and their bare `:NN` follow-ons, in 89 files. Each one is named from the
      target file as it stood when the citing line was last written (`git blame`), and the name was
      checked to exist at HEAD; where the lines had drifted since, the citation now names what it
      pointed at then. **Already pointing at the wrong place, corrected by name:**
      `RA_COOKIE_SECURE` in OPEN.md (the rule moved to `cookiePolicy.js` → `resolveCookieSecure` on
      2026-09-27); four `releaseCheck.js` ranges in OPERATOR-GUIDE.md that lay past the end of the
      file; `clampIntensityToBudget` in PART ONE's B2 row; the browser's config-key reads, now in
      `RaceScreen/raceWorldSetup.js`. `check-fallback-agreement` Rule F lost its line-range check
      (CITATION-PAIRS-1): a linked citation still resolves its file by the href and must name a
      symbol that file contains. **Left with line numbers:** the dated records (reports/,
      docs/archive/, MORNING, AUDIT, LESSONS, TAGS, this PART TWO, and every dated verdict,
      measurement or correction record in PART ONE, OPEN.md and the other documents); and, because a
      comment edit there would make a measured stamp stale, every file inside the closure of the
      tracking-lag, straggler-truth and ENGINE_INPUT_MODULES stamps that carries one:
      `client/src/modules/camera/` (`CameraDirector.js`, `comebackDetector.js` and five of their
      tests), `racePlanner.js`, `raceParams.js`, `raceConfigWorld.js`, `storage/defaults.js`,
      `scripts/lib/cameraPlanDelivery.mjs`, `frameBox.mjs` and `raceDriver.mjs`. They are converted
      when those stamps are next re-taken. Also left: `GovernorDiagHUD.jsx` and one string in
      `render-fingerprint.mjs`, which engine reach counts as able to change the race. **Noticed and
      not changed:** the stuck-mode constants
      FORCE-MAP.md lists (`STUCK_P_THRESH` and two more) exist nowhere in the tree; the `mulberry32`
      stream CONCEPT-COHESION.md places in `raceGovernor.js` is not there; Rule F does not walk `.mjs`
      files or `server/utils/` and `shared/`, so 27 symbol citations into them are reported
      unresolved; and its href test passes on a basename fallback, because its fixture documents sit
      outside the repository.

- [x] **fix/test-bcrypt-cost · the server tests hash at bcrypt's minimum — CLOSED 2026-10-22,
      merged.** The cause of the auth files' repeated setup timeouts under load, measured on
      `seedNotices.test.js` before the change: its setup is one hash and one compare at cost 12
      (a bare hash 736 ms, a compare 676 ms on the loaded machine; `createUser` 556 ms, a sign-in
      734 ms). Built: one switch, `RA_BCRYPT_COST_FOR_TESTS`, set to 4 in `server/test/env-setup.js`
      and honoured by `bcryptCost()` (`server/src/auth/usersStore.js`) only under `NODE_ENV=test`;
      the login path's timing-dummy hash follows the same cost (`timingDummyHash()`). Removed: the
      bcrypt mock in `sessionInvalidation.test.js` and the 30 s budgets in `changePassword.test.js`,
      `changePasswordContract.test.js` and `passwordMinLength.test.js`; no global timeout changed.
      Production stays at 12, pinned with existing hashes and the password and rate limits by
      `server/src/auth/bcryptCost.test.js`. The rule and the owner's LOAD RULE of the same day:
      [VERIFY-RULES.md](VERIFY-RULES.md) R21.

- [x] **REGISTRATION-1 · player registration — CLOSED 2026-10-21: accepted by the owner and
      merged.** The owner's decisions of 2026-10-20, to ship before going online: a second way to fill
      a race — the director opens a registration without names for a track and a window the director
      chooses (1 minute to 30 days); players register themselves through a public link (path A); when
      it closes the director starts the race with them, nothing starts by itself. The director sees
      the list live, removes names, closes early and extends; never more players than the race has
      places. A site with signed-in players (path B) is provided for as an integration seam only
      (`RA_INTEGRATION_KEY`, [INTEGRATIONS.md](INTEGRATIONS.md)), under the standing principle recorded
      the same day ([PROJECT-PRINCIPLES.md](PROJECT-PRINCIPLES.md) §11). **Decided 2026-10-21:** in the
      game players register by name only; joining with an account happens through an external site
      via the seam, which carries the site's display name and account id (`externalId`) and answers
      with the entry's number and the places left. The owner's look at `0c879057` on 2026-10-21 asked
      for six changes (follow-up 1: the 1-minute preset, the date-and-time field, Copy QR code /
      Download QR, coming back after a reload, the numbered list, the accounts decision); **he looked
      at the follow-up the same day and accepted REGISTRATION-1.** Also decided that day: the three
      registration browser specs run only when registration changed, in `verify` and in the Browser
      gate ([VERIFY-RULES.md](VERIFY-RULES.md), *QUALIFIED 2026-10-21*). What was built, every check
      and every decision taken by rule:
      [reports/release/REGISTRATION-1.md](../reports/release/REGISTRATION-1.md).

- [x] **AUDIT-1 A7-03 · the major upgrades — CLOSED 2026-10-19: four merged before going online,
      better-sqlite3 stays on 12 by the owner's decision.** Opened by AUDIT-1 (2026-10-09) as "after
      v1.0.0, one package at a time" (decided 2026-10-12). **On 2026-10-18 the owner decided to do them
      BEFORE going online**, replacing that decision, so that nothing needs changing right after
      launch. Done in the night chain of 2026-10-18/19, one branch each; the morning sheet
      [reports/release/UPGRADES-2026-10-19.md](../reports/release/UPGRADES-2026-10-19.md) has every
      check. No fingerprint and no golden race moved in any piece.
      - **ESLint 9.39.4 → 10.13.0 — merged `63e71805`.** `eslint-plugin-react` 7.37.5 (newest) calls a
        context method ESLint 10 removed: the config reads the installed React version itself and an
        npm override accepts the plugin's peer range; 12 new findings fixed in code, no rule off.
      - **vitest 4.1.11 → 5.0.5 (and jsdom 29 → 30) — merged `eb25d5d2`.** Counts unchanged (client
        313 / 5179, server 63 / 1107); the stale `undici` override removed.
      - **Express 4.22.2 → 5.3.0 — merged `d80dc945`.** Three Express 5 changes fixed (an absent
        body read as `{}` again — six routes had answered 500; a taken port now refuses to start;
        whole-number error statuses); every listed security check run and tested.
      - **React 18.3.1 → 19.3.1 — merged `34c853d0`**, after the owner looked at it on 2026-10-19 and
        saw no visual difference (the Dev Screen shows "Vite + React 19"). 0 differing pixels on every
        DOM screen compared; the race frames within the noise of two runs of one build.
      - **better-sqlite3 12.10.0 → 13.0.3 — merged `e087a7ce`, REVERTED `faf2387f` the same night.** Its
        data checks all passed (files made by 12 open under 13, WAL off and on, the race refusing
        change, the verify identical), and it loads on Windows and in the Linux image. **But `npm ci`
        of the server fails on a machine without C++ build tools** — found putting the owner's 4173
        on the new master: under 13, `npm ci` runs `node-gyp rebuild` for it (npm's default for a
        package with a `binding.gyp`; its `gypfile: false` does not stop it), so it compiles from
        source, which needs Python and a C++ toolchain with the Windows SDK. CI (Linux) and the Docker
        image have a toolchain, so both stayed green; 12.10.0 downloads a prebuilt binary
        (`prebuild-install`) instead. A plain `npm install` happened to skip the script (npm 11.19
        leaves unapproved install scripts alone), which is why the piece's own Windows check passed.
        **The owner decided on 2026-10-19 to stay on better-sqlite3 12 for now — the option "wait for
        a release that needs no build on Windows"**; the other two options (build tools as a
        requirement of plain-Node installs and Windows development; installing with
        `--ignore-scripts`, with an exception in the Dockerfile for bcrypt) are not taken.
        **Checked again 2026-10-22: still a build.** The newest release, 13.0.3 (2026-08-05), and
        13.0.2 and 13.0.1 publish **no prebuilt binaries at all** (0 release assets each, against
        131 for 12.10.0, among them Windows x64), so `npm ci` compiles it on every platform; on
        Windows that needs the C++ build tools. Nothing upgraded; still on 12.10.0.
      The other majors the audit listed: Vite was in range; `@testing-library/jest-dom` 7 and
      `lint-staged` 17 were not part of this chain and stay on their current majors.
      **Taken along when it closed (2026-10-19, `chore/a7-03-close`):** the German review markers in
      `server/src/auth/session.js` (2) and `session.test.js` (1) rewritten in English and their
      language-guard allowances removed; `PeriodEvaluation.jsx`'s two `react-refresh` warnings fixed by
      moving its date helpers to `client/src/modules/periodDays.js`; the two React 19 `act()` warnings
      of `testAidsRace.test.jsx` fixed by waiting inside `act()`.

- [x] **PRIVACY-TEMPLATE-1 — a privacy-policy template beside the legal notice's — MERGED
      2026-10-18.** On 2026-10-18 the owner asked for an English, country-neutral privacy-policy
      template, the counterpart of LEGAL-PAGES-1's legal-notice template (below). **Built:**
      `PRIVACY_POLICY_TEMPLATE` beside `LEGAL_NOTICE_TEMPLATE` in the one template module
      (`client/src/modules/legal/legalNoticeTemplate.js`), and an *Insert template* button under the
      privacy-policy field in the Dev Screen's *Legal pages*, through the same `insertTemplate` as
      the legal notice's — fills an empty field, asks before replacing text, never saves. Every
      factual sentence was checked against [PRIVACY-FACTS.md](PRIVACY-FACTS.md) and the code (the
      cookie's `maxAge` of 30 days in `server/src/auth/session.js`, no other cookie, no IP address
      or access log written by the app, stored races kept for good, the browser's stored settings,
      race history and last user, the release check's daily cache in `server/src/releaseCheck.js`);
      none needed changing. The chapter design gains row 353 (DEVSCREEN-CHAPTERS-1). Held by
      `LegalPagesSection.test.jsx` (the same tests for both buttons, the privacy one broken once on
      purpose) and the chapter guard (353 rows). PRIVACY-FACTS.md now names the template as derived
      from it, to be kept in step.

- [x] **OFFLINE-1 — when the venue's connection drops, three things a viewer or operator notices
      (opened 2026-10-18) — ACCEPTED 2026-10-18 AND MERGED.** Measured on the production build with throwaway data
      ([reports/release/OFFLINE-1.md](../reports/release/OFFLINE-1.md)): **no result was lost and no
      race stopped** in eight runs (setup, countdown, mid-race, last crossing; the connection blocked
      and the server killed), and every race was stored once after recovery without a reload — the
      local-first rule (`client/src/modules/raceHistory.js:9-14`) holds. What it found:
      **F1** a race started while the server is unreachable is drawn without its track background,
      and `client/src/modules/track-effects/bgImageCache.js` kept the failed load for the life of
      the page, so later races on that track stayed without it until a reload.
      **F2** after the server is back, the red banner and the pending race waited for the app's next
      request (no polling, by design); the result screen went on saying the server is not answering.
      **F3** during an outage nothing was shown until the race ended; the banner first appeared on
      the result screen.
      ★ **The owner decided on 2026-10-18 to fix all three; built on branch `fix/offline-1`.** F1: a
      failed background is tried again at most every 10 s and forgotten when the server answers (`bgImageCache.js`). F2: while — and only
      while — the app is in its "server not answering" state, `client/src/modules/serverRecoveryProbe.js`
      asks `GET /api/health` about every 10 s; the answer clears the banner and the existing
      `pendingRaces.js` flush sends the pending race. F3: a note in the standings column, *"Server not
      reachable — results are kept and sent later"* (`RaceScreen/RaceServerNote.jsx`), in the drawer
      in the app's fullscreen; a failed background asks the probe to check once, so an outage that
      began before the race is noticed at its start (the placement was accepted with the rest). Re-run once per
      scenario: 12 s after recovery, with nothing clicked, the banner was gone and the race stored
      once in all four; an outage that begins after the background has loaded is still noticed only
      at the race's end (a running race makes no request) — the report's *After the fix* says so.
      The owner decided on 2026-10-18 that this is sufficient: the race screen does not ask the
      server while it seems to be answering.
      Held by `bgImageCache.test.js`, `serverRecoveryProbe.test.js`, `RaceServerNote.test.jsx` and
      `client/e2e/offline-recovery.spec.js` (not in the Browser gate's fast set: two real races,
      about 4.5 min), each broken once on purpose.
      **Accepted:** the owner looked at the F3 and after-recovery screenshots on 2026-10-18 and
      accepted F1, F2 and F3; merged that day.

- [x] **RESULT-LANDSCAPE-1 — the result screen on a phone held sideways — ACCEPTED 2026-10-18 AND
      MERGED.** The facts
      (BRAND-LOGO-SCALE-1, PART TWO): at an 844x390 window the results card is taller than the
      window, and because the screen centres it (`.screen--result`, `align-items: center`, overflow
      hidden) its title sat above the top edge. The owner decided on 2026-10-18 to have it fixed.
      **Built:** the screen measures whether the card is taller than the room it has
      (`cardIsTooTall` in `ResultScreen/index.jsx`, re-measured by a `ResizeObserver` on the screen
      and the card) and only then gives the card `results-container--short` (`ResultScreen.css`:
      `max-height: 100%`, `overflow-y: auto`) — the card is held to the window, its title at the top,
      and its content scrolls inside it. Nothing is rescaled. Only when needed, because a scroll box
      clips: on a card that fits it would cut off the title's glow and the Back button's shadow
      (measured: 2,992 differing pixels at 1280x720 when the rule applied always). **Measured** in
      headless Chromium on the production build, a 20-racer result with no brand: at 844x390 the
      title's top goes from y = -75 to y = 28, the card from 556 px tall (top at -83) to 350 px (top
      at 20) scrolling 554 px of content; at 667x375 from -75.5 to 37, 560 px to 335 px scrolling
      558 px. Where the card fits nothing changes: 0 differing pixels at 1920x1080, 1280x720,
      1024x768, 820x1180 and 390x844, master build against this branch's, same payload, animations
      disabled. Held by `ResultScreen.landscape.test.jsx` (component) and
      `client/e2e/result-landscape.spec.js` (Browser gate).
      ★ **Short windows, 2026-10-18.** On 4173 at `98aa5f3c` (Edge device mode, 800x350) the logo
      and the podium medals were cut off at the top, the logo was large beside the podium and the
      rankings ran off the bottom. Measured in headless Chromium with the seeded brand active, 20
      racers: the 210 px logo overlapped the podium at 800x350, the medals stood above their slots
      (fixed slot heights, content taller), and the whole card scrolled so the list and Back ran off
      the bottom. **Built:** on a window of 500 px or less (`SHORT_WINDOW_MAX_PX`) a too-tall card is
      also `results-container--compact`: a column that does not scroll, the Final Rankings list
      taking the height left and scrolling, Back to Setup in the window; vertical spacing tightened
      (screen and card padding, podium-slot padding and heights, the gap above the podium), the
      title at the 22 px the phone layout uses, names, times and places unchanged; the logo scaled
      by `brandLogoMaxHeightPx` (RaceScreen/brandLogoSize.js, reused: the window's shorter side,
      full size at 540 px) — 136 px at 800x350, 152 px at 844x390. Title / logo / 1st medal top,
      before -> after: 800x350 28/47/125 -> 16/35/82, 844x390 28/47/124 -> 16/35/81, 667x375 37/—/129
      -> 25/—/92, 740x360 37/—/129 -> 25/—/92 (no logo at 768 px wide and below, unchanged); the
      podium fully inside and the logo clear of it at all four, so the logo did not need hiding at
      any height measured. A card that fits gets neither class: 0 differing pixels at 1920x1080,
      1280x720, 1024x768 and 820x1180, and 6 at 390x844 — the same 6 between two runs of one build.
      The Browser-gate check covers the four sizes and is red with the compact layout switched off
      (logo over the podium, Back outside the window).
      **Accepted:** the owner looked at it on 2026-10-18 at 800x350 (100 % zoom) on the production
      preview and accepted it; merged the same day.

- [x] **`sessionInvalidation.test.js` timed out at 5 s in premerge's server suite — CLOSED 2026-10-18
      (branch `fix/session-test-timeout`).** Twice on 2026-10-18 two of its tests crossed vitest's 5 s
      limit with the server suite running alone (on `feat/legal-pages` and `fix/health-head`); PART
      TWO D9 (2026-08-23) had made these bcrypt timeouts a watch that closes "when it happens a third
      time and is diagnosed". **Diagnosed, measured alone:** each test took 1.0–2.6 s, almost all of
      it bcrypt at the production cost of 12 (`usersStore.js` `BCRYPT_COST`, ~247 ms a call): six to
      ten hashes and compares per test as it creates users, logs in and changes passwords — so the
      contention of a loaded machine pushed the slowest two past 5 s. There is no test-cost setting.
      **What closed it:** the file mocks `bcrypt` for itself only, so `hash` runs at cost 4
      (`compare` follows the hash's own cost) — the tests took 52–125 ms each. The production cost is
      untouched, and what the file proves (a password change ends sessions; guards.js's epoch check)
      does not depend on hash strength, which `usersStore.test.js` holds at the real cost. Still red
      when the epoch check is switched off (three tests: 200 instead of 401). The global limit stays.
      `changePassword.test.js` and `changePasswordContract.test.js` keep their own 30 s budget for
      the same cause (noticed, left as they are). D9's watch is answered for this file.

- [x] **LEGAL-PAGES-1 — a source-code link, two public legal pages and a legal-notice template —
      ACCEPTED 2026-10-18 AND MERGED, with the compact setup screen.** The facts of
      2026-10-18: the project is AGPL-3.0-or-later and the client had no link to its source code (no
      "source code" or repository link anywhere in `client/src`). The owner decided on 2026-10-18 to
      add a source-code link and to provide a legal notice, English and country-neutral, because many
      operators in different countries run the game; each operator's own details are operator data,
      entered on their install. **Built:** a slim footer bar on the sign-in and setup screens, fixed
      to the window's bottom edge so it is visible without scrolling (the owner decided that on
      2026-10-18 after seeing it reachable only by scrolling; a spacer of the bar's height keeps
      the page's last content clear of it; on 2026-10-18 the setup screen showed a scrollbar of a few
      pixels although its content fitted, and the owner decided there must be none — measured, the
      spacer had been ADDED to the main area's 2rem bottom padding (1280x720 Players: 743 px on master,
      775 px on the branch), so the main area now has no bottom padding and the spacer is the page's
      bottom space; the page heights are master's again and the Browser-gate check asserts no page is
      taller than its content plus the bar) —
      *Source code* always (the upstream repository at the build's commit, the repository root when
      the build names no commit, or the operator's `RA_SOURCE_URL`), *Legal notice* and *Privacy
      policy* only once filled in; two public pages `/legal-notice` and `/privacy` showing the
      operator's text as plain text; the texts stored on the server in `legal-pages.json`
      (`GET /api/settings/legal-pages` public, `PUT` admin-only, each text at most 20,000
      characters); a Dev Screen section *Legal pages* in *Accounts and system* (admins) with an
      *Insert template* button. Held by `server/src/routes/legalPages.test.js`,
      `server/src/sourceUrl.test.js`, the component tests `LegalFooter.test.jsx`,
      `LegalPage.test.jsx` and `LegalPagesSection.test.jsx`, the chapter guard (352 rows) and
      `client/e2e/legal-pages.spec.js` (Browser gate). How-to: [OPERATOR-GUIDE.md](OPERATOR-GUIDE.md),
      *Legal pages and the source-code link*.
      ★ **Found by this branch's premerge on 2026-10-18, fixed on it:** the client suite failed once
      on an unhandled error — `SurfaceClassPreview.jsx` drew its first frame on a `null` 2D context
      (jsdom has none) while `devScreenChapters.guard.test.jsx`, whose walk this branch lengthened by
      one section, was still mounted. The preview now starts no loop without a context (no change in
      a real browser); `SurfaceClassPreview.test.jsx` holds it, red without the guard.
      ★ **The compact setup screen, decided 2026-10-18 before the merge** (the owner said that day he
      did not need to look at it first): on a desktop window of about 1870x1000 the Settings tab still
      scrolled and its bottom card sat partly behind the bar — the setup screen's own height, which
      scrolled on master too at smaller heights. Vertical spacing only, in one block for widths above
      900 px (`SetupScreen.module.css`): header, main, panel and bottom-card padding, the gaps between
      them, and the player, group, track-card and track-option spacing; the track options' inline
      style became the `.trackOptions` class with the same values so the block can reach it. No
      content, font size, width or phone layout changed. Measured in the fullest state (eight players
      — the list at its height cap —, a track selected, test aids on), the height each tab needs fell
      Players 1024 -> 882, Track 1111 -> 895, Settings 754 -> 619 px, so every tab fits a 900 px
      window with the bottom card above the bar (1920x1080, 1900x990, 1900x900, 1440x900 — held by
      `client/e2e/legal-pages.spec.js`, red with the block switched off: Track at 1920x1080 31 px over).
      **Accepted:** the owner accepted LEGAL-PAGES-1 on 2026-10-18 (the footer, the source link, the
      legal pages and the template) and it was merged with the compact screen the same day.

- [x] **The Browser gate's `socket hang up` on `GET /api/tracks` — CLOSED 2026-10-18 by a bounded
      retry (branch `fix/appready-hangup`); the cause is still NOT proven.** Opened by the night chain of
      2026-10-18: on master `1bbc3d33` (a docs-only merge) Browser gate run 39093148036 failed one spec,
      `d11-ux-verification.spec.js` V8, with `apiRequestContext.get: socket hang up` at
      `client/e2e/appReady.js`'s geometry-key read — the same spec and error as on 2026-10-01. **The server
      side was looked for first** (the run's transcript and error context, attempt 1): no server line at
      that moment, the server stayed up, and every later spec passed — nothing names a cause. A
      candidate, not shown: a pooled keep-alive connection closed by the server (Node's default
      `keepAliveTimeout`, 5 s; the server sets none) as the client reuses it. **What closed it:**
      `client/e2e/requestRetry.js`, `getWithConnectionRetry` — up to 3 tries, 250 ms apart, ONLY when
      the request rejected with a dropped-connection error (socket hang up, ECONNRESET, ECONNREFUSED,
      EPIPE, ECONNABORTED), never on an HTTP status, which Playwright returns as a response and the
      read still checks on its first answer; `appReady.js` uses it for that read.
      `client/e2e/requestRetry.spec.js` (Browser gate fast set) drives it against a local server that
      destroys the first connections: with no retry it fails with the gate's own error, with it the
      next answer is returned; a 500 is one request; all dropped gives up after three. Broken once
      (no retry): red with `apiRequestContext.get: socket hang up`.

- [x] **Two Dev Screen tests failed at vitest's 5 s per-test limit under load — CLOSED 2026-10-18
      (branch `fix/devscreen-test-timeouts`).** Opened by the night chain of 2026-10-18:
      `DevScreen.a11yNames.test.jsx` › "names the ten fields by their visible labels …" and
      `devScreenChapters.savedSettings.test.jsx` › "two parts of one stored block keep each other
      edits" timed out at 5 s in client suites run beside other work and passed on a quiet machine;
      both mount the whole Dev Screen, the work A4-02 had already given 60 s in the chapter walks'
      `beforeAll` hooks. **What closed it:** the same 60 s, per test, for these two tests only —
      `CHAPTER_WALK_TIMEOUT_MS` (the existing constant) on the second, `DEV_SCREEN_MOUNT_TIMEOUT_MS`
      on the first — each with a comment saying why. The global limit is unchanged. Set to 1 ms for a
      run, each test failed "timed out in 1ms", so the budget in force is the one written there.

- [x] **`gracefulShutdown.test.js` waited a fixed 50 ms for its request — found and fixed 2026-10-18
      (branch `fix/health-head`).** Its re-run premerge failed once on "a request that will not
      finish: the exit is forced with 1 after the timeout": the signal was sent 50 ms after the
      `fetch`, under load the request had not reached the server yet, the close found nothing in
      flight and the exit read 0. The two tests that need a request in flight now send the signal once
      the server has RECEIVED it (`slowArrived` in the harness), not after a pause. The test still
      fails when the forced exit is broken (`exit(1)` → `exit(0)` in `gracefulShutdown.js`: red).
      Test-only; the product code is unchanged.

- [x] **`HEAD /api/health` answered `401`; only `GET` was public — CLOSED 2026-10-18 (branch
      `fix/health-head`).** Found while writing the operator guide's monitoring section the same day:
      the public allow-list matched the method exactly while `server/src/auth/guards.js` stated that
      HEAD inherits GET's policy, which held for `ROUTE_POLICY` only — so `GET /api/health` answered
      200 and `HEAD` 401, and an uptime checker sending HEAD saw a healthy server as down.
      **What closed it:** one match for the allow-list, `matchesPublicPath`, judging HEAD as GET with
      the existing `policyMethod` — used by `isPublicPath` and by `requireAuth`, which had each
      carried a copy of the exact-method match. Every GET entry admits HEAD; POST entries admit
      nothing else. Held by `guards.test.js` (HEAD on each entry kind) and
      `authz.integration.test.js` (`GET 200`, `HEAD 200` with no body, `POST 401`), red with the
      old exact match (`HEAD 401`). OPERATOR-GUIDE §2, AUTH.md and API.md updated; API.md's line
      citations into `guards.js`, already about nine lines behind, re-pointed with the rest.

- [x] **FULLSCREEN-USEFUL-1 — a fullscreen the race picture can use — ACCEPTED 2026-10-18 AND MERGED.**
      The owner looked at branch `feat/fullscreen-useful` (`b869a50e`) on 2026-10-18 and accepted it. The facts of 2026-10-17: in the race
      screen's own fullscreen the race picture was exactly as large as outside it. The picture is a
      fixed 16:9 canvas sized by WIDTH (`RaceScreen.css`, `.race-canvas` width 100% / height auto), the
      grid kept the 210 px standings column (`.race-layout`, `1fr 210px`) and the screen is
      top-aligned (`.screen--race`, `align-items: flex-start`); fullscreen changed only the padding
      (`.screen--race:fullscreen`). So fullscreen gained only height, which the picture cannot use; on
      the owner's window that left a dark band of roughly a quarter of the height below the picture.
      The owner decided on 2026-10-17 to try this: in fullscreen the standings column is hidden off the
      right edge and slides in when the mouse reaches the right edge.
      **Built, only while the app's fullscreen is active** (the `isFullscreen` state of
      `RaceScreen/index.jsx`, set by its `fullscreenchange` listener, puts `race-layout--fullscreen` on
      the layout): the picture is the largest 16:9 box inside the 6 px fullscreen padding, centred,
      black around it; the standings column is fixed to the right edge at full height, off-screen, and
      slides in over the picture (`race-layout--hud-open`) when the pointer enters a 16 px strip along
      the right edge, stays while the pointer is over it, and slides out 800 ms after the pointer
      leaves it (slide 200 ms) — by touch, a tap on the strip opens it and a tap outside closes it.
      Leaving fullscreen by any door closes it. Outside the app's fullscreen, and in F11, nothing
      changes (0 differing pixels at 1280x720 and 1920x1080, frozen page). Measured in headless
      Chromium in real fullscreen: at 1920x1080 the picture goes from 1678x945 CSS px (125 px empty
      below) to 1897x1068; at 1909x1168 from 1667x939 (219 px empty below) to 1897x1068, 50 px black
      above and below. Held by `fullscreenDrawer.test.jsx` (component) and
      `client/e2e/race-fullscreen.spec.js` (Browser gate).
      *(verify: the owner looks at the race in the app's fullscreen and accepts or rejects it — accepted 2026-10-18)*

- [x] **Owner sitting: V-5 backup/restore/reset and V-9 fullscreen — HELD AND CLOSED 2026-10-17.**
      The owner performed both on the production preview (4173) at `78f1860e`. **V-5:** "Export
      Settings JSON" downloaded a backup file; he changed one value under *The race* → *Defaults for a
      new race*, imported the file with "Import Settings JSON", and the old value was back. "Reset All
      Settings to Defaults", in a separate private browser window, showed the confirmation dialog and
      the done message (`SystemSettings.jsx`, `handleReset` at `:77`); after the reload, tracks and
      racers were present and a race ran. **V-9:** pause works in fullscreen. Cancel Race while in the
      app's own fullscreen (the race screen's fullscreen button, `toggleFullscreen`,
      `RaceScreen/index.jsx:1561` since FULLSCREEN-USEFUL-1, `:1484` at the sitting) leaves fullscreen (`cancelRace`'s `exitFullscreen`). In the
      browser's own fullscreen (F11) it stays in fullscreen — a page cannot leave browser fullscreen, so
      this is expected and not a defect. The *Phase V* entries `V-5` and `V-9` in this part are marked
      closed by this sitting. The row as it stood: *"Owner sitting: V-5 backup/restore/reset and V-9
      fullscreen (about 15 minutes)"* — decided 2026-10-13, after `V-1`, `V-2`, `V-6`, `V-7` and `V-8`
      were closed as obsolete or covered ([OLD-ITEMS-1](../reports/release/OLD-ITEMS-1.md) §2).

- [x] **Pause and resume a running race (`B-UX-Pause`) — BUILT 2026-10-13 on branch
      `feat/pause-resume`; ACCEPTED by the owner on 2026-10-13 on review/2026-10-13, and merged with
      it.** ★ **Scope decided 2026-10-13:** pause does NOT need to work in the ending after the last
      racer crosses; the built scope — from the countdown until the last crossing — stays. The owner decided on 2026-10-13 that he
      wants it: a Pause/Resume button beside Cancel Race and Fullscreen, and the Space key; while
      paused everything stands still (racers, camera, effects, the race clock) under a large
      semi-transparent "PAUSED"; available in the countdown and the race, not on the result screen;
      the outcome exactly the same as without the pause; a product feature, not behind the test-aids
      switch. **Built:** one paused flag and one clock, `client/src/screens/RaceScreen/raceClock.js` —
      the frame loop reads its time from it and does nothing while paused, so every wall-clock site
      on the race screen stops with it, and the screen's three timers are its pause-aware ones
      (docs/ARCHITECTURE.md, *Pause and resume*). Available until the last racer crosses; the ending
      after that has no pause. **Measured:** twelve races on all ten shipped tracks, each paused four
      times (countdown, early, mid-race, near the finish) through the real screen with an injected
      frame clock, give the same finish order, finish times, `elapsedTime` and stored history entry
      as the same race unpaused; on one closed and one open track every frame drawn after a resume
      is the frame the unpaused race drew (`pauseDeterminismClosed.test.jsx`, `pauseDeterminismOpen.test.jsx`,
      `pauseResume.test.jsx`, on the harness `client/src/test/pauseRaceHarness.jsx`). A race that never pauses is
      byte-identical to before. *Its original Phase B entry (2026-05-03): "During a running race,
      pause button → freeze rAF loop, resume → continue. Explicitly NOT part of the camera phase.
      Priority: after camera phase." — with the BACKLOG-VERDICTS-1 verdict of 2026-09-02, unbuilt,
      and the OLD-ITEMS-1 proposal of 2026-10-12 to ask him, which he answered on 2026-10-13.*
      *(verify: in the browser, Pause or Space during a race freezes the picture and the race clock;
      Resume continues the same race, and its result equals the same seed unpaused)*
- [x] **`Q-19` — the `TrackEditor.effects.test.jsx` flake — CLOSED 2026-10-13 AS FIXED, by the owner's
      decision on the history in [OLD-ITEMS-1](../reports/release/OLD-ITEMS-1.md) §3.** Both causes
      ever named were fixed in code — `vi.unstubAllGlobals()` in `trackLoader.test.js` (`00e09ba0`,
      2026-05-02) and the FileReader spy race (`ac8d50c5`, 2026-06-08); the last recorded failure is
      2026-05-16; 0 failures in 102 runs since (20 full-suite runs 2026-09-24, 62 CI runs, 20 runs of
      the file alone 2026-10-12). The row's own 150-run rule is set aside by that decision, not met.
      The row as it stood: *"`Q-19` — the `TrackEditor.effects.test.jsx` flake, NARROWED and not
      closed — 0 in 82 … close it on a much larger N, or when the file goes."*

- [x] **The Phase V verification sittings — NARROWED 2026-10-13 by the owner's decision.** `V-1`
      (obsolete: saved lists became server-side player groups), `V-2` (covered:
      `SetupScreen.test.jsx`), `V-6` (obsolete: the Dev Screen was rebuilt and accepted on
      2026-10-05, held by its chapter guard), `V-7` (covered: the golden, repeat, step and avoidance
      tests and the fingerprint record) and `V-8` (obsolete as written; `storage.test.js` covers quota
      and corrupt JSON) are closed — reasons in [OLD-ITEMS-1](../reports/release/OLD-ITEMS-1.md) §2.
      `V-5` and `V-9` stay open as one PART ONE row, *Owner sitting: V-5 backup/restore/reset and V-9
      fullscreen (about 15 minutes)*.
- [x] **The Dev Screen cuts its group cards off on a narrow window — BUILT 2026-10-13 on branch
      `feat/devscreen-mobile`; ACCEPTED by the owner on 2026-10-13 on review/2026-10-13, and merged
      with it.** Observed by the owner on 2026-10-12
      while looking at review/2026-10-12: in a narrow window the Player groups cards were cut off at
      the right, with no horizontal scroll to reach the rest. **Decided by the owner on 2026-10-13:
      the Dev Screen must work on a smartphone, and therefore on a tablet.** The cause: list rows did
      not wrap, and the chapter column (`overflow-y: auto`, so sideways `auto` too) scrolled sideways
      with its scrollbar at the chapter's foot — measured on master, rows were cut off from a
      1,056 px window down. **Built:** below 1280 px every flex row in a chapter wraps and tables
      scroll inside their own box; below 900 px the sidebar is a sticky top bar whose Menu holds the
      view switch, the chapters, Back to Setup and Log out, the chapter is one column, and buttons
      and fields are at least 44 px high. At 1280 px and wider nothing changes (pixel compare of
      every chapter, both views: 0, apart from three spots that also differ between two runs of
      master). Held by `client/e2e/devscreen-narrow.spec.js` in the Browser gate (390 and 768 px,
      All and Operator view, every design control reachable, each Player groups card on screen;
      sabotaged red twice). Breakpoints, menu and measurements:
      [DEVSCREEN-CHAPTERS-1](../reports/evolution/DEVSCREEN-CHAPTERS-1.md), "Phones and tablets".
      *(verify: the owner's look on a phone or a narrow window — done 2026-10-13, accepted)*
- [x] **Dev Screen backup and reset texts corrected — BUILT 2026-10-13 on branch
      fix/backup-reset-texts; ACCEPTED by the owner on 2026-10-13 on review/2026-10-13, and merged
      with it.** The owner decided on 2026-10-13 that the
      *Backup and reset* texts state what the browser backup and the reset really cover and point
      to the server backup. The card description, the reset card, the reset confirmation, the reset
      alert and the export, import and reset info texts now say that the export holds only the
      settings this browser stores (`exportAllStorage`, `client/src/modules/storage/storage.js`),
      that the reset wipes those and writes back the race defaults and an empty race history list,
      and that tracks, racers, player groups and brands live on the server and are backed up with
      `npm run backup` (source install) or `racearena backup` (VPS install), naming
      [OPERATOR-GUIDE.md](OPERATOR-GUIDE.md) §2 *Backups*. Text only; no behaviour moved. Pinned by
      `SystemSettings.texts.test.jsx`. The `V-5` sitting in the Phase V row is unaffected — it is
      still owed. Source: [OLD-ITEMS-1](../reports/release/OLD-ITEMS-1.md), the `V-5` finding.
- [x] **Brand logo sized to the race picture — BUILT 2026-10-13 on branch fix/brand-logo-scale and
      MERGED the same day (the owner asked that day for it to be finished and merged).** Observed by the owner on 2026-10-13: in phone mode (Chrome device
      mode, iPhone 12 Pro) the race screen's brand logo was far too large, about a third of the race
      picture. **The cause:** the corner logo (`BrandLogoOverlay.jsx`, a DOM `<img>` over the canvas,
      not a canvas draw) took the profile's `logoMaxHeight` in CSS pixels at every size, while the
      picture shrinks with the window — measured in Chromium at a 390 px window, a 90 px logo on a
      370x209 picture, 43% of its height. **Built:** the logo's height is a proportion of the
      picture's shorter side, capped at `logoMaxHeight`, so it is today's size on every desktop
      picture and proportionally smaller below; the rule and its number live in
      `client/src/screens/RaceScreen/brandLogoSize.js`, the picture is measured from the overlay's
      parent and followed with a `ResizeObserver`. The corner and margin were already percentages of
      the picture (COORD-SYSTEM-1) and stay so. No new setting. **Measured:** pixel compare of the
      race picture with only the logo shown, before and after, at 1920 and 1280 px windows: 0
      differing pixels (at 1280 the same tree also produced a second, 4,255-pixel variant inside the
      logo between two runs, so that noise is not the change); at 390 px the logo goes from 90x90 to
      34.5x34.5 CSS px, 43% to 17% of the picture's height. Held by `BrandLogoOverlay.test.jsx`
      (sabotaged red) and an upper-bound assertion in `overlayGeometry.test.js`. All four
      fingerprints reproduce their record. **The other two brand logos were checked and need no
      change** (measured in Chromium, 2026-10-13): the result screen's top-left logo is hidden by
      `ResultScreen.css`'s narrow-viewport media query, so at a 390x844 window there is no logo
      (none at 768x1024 either); where it shows (820x1180, 844x390, 1024x768, 1280x720, 1920x1080)
      it is 210x210 CSS px on a results card that is 583 px tall at every one of those sizes, so its
      share of the card is the desktop share. The opening brand card's logo is sized in percentages
      of the race picture: 86.9 px on a 370x209 picture at 390x844 (41.6%), 244.8 px on a
      1038x585 picture at 1280x720 (41.9%) — already proportional. The Dev Screen's *Logo Size*
      info text now says the size applies on a desktop-size screen and the logo is drawn
      proportionally smaller on a smaller one (`controlInfo.js`, with its DEVSCREEN-CHAPTERS-1 row).
      **Noticed, not built:** on a phone held sideways (844x390) the whole results card (583 px
      tall) does not fit the window and its title is clipped above the top edge — a layout question
      for the result screen as a whole, not a logo-size one. *(Built 2026-10-18 as RESULT-LANDSCAPE-1,
      PART ONE, after the owner decided that day to have it fixed.)* *(verify: the owner's look in
      phone mode and on a desktop window)*

- [x] **The `viewer-invariants` gate records ZERO frames and still prints PASS — CLOSED 2026-10-12
      (fix/viewer-invariants-gate).** Found while re-measuring A2-50: run as shipped, `--gate`
      printed `city-circuit … 0 frames clean`, `space-sprint … 0 frames clean`, both sheet rows NOT
      SCORABLE, and PASS, exit 0 — the harness opened `/race` directly, `beginViewerProbe` ran on
      mount before the `/api/settings/test-aids` answer, `testAidsOn()` was still false, and the
      probe never started. **Both owed things are done, through one shared helper,
      `scripts/lib/measuredGate.mjs`:** (a) `enterWithTestAidsOn` loads `/`, waits for the switch's
      answer and for the page to show it applied (the Quick Test button), then enters `/race` by
      client-side navigation in the same document — WAIT rather than SET, because the client has no
      outside door to the switch and adding one would ship a test door; (b) `unmeasured` /
      `refuseUnmeasured` fail any race short of what the gate's own grading needs — the probe
      running, 2 frames (invariant 4 is a step), 2 in-window frames (invariants 2, 3, 6 and the
      sheet), the crossing (invariant 6's line half). **Measured on master + the fix** (city-circuit
      and space-sprint, seed 9, shipped arm): **6,128 and 5,190 frames, 356 and 275 in-window, both
      crossings recorded, 0 violations of every invariant, PASS, exit 0** (429 s); the sheet as
      A2-50 recorded it (items 2 and 9 ACC on city-circuit). **Forced to record nothing**
      (`--sabotage-unmeasured`, the old direct entry): `0 frames  NOT MEASURED` on both races and
      `viewer-invariants: 2 race(s) in 393s — … 2 race(s) NOT MEASURED`, exit 1. The helper's test,
      `scripts/lib/measuredGate.test.mjs`, went red (3 of 4) with the minimum comparison broken and
      green restored. ★ **The same blind spot in `check-runin-frame`**, which printed "skipped" /
      "not measured" for a case and still PASS: it now refuses through the same helper (sabotaged
      with an unknown track name: `luger-hil (centre, never empty): 0 race frames, needs at least
      1`, exit 1; restored: PASS, every case measured, 169.5 s). **The other gates checked:** the
      only other browser scripts, `audit-offline-render.mjs` (refuses zero font responses) and
      `scoreboard-bench.mjs` (a bench, not a gate), and the Browser gate's specs (they enter the race
      through the Quick Test button, which exists only once the switch is answered ON, and each
      asserts a non-zero sample count) are not blind. The fingerprints compare a hash against
      `docs/fingerprints.json`, which a zero-sample run cannot match; `check-golden-races`' empty
      fixture is caught by its own suite test (one closed and one open race). **`check-ending-frame`
      was blind too** — its zero-frame refusal could never fire (the first pass samples elapsed 0)
      and it never checked that any fill was recorded; it now asks the same helper for at least one
      FINISHED frame and one `fillRect` call (measured: 22 frames, 374 fills, PASS; with the fill
      minimum forced past 374: NOT MEASURED, exit 1). It is a race driver, so the helper joined
      the race hull (227 → 228; `docs/SIM.md` and SHIP-CEREMONY's counts regenerated) and the
      world fingerprint was compared unchanged. Left: `camera-fingerprint.mjs`'s zero-ending
      refusals are skipped under `--cheap`/`--ending-off`; it is a fingerprint instrument and its
      `--check` run still compares against the record.

- [x] **AUDIT-1 D1 and D2 · THE CONTENT-SECURITY-POLICY AND THE ADMIN STATUS BOX — BUILT AND
      ACCEPTED 2026-10-12, merged with review/2026-10-12.** Both were built on 2026-10-09 (branches
      `feat/csp` and `feat/admin-status-box`, reports/release/AUDIT-1.md pieces D1 and D2) and
      held for the owner's look. On 2026-10-12 the owner looked at review/2026-10-12 on the
      production preview and accepted it, the CSP and the status box with it. **D1:** every page
      the server serves carries a Content-Security-Policy (`server/src/csp.js`): scripts only from
      the server itself plus the one hashed runtime-configuration script, no inline or `eval`
      scripts, no framing by other sites; a plain-HTTP install on a local network keeps working;
      the browser spec `client/e2e/csp-no-violations.spec.js` runs in the Browser gate. **D2:** an
      admin-only status box at the top of the Dev Screen's "Accounts and system" chapter — the
      build, the newest backup, the overall status, and whether a newer release exists on GitHub
      (`GET /api/admin/status`, `server/src/routes/adminStatus.js`; the release check runs at most
      once a day and says "unknown" when it fails). The Going online row's "CSP is switched off"
      item is answered by D1.

- [x] **AUDIT-1 A2 · THE DEV SCREEN INFO TEXTS SAY WHAT SHIPS — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS), accepted by the owner on review/2026-10-12 the same day, and merged with it.** Each text
      read against `defaults.js` and the code that consumes the value, and corrected without
      stating a config value (the rule `check-tooltip-values` enforces): **A2-34** the Gap Leader
      Brake card said "SHIPPED OFF" while `gapBrakeEnabled` ships true — it says "SHIPPED ON".
      **A2-40** Phase-Split Bonuses called an area strength of 2.0 "full" and the shipped EARLY and
      POST "full"; the engine divides the phase strength by Race Plan Bonus Strength, so the
      shipped strengths give half — the note now explains the scale against that control and no
      longer claims a shipped level. **A2-41** the Frame Timing subtitle, the smoothing control's
      info text and its "very stable camera" read-out said the smoothing moves the camera; the
      camera is fed the raw frame time and the smoothing reaches the track effects only — all
      three now say so. **A2-42** the comeback card said the Race Plan needs an open track of at
      least 60 s; the gate is the race's duration against Race Plan min duration, on every track —
      the card now says that and points at the control. **A2-43** the Speed Brake subtitle
      promised controls for how close, how directly behind and how strongly; the card has one, the
      open-track warm-up, and now says so. Left: the matching comments inside `defaults.js` are in
      the measured-stamp closure and are in the held-back patch (row "AUDIT-1 B · comment fixes
      held back" above). The row as it stood: *"A2 · Dev Screen info texts that contradict the
      shipped settings — "shipped OFF" for settings now ON, the camera-lerp help text, the
      race-plan duration (A2-34, -40, -41, -42, -43)."*

- [x] **AUDIT-1 A3-19 · THE THREE GERMAN ALERTS ARE ENGLISH — CLOSED 2026-10-12 (AUDIT-1 DECISIONS),
      accepted by the owner on review/2026-10-12 the same day, and merged with it.** Deleting a default
      record now says *"A default brand cannot be deleted. Remove its default status first."* (and
      the same for a default group and a default track) in BrandingProfiles, PlayerGroupsManager
      and TrackManager. Their three test files assert the English text, and their German test
      names and comments are English too. All six files left `check-language-closed`'s allowlist
      (27 files with German → 21; the guard passes, and its test's frozen record keeps the paths,
      which is that list's rule). The row as it stood: *"A3-19 · three German alerts users see
      (BrandingProfiles, PlayerGroupsManager, TrackManager), frozen by the language allowlist."*

- [x] **AUDIT-1 A8-03 · THE SETUP SCREEN FITS A 390 PX PHONE — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS), accepted by the owner on review/2026-10-12 the same day, and merged with it.** The cause:
      the header's branding dropdown is a flex item, and a flex item never shrinks below its content
      by default — for a `<select>` that is its longest option ("Seasonal Entertainment"). Logo,
      dropdown and gear needed 361 px inside a header with 2rem padding on each side, and the gear
      ended at 393 px. The fix: the dropdown may shrink (`minWidth: 0`); at 390 px it is 137 px wide
      instead of 172 px and still shows "Branding: None" whole; at 768 px and on a desktop nothing
      moves. The audit's tool now reports no overflow at 390, 768 or desktop width. The row as it
      stood: *"A8-03 · the setup screen is 3 px wider than a 390 px phone."*

- [x] **AUDIT-1 A8-01 and A8-02 · DEV SCREEN AND TRACK EDITOR ACCESSIBILITY — CLOSED 2026-10-12
      (AUDIT-1 DECISIONS), accepted by the owner on review/2026-10-12 the same day, and merged with it.**
      Contrast: the active View toggle's red is darkened 5% in that one rule (`#e63946` → `#db3643`,
      white text 4.2:1 → 4.5:1; the shared `--color-primary` is unchanged, because it colours every
      primary button); the Reset buttons lose their 0.7 fade and show the full muted grey (3.1:1 →
      4.9:1 on a card). Names: the ten number fields carry their visible label as `aria-label`, and
      the editor's two dropdowns are "Track lights style" and "Load track". axe 4.10.2 now reports 0
      rules on `/dev` (its first chapter, which is what the audit's tool sees) and on
      `/track-editor`; pinned by `DevScreen.a11yNames.test.jsx` and the Track Lights test. **Not in
      the audit's view and left as found:** the other six chapters still carry contrast and label
      findings of the same kinds (the shared primary button among them). The rows as they stood:
      *"A8-01 · Dev Screen accessibility: colour contrast fails on the active tier toggle and the
      reset buttons (19 nodes) and 10 numeric inputs have no label (axe 4.10.2)"* and *"A8-02 ·
      Track Editor: two `<select>` elements without an accessible name."*
- [x] **AUDIT-1 A2-50 · invariant 3 reads the finish band with the normalised lateral — CLOSED
      2026-10-12 (branch `chore/audit-1-decisions-repo`).** `client/src/modules/viewerProbe.js`
      invariant 3 now calls `getPosition(tAt, k / 40 - 0.5)`, as the file's own rule at `bandPct`
      says, instead of multiplying by `trackWidthPx`. A new test,
      `client/src/modules/viewerProbe.invariant3.test.js`, puts the finish band off screen on a
      corridor 200 px wide and expects a `3-line` event; with the old line restored it fails
      (`byInvariant['3-line']` undefined), with the fix it passes. **Re-measured on the standard
      cases** (`viewer-invariants --gate`: city-circuit and space-sprint, seed 9, shipped arm), before
      and after the fix: **0 violations of every invariant in both runs** — 1-course, 2-leader,
      3-line, 4-widthstep, 4-panstep, 5-tootight, 5-toowide, 6-leaderedge all 0; the acceptance sheet
      identical (items 2 and 9 ACC on city-circuit, band min/median 100/100 and 70.7/100). So on these
      two races the fix changes no verdict: the band is genuinely in shot through the window. ★ Both
      runs needed a scratch change to the harness, because run as shipped it records no frames at all
      — its own PART ONE row. `viewerProbe.js` is in the engine hull by `engine-reach`, so `verify`
      will run the world fingerprint for it; the probe only reads a frame and returns nothing to the
      race, and it is off unless `?viewerprobe=1` and the test-aids switch are both on. The row as it
      stood: **`viewerProbe.js:414` passes world pixels where a normalised value belongs** (the file's
      own rule), so invariant 3 is too lenient. *(verify: the probe's invariant-3 call uses the
      normalised band, re-measured)*

- [x] **AUDIT-1 A4-02 · the two Dev Screen chapter walks have headroom — CLOSED 2026-10-12 (branch
      `chore/audit-1-decisions-repo`).** `devScreenChapters.guard.test.jsx` and
      `.savedSettings.test.jsx` pass `CHAPTER_WALK_TIMEOUT_MS = 60_000` to their `beforeAll`, with a
      comment saying why; vitest's other limits are untouched, so a hung walk still fails. Measured:
      unloaded the files take ~4.6 s each; under load — the full client suite with coverage
      (`npm run test:coverage`) running beside a browser sweep (`viewer-invariants`, a build, two
      servers and Chromium) — they took **20.2 s and 15.2 s and passed**, where the old 10 s hook
      limit would have failed them. Sabotage: the limit set to 2 s turned the guard file red ("Hook
      timed out in 2000ms"); restored, green. ★ **Noticed in that same loaded run, not changed:**
      `src/modules/sim-fairness.test.js` › *computeFairnessStats over 10 races* timed out at vitest's
      5 s test limit (7.8 s) — the same load-sensitivity in a third file; the other 5,070 tests passed.
      The row as it stood: **two Dev Screen test files run ~9.5 s against a 10 s `beforeAll` limit**
      and time out under load (twice during the audit). *(verify: `client-suite` green in a `verify`
      run with a parallel `docker build`)*

- [x] **AUDIT-1 — eight rows decided 2026-10-12: left as is.** Each reason in one line, from the row's
      own text; each row as it stood follows its reason.
      - **A5M-12 · no write quota** — decided 2026-10-12: left as is; every writer is a signed-in
        account the operator created, so a quota would guard against the operator's own people. *(As
        it stood: any signed-in user can store unlimited races, tracks and 10 MB images; proposal:
        per-user write limits or a disk alarm.)*
      - **A5M-14 · tracks, brands, racers and player groups are not team-scoped** — decided
        2026-10-12: left as is, as decided 2026-10-01 — the tenancy boundary is not built, organizers
        on one installation share these records and only races are scoped per team. *(As it stood:
        any operator edits any team's records, `docs/API.md:294`.)*
      - **A5M-16 · no per-account sign-in counter** — decided 2026-10-12: left as is; a lockout risk
        for real users outweighs it, and the per-IP limiter stays. *(As it stood: the limiter keys
        on the IP only, `rateLimit.js:16`; it can lock out a real user.)*
      - **A6-06 · licensing note** — decided 2026-10-12: left as is; the combination is permitted,
        and the store is kept. *(As it stood: the project is AGPL-3.0-or-later and
        `better-sqlite3-session-store` is GPL-3.0-only; the "-only" pins the shipped image's combined
        work to version 3.)*
      - **A12 · retention** — decided 2026-10-12: left as is; stored races are kept for ever as
        decided 2026-10-08 (one exception since 2026-12-07: a race of a test round in website mode, deleted
        with its test round by an admin — WEBSITE-CONTRACT-2), and backup archives are the operator's to prune (the VPS install, merged to `master` on 2026-11-11,
        keeps 14 days). *(As it stood: player names are stored forever in `races.sqlite`, immutable rows
        with no delete route, and backup archives are never pruned.)*
      - **A9-01 · one 1,007 KB JavaScript chunk** — decided 2026-10-12: left as is; code splitting
        changes how the app loads, and the size is a build warning, not a failure. *(As it stood: 295 KB
        gzipped; verify was `npm run build` printing no chunk over 500 KB.)*
      - **A3-22 · CLAUDE.md's closing inventory** — decided 2026-10-12: left as is; CLAUDE.md
        forbids editing that list, and the stale entry is recorded here and in the audit.
        *(As it stood: the inventory names two FINISH-PAIR-1 quotations in `docs/fingerprints.json`,
        which carries none.)*
      - **A6-03 · about 200 MB of old measurement blobs in history** — decided 2026-10-12: left as
        is; shrinking it rewrites every SHA, and every tag, stamp and register line names one.
        *(As it stood: verify was a decision.)*

- [x] **AUDIT-1 A3-25 · every un-struck item in OPEN.md §2-§5 is struck or backed by a row — CLOSED
      2026-10-12 (branch `chore/audit-1-decisions-repo`).** Item by item, checked at the tree:
      **§2** *Pause and resume* — still unbuilt → a new PART ONE row. **§3.1** *the verification
      sittings* — still unperformed → a new PART ONE row; its address `docs/BACKLOG.md:1743` (which
      is *Re-apply --jobs parallelism*, A3-27) corrected to the `V-1`…`V-9` entries. **§3.2** *the
      0.75 decisive phase* — struck: superseded on 2026-10-02, when SHIP-OWNER-COSMETIC-1 shipped the
      owner's own camera settings (`062f5bb2`) and `outcomePhaseThreshold` went 0.75 → 0.65.
      **§3.3** *`archive/front-group`* — struck: built and retired, superseded by CONTENDER-ZOOM-1
      (TAGS.md, DEAD-ENDS.md §N); nothing is owed. **§4** *the flaky editor test* — still open by its
      own rule → a new PART ONE row with the larger N (0 in 82). **§4** *4 solo breakaways and 9
      pairs* — struck: closed by the owner's two decisions of 2026-09-24 (rows in this part).
      **§5** *Going online* — backed by the GOING ONLINE row. **§5** *HTTPS is not arranged* —
      struck: the same subject as GOING ONLINE, and its "sign-in stops working" claim is the one
      corrected there (A3-26). **§5** *`deploy.yml.disabled`* — struck: closed 2026-09-25
      (TRUTH-UP-1, a row in this part). A3-24 (the title date) already agreed with the header.
      The row as it stood: **OPEN.md §2-§5 still show un-struck items** no row backs ("Pause and
      resume", "HTTPS is not arranged", …). *(verify: each item either struck or backed by a PART ONE
      row)*

- [x] **AUDIT-1 B · the rest left on purpose — CLOSED 2026-10-12, item by item (branch
      `chore/audit-1-decisions-repo`).** The fate of each:
      - **The German words — fixed.** The report table heading in `scripts/sim/observers/report.mjs`
        ("#### A — Band fidelity"), the log line in `scripts/sim-fairness.mjs` ("Report → …"), the
        comment in `DynamicsTuningSection.jsx` ("option B"), and `raceGovernor.js`'s comments
        ("guardrail", with the held-back comment fixes). The same word in two test descriptions and in
        `docs/RACE-ACTION.md` §6 went with them. Neither the heading nor the log line feeds anything
        fingerprinted: the world fingerprint hashes `fairness-data.json`'s `rawData`, not the Markdown
        report or the console. **Left:** the `RangeError` message in `raceGovernor.js`
        (`assertNaturalnessFloor`) still says "leitplanke" — it is a string in the engine hull, so
        changing it is a code change, not a comment fix; and the German identifiers `sollBereich` /
        `bereichBounds`, which are data keys in the sim's output and are named as such in
        `check-language-closed`'s own header.
      - **A2-25, A2-26 — left:** variables holding seconds named "Ms" in engine-hull scripts; a rename
        there is a code change.
      - **A2-60 — left:** its unquoted items cannot be located without the group-B notes.
      - **A2-04, A2-05 — left:** the header conventions of `scripts/` and of tests are conventions of
        their own.
      - **A3-20 — left:** `check-language-closed`'s declared scope decides when `verify` selects it, so
        widening the declaration is a routing change, not a cleanup.
      - **A3-24, A3-26, A3-27 — handed to A3-25 and settled there:** the OPEN.md title date already
        agrees with its header (2026-10-09); the stale HTTPS line and the Phase V address are dealt
        with in the A3-25 pass over OPEN.md §2-§5.
      The row as it stood: **the rest left on purpose** — A2-25/-26, A2-60, A2-04/-05, A3-20,
      A3-24/-26/-27, and single German words the language guard cannot see (a report table heading,
      a log line, two comments). *(verify: each item closed or struck with a reason)*

- [x] **AUDIT-1 A4-03 · the seven cwd-relative tests resolve from their own file — CLOSED 2026-10-12
      (branch `chore/audit-1-decisions-repo`).** `buildIdentityReason`, `buildIdentitySource`,
      `buildIdentityWorktree`, `chaseWiring`, `nameLimits`, `api` and `labelBoxGeometry` now build
      every path from `import.meta.url` (`fileURLToPath(new URL(…))`, or `dirname` of it) instead of
      `process.cwd()`. Two of them carried a comment saying `import.meta.url` is not a `file:` URL
      under vitest; that is no longer true (seventeen other test files already resolve that way), and
      the comments are replaced. Before: from the repository root, `vitest run --root client` on the
      seven failed 6 of 7 files (5 tests red, 16 skipped, one worker timeout). After: 7 of 7 files,
      53 of 53 tests green from the root, and the same from `client/`. The row as it stood: **seven
      tests read source files relative to the working directory** and fail unless run from
      `client/`. *(verify: `npx vitest run --root client` from the repository root passes)*

- [x] **AUDIT-1 B · the comment fixes held back by the measured-stamp guard — APPLIED AND RE-STAMPED
      AS UNCHANGED, 2026-10-12 (decided that day: re-stamp, do not re-measure; branch
      `chore/audit-1-decisions-repo`).** `git apply --check` passed on master and the patch
      [reports/release/AUDIT-1/b-stamp-blocked.patch](../reports/release/AUDIT-1/b-stamp-blocked.patch)
      (17 files) was applied as it stood. In the same commit: the German word in
      `client/src/modules/raceGovernor.js` (four comments: "guardrail"), and **139 `file:line`
      citations** in living documents and code comments that the edits shifted, rewritten through the
      diff's own line map (a citation that was right stays right; dated records — `reports/`, the
      archive, the morning sheet, the tag register and this part — keep their numbers). One shifted
      citation was left on purpose: `GovernorDiagHUD.jsx` cites `heroCurveGenerator.js:722` (now
      `:724`), but the file is in the engine hull and the inertness predicate cannot read JSX, so
      touching it would make `engine-reach` call the diff race-changing. ★ **The proof that nothing
      executable moved:** all 38 changed JavaScript files have the identical token stream and the
      identical line breaks between tokens before and after, by `scripts/lib/inertChange.mjs`'s own
      predicate (acorn), which was shown to fire on a one-token change; `engine-reach --check` over
      the diff reports none of its 49 paths able to change the race (21 in the hull, all inert). The
      `tracking-lag` and `straggler-truth` stamps were then re-stamped with a dated note beside each
      ([CAMERA_DIRECTOR.md](CAMERA_DIRECTOR.md), [ENDING-PHASES.md](ENDING-PHASES.md)); their
      numbers are the 2026-10-06 runs. The row as it stood: **comment fixes held back by the
      measured-stamp guard — his word.** About 40 of the audit's comment corrections are in files
      inside the import closure of `scripts/tracking-lag.mjs` and `scripts/straggler-truth.mjs`;
      re-stamping was refused by that session's permission check on 2026-10-09. Choose: re-measure the
      two stamps after applying it, or re-stamp them as unchanged because the edits are comments only.
      *(verify: `git apply --check` the patch, then `node scripts/check-measured-stamps.mjs` reports 0
      stale)*

- [x] **AUDIT-1 A7-02 · the source-install floor is Node 22 — CLOSED 2026-10-12 (AUDIT-1 decisions,
      branch `chore/audit-1-decisions-repo`).** `engines.node` reads `>=22` in `package.json`,
      `client/package.json` and `server/package.json`; each lockfile's root entry moved with it and
      nothing else in the lockfiles changed. `README.md`, `docs/SETUP.md`, `docs/DEPLOYMENT.md` and
      `docs/DEPLOY-NOTES.md` say Node 22. ★ **It is held now, not only written:**
      `scripts/runtime-node.test.mjs` asserts that all three manifests declare exactly `>=FLOOR`
      (its existing `FLOOR = 22`), and it names the manifests in the form `dataReach` recognises, so
      a manifest change selects the script suite (sabotaged once: `server/package.json` back to
      `>=20` turned it red, restored green). The row as it stood: **the source-install floor still
      says Node 20**, which ended 2026-04-30; the image and CI run 24 since `c2530f29`.
      *(verify: `engines` reads `>=22` in all three manifests)*

- [x] **AUDIT-1 A5T-06 · master is protected against force-push and deletion — CLOSED 2026-10-12
      (AUDIT-1 decisions).** A repository ruleset was created that day with `gh api`: id
      **24917406**, "master: no force-push, no deletion", enforcement **active**, target
      `refs/heads/master`, rules `non_fast_forward` and `deletion`, **no bypass actors**. It has no
      pull-request or review rule, so ordinary pushes to master keep working.
      `gh api repos/weudlll-cyber/seasonal-race-claude/rulesets` answered `[]` before. The row as it
      stood: **master is unprotected** — no branch protection, no ruleset. Proposal: forbid
      force-push and deletion. *(verify: `gh api repos/weudlll-cyber/seasonal-race-claude/rulesets`
      is not `[]`)*
- [x] **AUDIT-1 A5T-08 · "require SHA pinning" for Actions is on — CLOSED 2026-10-12 (AUDIT-1
      decisions).** Switched on that day with `gh api`: `gh api …/actions/permissions` answers
      `{"enabled":true,"allowed_actions":"all","sha_pinning_required":true}` (it was `false`). Every
      workflow already pinned its actions to commits since `c369ea81`, so nothing had to change in
      them. The row as it stood: **the "require SHA pinning" Actions setting is off**; every
      workflow pins anyway since `c369ea81`. *(verify: `gh api …/actions/permissions` shows
      `"sha_pinning_required": true`)*

- [x] **AUDIT-1 A5T-07 · Dependabot alerts, private vulnerability reporting and a SECURITY.md —
      CLOSED 2026-10-12 (AUDIT-1 decisions).** The two repository settings were switched on that day
      with `gh api`: `gh api -i …/vulnerability-alerts` answers **204** (it answered 404
      "Vulnerability alerts are disabled." before), and `gh api …/private-vulnerability-reporting`
      answers `{"enabled":true}` (it was `false`). [SECURITY.md](../SECURITY.md) is new at the
      repository root (branch `chore/audit-1-decisions-repo`): reports go privately through GitHub's
      "Report a vulnerability" on the Security tab; the scope is the server, the client, the shipped
      image and compose file, and the repository's own scripts; only the newest release gets fixes.
      It is linked from `README.md` and `docs/OPERATOR-GUIDE.md` §5, and registered in the root
      document lists of `check-doc-links` and `check-measured-stamps`. ★ **The contact e-mail address
      is not in it yet** — it follows the domain, and is its own PART ONE row. The row as it stood:
      **Dependabot alerts, private vulnerability reporting and a SECURITY.md are all absent.**
      *(verify: `gh api …/vulnerability-alerts` answers 204; a SECURITY.md names a contact)*

- [x] **AUDIT-1 A5T-02 · root `sharp` lifted to 0.35 — CLOSED 2026-10-12 (AUDIT-1 decisions,
      branch `chore/audit-1-decisions-repo`).** The root dev dependency moved from `^0.34.5` to
      `^0.35.5` (installed 0.35.5); `npm audit --prefix .` now reports `found 0 vulnerabilities`.
      Both scripts that import it still run: `scripts/audit-sprite-crops.mjs` read every shipped sheet
      and printed its table, and `scripts/gen-snowmobile-sprite.mjs` (copied into a scratch tree,
      since its source sheet `snowboard-ride.png` is no longer in the repository) resized a
      synthetic 16-frame sample into the expected 3072×192 sheet. Nothing shipped changes: neither
      script is in the image. The row as it stood: **root `sharp` has a high advisory** fixable only
      by 0.34 → 0.35 (a major); it is used by two sprite-generation scripts and never shipped.
      *(verify: `npm audit --prefix .` reports 0 high)*
- [x] **AUDIT-1 A5M-13 · records accept any field and any number — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS):** the owner's decision of 2026-10-12, built on `fix/audit-1-decisions-server`.
      Allow-lists `TRACK_FIELDS`, `RACER_FIELDS`, `BRAND_FIELDS`, `GROUP_FIELDS` beside each route,
      derived from every field the client sends (Track Editor, Track Manager, Racer Editor, branding
      profiles, player-groups manager and its localStorage migration), every seed key, the server's
      own fields and legacy names; number bounds at least as wide as the editors and seeds
      (`TRACK_NUMBER_BOUNDS`, `RACER_NUMBER_BOUNDS`; brands were already bounded; every number
      inside a track effect within ±480000). Unknown field or out-of-range number → 400 with a
      plain-English message. The rule for doubt is built into the shared
      `server/utils/recordFields.js`: on an update a key the stored record already has, and a number
      equal to the stored one, always pass. Nothing is checked on read. Test:
      `server/src/routes/recordFields.test.js` — all 12 seed records and editor-shaped fixtures at
      the editors' limits round-trip through PUT unchanged; `PUT /api/tracks/<id>` with `worldWidth:
      1e9` → 400 `worldWidth must be a number from 1 to 10000`. Sabotage (no field ever unknown): 4
      red. The row as it stood: **AUDIT-1 A5M-13 · records accept any field and any number.**
      `tracks.js:504` stores every extra body field; `racers.js:93` checks no ranges. Proposal: an
      allow-list and the editors' own bounds. *(verify: `PUT /api/tracks/x` with `worldWidth: 1e9`
      refused 400)*

- [x] **AUDIT-1 A2-14 · `defaultWinners: 3` is still written — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS):** the owner's decision of 2026-10-12, built on `fix/audit-1-decisions-server`, and
      narrower than the row's proposal on purpose: `POST /api/tracks` no longer writes
      `defaultWinners` (`server/src/routes/tracks.js`), but the 10 seed records are left
      byte-identical — removing it there would redeliver them to every installation
      (`check-seed-versions` passes unchanged) — so the row's `grep -r defaultWinners server/` will
      still find the seeds. A stored track that has the field keeps loading and keeps it on every
      re-save, and it stays accepted in a body (item A5M-13's allow-list). Test:
      `server/src/routes/tracksDefaultWinners.test.js` — sabotage (the default put back) red:
      `expected {...} to not have property "defaultWinners"`. The row as it stood: **AUDIT-1 A2-14 ·
      `defaultWinners: 3` is still written** into every new track (`tracks.js:515`) and carried by
      the 10 seed records, though nothing reads it since 2026-10-06. Removing it changes the seed
      records. *(verify: `grep -r defaultWinners server/` finds nothing)*

- [x] **AUDIT-1 A10-02 · a held lock blocks the whole server — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS):** the owner's decision of 2026-10-12, built on `fix/audit-1-decisions-server`.
      `RA_RACES_WAL` (`1`/`true` on, unset/`0`/`false` off, anything else refuses to start):
      `resolveRacesWal` and `applyJournalMode` in `server/src/races/raceStore.js`;
      `createRaceStore(path, { wal })`. Off is today's behaviour exactly (on a rollback-journal file
      only `journal_mode` is read); turning it off again switches a WAL file back at the next open.
      The backup is unchanged — SQLite's online backup API reads through the WAL and side files are
      never archived; `scripts/backup.test.mjs` round-trips 25 rows that existed only in the `-wal`
      file (sabotage, a plain file copy instead of `.backup()`: red, `SQLITE_ERROR`). Server test
      `server/src/races/raceStoreWal.test.js`: with WAL a save goes through under a held READ
      transaction (sabotage, WAL never set: red, `expected 'delete' to be 'wal'`). `a10-store.mjs`
      gained the read-lock case (what a backup holds) and with `RA_RACES_WAL=1` prints
      `journal_mode: wal` and `read lock: the save went through while another connection held a READ
      transaction (21 ms)`; without it the same save failed after 5840 ms. The row as it stood:
      **AUDIT-1 A10-02 · a held lock blocks the whole server.** The race store runs a rollback
      journal with a 5 s busy timeout; while another connection (a backup) holds it, a save blocks
      the event loop 6.9 s and fails. WAL mode would end most of it but changes the files on disk,
      and his live data folder is in OneDrive. *(verify: `node
      reports/release/AUDIT-1/tools/a10-store.mjs <clone>` prints `journal_mode: wal` and a save
      under a held read lock succeeds)*

- [x] **AUDIT-1 A10-07 · a damaged sessions file stops the server — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS):** the owner's decision of 2026-10-12, built on `fix/audit-1-decisions-server`.
      `openSessionDatabase` (`server/src/auth/session.js`) reads the schema on open; on
      `SQLITE_NOTADB` or `SQLITE_CORRUPT` it renames the file (and any `-wal`/`-shm`/`-journal`
      still beside it) to `sessions.sqlite.damaged-<UTC time>`, never deletes it, starts a fresh one
      and logs one line; everyone signs in again. Any other error (a lock, a permission) still stops
      the start. Test: `server/src/auth/sessionRecovery.test.js` — sabotage (no code counted as
      damage) turns two red with `SqliteError: file is not a database`. `a10-corrupt.mjs`, sessions
      scenario: `starts: yes`, health 200 ok, login 200. The row as it stood: **AUDIT-1 A10-07 · a
      damaged sessions file stops the server.** `SqliteError: file is not a database`, exit 1.
      Proposal: move it aside and start fresh (everyone signs in again). *(verify: `a10-corrupt.mjs`
      — "starts: yes" for the sessions scenario)*

- [x] **AUDIT-1 A10-05 · health says "ok" while nobody can sign in — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS):** the owner's decision of 2026-10-12, built on `fix/audit-1-decisions-server`.
      `GET /api/health` (handler now in `server/src/health.js`) answers 503 `{status: "error",
      timestamp, build, problems: [{store: "users", code, message}]}` when `users.json` cannot be
      read; the message is a fixed sentence and no file path reaches the public route. The healthy
      answer is unchanged key for key (200 `{status: "ok", timestamp, build}`), and a missing
      `users.json` (a fresh install) is healthy. Test: `server/src/health.test.js` — sabotage (the
      store read removed) turns the two damaged-store cases red: `expected 200 to be 503`.
      `a10-corrupt.mjs` now counts a 503 answer as "started" (it read only `ok` before) and prints
      for the users scenario: `starts: yes`, `health: 503 application/json {"status":"error",...`,
      login 500. The row as it stood: **AUDIT-1 A10-05 · health says "ok" while nobody can sign
      in.** With `users.json` damaged the server starts and `/api/health` answers ok. The VPS update
      and rollback read health, so what it reports is a decision. *(verify: `a10-corrupt.mjs` —
      health is not ok with a damaged store)*

- [x] **AUDIT-1 A4-04 · the race-source migration has no test — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS):** built on `fix/audit-1-decisions-server`.
      `server/src/races/migrateRaceSource.test.js` builds a realistic pre-RACE-SOURCE-1 database
      from fixtures (12 races of two teams through the real store, shared rosters and racer types,
      the index and the immutability triggers, then the column dropped), migrates a COPY twice: the
      first run adds the column and keeps every row (all legacy rows NULL, read as unmarked); the
      second reports `skipped` and changes nothing — the same rows, the same schema and the same
      SHA-256 of the file. Also: a dry run writes nothing, a missing file creates nothing, and the
      migrated rows stay immutable. Sabotage: the `hasRaceSourceColumn` guard removed — the second
      run throws `duplicate column name: race_source`. The row as it stood: **AUDIT-1 A4-04 · the
      race-source migration has no test** (`migrateRaceSource.js`, 0 % covered; it already ran on
      his database). *(verify: a test that runs it twice on a copy)*

- [x] **AUDIT-1 A5M-15 · the only password rule is "not blank" — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS):** the owner's decision of 2026-10-12, built on `fix/audit-1-decisions-server`. A
      new password needs at least `PASSWORD_MIN_LENGTH` = 10 characters (counted as characters, not
      UTF-16 units). One constant and one check, `assertNewPassword` in
      `server/src/auth/usersStore.js`, which every new password passes through: first-admin setup
      (checked before the marker is taken), `POST /api/users`, `PUT /api/users/:id`, `POST
      /api/auth/change-password` and `scripts/recover-admin.mjs`. The refusal is 400 `Password must
      be at least 10 characters long`. Sign-in never checks it, so older shorter passwords keep
      working. The installer's 10 lives in `deploy/install.sh` on `feat/vps-install`, named beside
      the constant. The client has no length check of its own, so nothing there was aligned; it
      shows the server's message. Test: `server/src/auth/passwordMinLength.test.js` (all four
      routes, and a pre-rule 3-character password still signing in); the short password literals of eight
      test files were lengthened. The row as it stood: **AUDIT-1 A5M-15 · the only password rule is
      "not blank".** `usersStore.js:65`; the installer asks for 10 characters. *(verify: `POST
      /api/users` with a 3-character password refused 400)*

- [x] **AUDIT-1 A5M-07 · trusting the proxy by `NODE_ENV` alone — CLOSED 2026-10-12 (AUDIT-1
      DECISIONS):** the owner's decision of 2026-10-12, built on `fix/audit-1-decisions-server`.
      `RA_TRUST_PROXY` is the number of trusted proxy hops (`0` = none); one home,
      `server/src/trustProxy.js` (`resolveTrustProxy`, `applyTrustProxy`, `trustProxyNotice`),
      applied in `createApp` and judged before anything listens in `index.js` — set but not a whole
      number refuses to start, like `RA_BIND_ADDRESS`. Unset keeps the old rule exactly (one hop
      when `NODE_ENV=production`, none otherwise) and logs one startup line recommending the
      setting. Documented in ENVIRONMENT.md, DEPLOYMENT.md (the Caddy example sets
      `RA_TRUST_PROXY=1`) and OPERATOR-GUIDE.md. Test: `server/src/trustProxy.test.js` — with
      `NODE_ENV=production` and `RA_TRUST_PROXY=0` a forged `X-Forwarded-For` is not `req.ip`.
      Setting it on the VPS stack is that branch's work. The row as it stood: **AUDIT-1 A5M-07 ·
      trusting the proxy by `NODE_ENV` alone.** `server/src/app.js:34` trusts one proxy hop whenever
      `NODE_ENV=production`; on a source install with the port reachable directly, `X-Forwarded-For`
      then picks the rate-limiter key. Not reachable in the VPS stack. Proposal: an explicit
      `RA_TRUST_PROXY` setting. *(verify: `curl -H "X-Forwarded-For: 1.2.3.4"` eleven failed logins
      against a directly exposed production-mode install — refused only after the fix)*

- [x] ★ **SERVER — TWO DEFECTS FOUND DOCUMENTING THE API — CLOSED 2026-10-06 (SERVER-DEFECTS-1):
      BOTH FIXED AND MERGED.** (1) An `async` route whose unexpected error used to escape now answers
      `500 { error: 'internal error' }`, logs the error with its route, and the server keeps running —
      one shared helper, `server/utils/asyncRoute.js`, on the verify route and on the two auth routes
      with the same exposure (`POST /api/auth/login` and `/change-password`, whose store reads sat
      outside any `try`). No global `unhandledRejection` handler was added: every async route is
      covered at the route. (2) A race's client id is looked up WITHIN THE TEAM, in the route's retry
      check and in the store's own; another team's id is not recognised and the race is stored as
      usual. The id is unique per team in the table (`UNIQUE (team_normalized, client_race_id)`); an
      existing database is rebuilt by the migration `client-id-per-team-1`
      (`server/src/races/migrateClientIdPerTeam.js`, every row and the immutability trigger kept).
      Tests: a verify whose replay throws answers 500 and the next request succeeds
      (`server/src/routes/racesVerify.test.js`); team A's id is not recognised for team B and still
      is for A, and the migration rebuilds an old database (`racesClientIdScope.test.js`). The row
      as it stood: ****SERVER — TWO DEFECTS FOUND DOCUMENTING THE API — opened 2026-10-06 (TIDY-C-3).** Neither
      is changed yet; both are written down in [API.md](API.md) where the route is.
      (1) **`POST /api/races/:shortKey/verify` can stop the server.** Any error other than a refusal
      is rethrown from an `async` handler (`server/src/routes/races.js:275`); Express 4 does not catch
      a rejected promise, the app has no error middleware and no `unhandledRejection` handler, so under
      Node's default the process exits. Admin-only — a malformed track file read during a verify is
      enough. (2) **The stored-race duplicate check is not team-scoped.** `getRaceByClientId`
      (`server/src/races/raceStore.js:500`) looks a `clientRaceId` up across every team, so
      `POST /api/races` with another team's id answers 200 with that race's `id` and `shortKey` — the
      one place where a team can learn of another team's race. The ids are random, so it is hard to
      reach. **verify:** a test that a verify whose replay throws answers 500 and the server keeps
      running; a test that a `clientRaceId` stored by one team is not recognised for another.

- [x] **C — THE TIDY LIST — CLOSED 2026-10-06 (TIDY-C-3), with its last three items done and two
      remainders closed with it for the reasons below.**
      ★ **The undocumented routes:** [API.md](API.md) now documents **all 63** routes, re-counted from
      source (53 on the nine routers, 9 promote/export sub-routes, `/api/health`) — not 59: four were
      added after the 2026-09-27 count. Each says who may call it, the request, the response and every
      error, with `file:line`. No guard for API.md existed and none was built. Documenting them found
      two defects, recorded as their own row in PART ONE (*SERVER — two defects found documenting the
      API*), not changed here.
      ★ **The unimported exports:** re-derived from source — **15**, not 8 (seven new since
      2026-09-27). Four are named by a document as deliberate seams and keep their `export` with a
      one-line pointer (`runRaceHeadless` → HULL-FIX-1; `RACE_SOURCE_COLUMN`, `hasRaceSourceColumn`,
      `RACE_SOURCES` → DELIVERY-CLEAN-1 §5.3). Ten are used only in their own file and lose the
      `export` keyword (`pruneStoredAutoScaleConfig`, `rateForLeg`, `PERIOD_MAX_DAYS`, `placesOf`,
      overlayGeometry's `CANVAS_H`, `compareEvaluationRows`, `POINTS_LADDER_MAX`,
      `EVALUATION_MAX_DAYS`, `API_PREFIX`, `CLIENT_DIST`). One, `_resetDeliveryForTests`, was called
      by nothing and is removed. The verdicts, one by one, are in
      [MORNING-2026-10-06](../reports/night/MORNING-2026-10-06.md).
      ★ **`minTargetScreenPx`:** still two settings under one stored name — the auto-scale card's
      value for every racer type (`autoSpriteScale.js`) and each type's own floor (`racer-types/
      index.js` `TUNABLE_FIELDS`). **The name stays because a rename would touch every saved config.**
      The comments at both places and both Dev Screen info texts now say which one each is — and that
      neither changes the race picture any more: both feed only the racer editor, and the floor the
      race draws with is `minDrawnFrameFrac` ("Minimum racer size (% of frame)").
      ★ **Closed with the row, not built:** the vitest upgrade (CI installs from the lockfile, so
      nothing is broken; one `npm install` on a machine where it upgrades still does it) and the
      small-screen breakpoints (a question about phone use that has not been asked; it costs nothing
      today). Both stay readable below. The row as it stood:
      ****C — the tidy list, none of it costing anything today.** ~~No `npm run backup` entry in any of
      the three manifests (§8.4)~~ — ★ **CLOSED 2026-10-01 (RELEASE-BASICS-1 (b)):** `npm run backup`
      in the root manifest, target from `RA_BACKUP_DIR` · ~~★ **NEW 2026-10-01:** `npm run data:export`
      reads a fixed `server/data` (`scripts/data-export.mjs:45`) and ignores `RA_DATA_DIR`, so on an
      install laid out as [DEPLOYMENT.md](DEPLOYMENT.md) says it measures the wrong directory — the
      documents now say not to use it there~~ — ★ **CLOSED 2026-10-02 (DATA-EXPORT-DATADIR-1):** reads
      `RA_DATA_DIR` through `resolveDataRoot`; the warnings are gone · ~~65 scripts named by no invoker searched (§1.2)~~ — ★ **RE-PROVEN 2026-09-27 (DC2 arc 3) and
      the 65 needs reading carefully: it is right for "top-level scripts named by no invoker", but
      ~29 of them are DISCOVERED BY CONVENTION rather than named — `*.test.mjs` via
      `scriptTestFiles()` (`verify.mjs:650`) and the top-level `check-*.mjs` guards via the
      registry's naming convention. Genuinely reached by nothing: 89 tree-wide (36 top level,
      53 in the declared hand-run `scripts/diag/`). 4 spent one-offs removed; the rest kept with
      a reason each** · ~~19 of 39
      top-level documents carry no OWNS line, which caps the document-overlap check at half the
      corpus (§1.1)~~ — ★ **RESOLVED 2026-09-27 (DC2 arc 2), and the finding was itself wrong: 19
      counted the literal string `**Owns:**`, while 37 of 39 already declared their reason in three
      different wordings. Normalised; 39 of 40 now carry a canonical line, `CLAUDE.md` excluded
      deliberately.** · ~~`framingRule.js:207,427,479` defaults `innerFramePct` to 1 where the shipped
      config is 0.7, harmless while every caller passes it~~ — ★ **CLOSED 2026-10-02 (TIDY-C-1):**
      the three defaults now read `DEFAULT_INNER_FRAME_PCT` (`framingConfig.js`, which reads
      `targetInnerFramePct` from `defaults.js`), the same constant the director falls back to;
      every caller still passes the value, and `check-fingerprints --mint` verified all four roles
      unchanged · ~~`Dockerfile:22,33` pins a floating tag rather than a digest~~ — ★ **CLOSED
      2026-10-02 (TIDY-C-1), ordered by the owner that day:** both `FROM` lines pin `node:20-alpine`
      by its multi-arch index digest, with a comment saying a bump is manual; `check-image-starts`
      built and booted the pinned image · ~~the backup writes no checksum~~ — ★ **CLOSED 2026-10-02
      (TIDY-C-1):** `npm run backup` writes `<archive>.sha256` in `sha256sum` format, and
      `npm run status` FAILS the backup check when the newest archive's checksum file is missing or
      does not match · ~~the session cookie lives 30 days~~ — ★ **DECIDED 2026-10-04: 30 days stays.**
      ★ **Six more added 2026-09-27 by the late pieces:** ~~`@vitest/coverage-v8` is `^4.1.4` in the
      client and `^4.1.8` in the server (§6.6)~~ — ★ **CLOSED 2026-09-27 (DC3 piece 4):**
      the server declaration is now `^4.1.4`, so all four vitest declarations across both
      manifests are identical and `npm ls` reports no `invalid`. Both suites green on it
      (server 869, client 4778).
      ★★ **AND A DEVIATION FROM THE BRIEF, NAMED RATHER THAN HIDDEN.** It said to align to the
      HIGHER range and refresh the lockfiles. That was attempted first and **could not be
      verified on this machine: `npm install` reports success and does not materialise an
      upgrade.** With both manifests set to `^4.1.11` and both lockfiles refreshed, the disk
      stayed at client 4.1.5 / server 4.1.8 and `npm ls` said *invalid: "^4.1.11" from the root
      project* — with `node_modules` writable, so it is not a permission fault. Shipping a
      lockfile nobody here can install would have made CI the first to try it, and the piece's
      own condition was *confirm both suites still run*. The attempt was reverted in full.
      ★ The alignment taken instead achieves what the row asked — one declared range — and is
      provable now. **A lower floor costs nothing in practice: `npm ci` installs from the
      LOCKFILE, not the range, so CI keeps getting the pinned versions.** · `minTargetScreenPx` names two different settings
      in two stores, `autoSpriteScale.js:23` and `racer-types/index.js:239`, not renamed because a
      stored-key rename touches saved configs (§6.7) · ~~`label-bench-matrix.mjs:40` and `phys-bench-matrix.mjs:63` require `--master` on any machine
      but the one they were written on and say nothing when it fails~~ — ★★ **REFUTED
      2026-09-27 (DC3 piece 6), and it was my own claim.** They say so loudly:
      `label-bench-matrix.mjs:55` and `phys-bench-matrix.mjs:90` check the target is a RaceArena
      tree and print **`FAIL: --master=<path> is not a RaceArena tree.`** then `process.exit(2)`.
      Both were RUN with a bogus `--master` to prove it. The claim came from §7.2, which asserted
      it **without ever running them**. Closed as refuted, not done — there was nothing to build (§7.2) · ~~`client/e2e/` is outside `format:check`, which is
      `prettier --check src`, and `d355-smoke.spec.js` fails prettier today, pre-existing at master
      (§10 run 2)~~ — ★ **CLOSED 2026-10-04 (TIDY-C-2):** it was 19 files, not one; all formatted,
      and `format` / `format:check` now cover `src e2e`. Sabotaged once: an unformatted line in an e2e
      spec fails `format:check`. The browser gate passed on the reformatted specs · 8 exported symbols have no importer, never removed because an unimported
      export may be a seam, and three of the eight are the auditor's own from the day before
      (§5.3) · 46 of the 59 API routes are documented nowhere, which `API.md` now states correctly
      (§9.2).
      ★ **Also open, from DC3 piece 4:** the vitest pair could be moved to a newer 4.1.x, but
      **not from this machine** — `npm install` will not materialise an upgrade here (see the
      struck-through `@vitest/coverage-v8` item above). One `npm install` on a machine where
      that works, plus both suites, closes it.
      ★ **TIDY-C-2, 2026-10-04 — what is still open, and why each one STAYS:** ~~the 30-day session
      cookie~~ (decided 2026-10-04: it stays); `minTargetScreenPx` naming two settings (a rename touches saved configs, so
      it is a behaviour change, not a tidy); the 8 unimported exports (each may be a seam, which is a
      judgement); the 46 undocumented routes (documentation work, not one fix); the vitest upgrade
      (needs a machine where `npm install` upgrades); the breakpoints (a question about phone use). None
      is a defect with one obvious fix that he would not see.
      ★ **One more, 2026-09-27:** three screens carry a small-screen breakpoint —
      `RaceScreen/RaceScreen.css:476` (640px), `ResultScreen/ResultScreen.css:504` (768px),
      `RacerEditor/RacerEditor.module.css:49` (900px) — while the race picture is a fixed
      1280×720 field (`camera/projection.js:37-38`). **Whether phone use is a goal is
      unestablished**; the breakpoints and the fixed field are both facts and nothing in the
      repository reconciles them. Costs nothing today; recorded so the question has an address.

- [x] ★★ **`B-UX2` — THE DEV SCREEN'S REORGANISATION — CLOSED 2026-10-05 (DEVSCREEN-CHAPTERS-1):
      BUILT AND MERGED.** The Dev Screen is read by seven chapters — The race; Camera — start to
      ending; Look, labels and effects; Tracks, racers, brands and groups; History and evaluation;
      Diagnostics and verification; Accounts and system — plus a fixed sidebar: the view switch under
      the header (admins only), the chapters, then Back to Setup and Log out directly under the
      chapters. 348 controls, each placed exactly once and each with an info text. The chapter guard
      test (`devScreenChapters.guard.test.jsx`) renders the screen and holds every control to the
      design table (`design.json`): its place, its order, its info text, once. **On 2026-10-05 the
      owner looked at the rebuilt screen and accepted it; the sidebar placement of the view switch,
      Back to Setup and Log out was his decision of 2026-10-05.** The design and the build:
      [DEVSCREEN-CHAPTERS-1](../reports/evolution/DEVSCREEN-CHAPTERS-1.md). The row as it stood:
      ****`B-UX2` — THE DEV SCREEN'S REORGANISATION: COMMISSIONED BY THE OWNER, 2026-09-25.** It
      stops being a planned item waiting on a spec and becomes work he has asked for. **`B-UX3`, the
      detailed variable documentation, is FOLDED IN HERE** — the two entries had already said they
      belonged together ("the help screen can reference or embed the documentation"), and carrying
      them apart meant two rows for one subject.
      ★★ **2026-10-04 — THE OWNER DECIDED: the Dev Screen is rebuilt as PLAN D, chapters.** Everything
      that belongs together sits in one chapter, each chapter has a sensible order inside it, every
      control has a fitting info text, nothing is left out and there is no "top ten" view. The three
      candidate groupings A, B and C of DEVSCREEN-GROUPINGS-1 are **not taken**. The design is
      DEVSCREEN-CHAPTERS-1 (branch `feat/devscreen-chapters`); every stored key, default and tier stays.

      ★★ **THE AGREED NEXT STEP IS AN INVENTORY, and it is the only next step.** Before anything is
      moved, grouped, hidden or renamed, there is to be a written list of what the dev screen
      actually renders today — every section, every control, every value — verified against source.
      **Nothing can be reorganised that has not first been counted.**

      ★★ **A LAYOUT IS DELIBERATELY NOT DESIGNED HERE, and must not be.** No grouping, no ordering,
      no beginner/advanced split, no section names are decided in this row. The old entry's "planned"
      bullets below are kept as the record of what was once sketched, **not** as a design to build:
      what the reorganisation looks like is a question for after the inventory, and it is his.

      ★ **WHAT EXISTS OF THE INVENTORY ALREADY, and what it does not cover.**
      [DEVSCREEN-INVENTORY.md](DEVSCREEN-INVENTORY.md) is a real, source-verified inventory — but of
      **ONE SECTION ONLY.** Its own subtitle says so: *"the race-dynamics controls"*, rebuilt against
      `client/src/screens/DevScreen/sections/DynamicsTuningSection.jsx` as rendered. **There are 23
      non-test section files** under `client/src/screens/DevScreen/sections/` (counted 2026-09-25) —
      camera, sprite sizing, auto-scale, name tags, branding, player groups, racers, tracks, surface
      classes, users, system settings and the rest. **So the existing document is a model for the
      work, not a head start on most of it**, and reading it as coverage would understate the job by
      more than an order of magnitude.

      ★ **What the inventory should inherit from the one that exists**, because it already solved
      two problems: the durable identifiers are the **label + key + testId**, and **line numbers are
      deliberately not recorded** — an inventory pinned to line numbers is stale on the next commit.

      ★ **What this row does NOT claim:** that the dev screen is broken. It is not. The entry's
      original finding stands unchanged — the values are hard to place in context, and tooltips alone
      do not fix that — and the reorganisation answers that, not a defect.

      ★ **SEQUENCING.** The **PERIOD EVALUATION** row, commissioned the same day, needs controls of
      its own (the period, the points rule). They belong in the screen this row produces, so this
      row's inventory comes first.

      ★★ **THE INVENTORY IS TAKEN — DEVSCREEN-STOCKTAKE, 2026-09-25. The agreed next step is DONE and
      the row STAYS OPEN: the reorganisation itself is untouched, and no layout is designed.**
      [DEVSCREEN-INVENTORY.md](DEVSCREEN-INVENTORY.md) now covers **the whole screen** instead of one
      section. The section list came from `DevScreen.jsx`'s `SECTIONS` registry — what the screen
      MOUNTS — and a reachability closure found **24 files reachable under `sections/` and 0 not**, so
      the folder and the mount graph agree.

      ★★ **206 CONTROLS.** This row was written against *"30+ tunable values"*; the screen carries
      nearly **seven times** that. **And the shape matters more than the total:** one section holds
      **77 of the 206**, three hold **134** between them, and five hold one control or none. By the
      project's own line, **the biggest section is COSMETIC** — 77 controls change the picture, not
      the race, while the race is tuned by about 60 in two and a half cards.

      ★ **Verdicts: 194 MATCHES · 9 MISLEADING · 3 SUSPECTED DEAD · 0 UNTRACED.** Traced from source
      only; no race was run, and every control whose magnitude needs one is on a list in the document
      that nothing acted on.

      ★★ **THE NINE MISLEADING, NAMED HERE because a knob that lies is worse than a dead one — it gets
      turned and then trusted. NOT FIXED: each is its own decision, and this stock-take changed no
      source file.**
      - **Default Race Duration** (Race Defaults) — read only where the track has no geometry, which
        cannot start a race; every path that can start one ignores it.
      - **Display Size (px)** (Racer Editor) — setting it turns auto-scaling OFF and changes
        `physicalSpriteSize`, which feeds the starting grid. The tooltip says only "sprite size in
        pixels". *(The behaviour is settled — `B-UX4` was dropped 2026-09-25. What is open is that the
        control does not say it.)*
      - **Enabled** (Auto-Scale) — the tooltip opens *"Disabled by default"*; it ships `true`.
      - **Bonus active until** and **P-Controller starts** (Dynamics) — both tooltips state
        *"Default: 67%"*; they ship 0.75 and 0.55.
      - **The four director weights** (Camera Advanced) — the group blurb describes a pool of competing
        events and says mandatory states are unweighted. Neither is true: the accept is a per-offer
        coin flip on ONE candidate, eligibility decides ~90% of selections, and the endgame exception
        is weighted too.

      ★★ **THE THREE SUSPECTED DEAD, NAMED:** `autoAdvance`, `autoAdvanceDelay` and `soundEffects`, all
      in **Race Defaults**. Searched uncapped across the whole repository including the snake-case
      spellings; every hit is the declaration, the control, or one test fixture. **They are the only
      dead controls on the screen** — all 143 keys in the six config-backed tuning sections have a
      behavioural product reader.

      ★ **One structural cause worth keeping:** five of the nine MISLEADING are a claim about a NUMBER
      that drifted. `check-config-claims` holds DOCUMENTS to stating no config values; **tooltips are
      source and outside it**, and 38 tooltips state a default with nothing checking them.

      ★ **One name collision:** `minTargetScreenPx` is a control in **Auto-Scale** (a floor for every
      racer) and a different control in the **Racer Editor** (per racer type) — two settings, one name,
      two stores, two scopes.

      ★ **`B-UX3`'s raw material, counted and not written:** **59 of the 206 controls have no
      explanation anywhere**, and **45 of those 59 are in two sections**. The screen is not uniformly
      undocumented; it has two holes.

      ★★ **THREE OF THE TWELVE ARE ALREADY RESOLVED — STAY-ON-THE-FINISH-1, 2026-09-25, on the
      owner's decisions of that day. The row STAYS OPEN: the reorganisation is still untouched.**
      - **`autoAdvance` — REPAIRED to MATCHES.** The switch does something now: ON hands over to the
        results when the camera ending closes (today's behaviour, so it ships ON), OFF leaves the
        finish picture standing until he clicks it. The way off already existed — the left click on
        the race picture that CEREMONY-SKIP-1 put on the canvas wrapper — so no key, no number and no
        new element were added. Its label and tooltip are true now, and the tooltip states no value.
      - **`autoAdvanceDelay` — REMOVED.** A second number for a wait the camera ending already owns.
        One value decides how long the picture stands, by his decision, and it is the ending he
        already adjusts.
      - **`soundEffects` — RESERVED, not dead.** He is sourcing the sounds; the control is the seat
        they will be switched on from. A new and deliberately narrow verdict in the inventory, so a
        later cleanup grepping for readers does not remove it.

      ★ **What remains of the twelve: nine, and they are the nine MISLEADING.** None was touched — each
      is its own decision. **No SUSPECTED DEAD control is left on the screen.** The total is now
      **205**, and the inventory states both columns rather than editing the old figures away.

      ★ **Recorded because the opposite had been stated to him:** adjusting the finish hold in the dev
      screen **moves no fingerprint**. `scripts/camera-fingerprint.mjs` imports `DEFAULT_CAMERA_CONFIG`
      (`:77`) and builds from it (`:131`) — the shipped defaults, never the stored settings. A print
      moves only when a shipped DEFAULT changes.

      ★★ **UPDATED 2026-09-26 by NIGHT-2026-09-26 PIECES 1, 2, 5 and 6.** Four subjects the row was
      carrying were narrowed on this night; the row STAYS OPEN — the reorganisation itself is still
      untouched, and no layout is designed here.

      - **PIECE 1: the nine MISLEADING tooltips are repaired.** Text-only, no behaviour changed;
        the five that stated a stale config value had the number removed and the effect described,
        the Camera Advanced group blurb was rewritten to describe the per-offer accept probability
        the code implements, and the Race Defaults + Racer Editor tooltips describe what the
        control actually does. Tally column 3 in the inventory: **204 MATCHES · 0 MISLEADING · 1
        SUSPECTED DEAD · 1 RESERVED = 205.**
      - **PIECE 2: the structural cause is closed.** `scripts/check-tooltip-values.mjs` (new)
        refuses any Dev Screen tooltip stating a config value, wired into
        `.github/workflows/ci.yml` and force-run under `verify --premerge`. Guard test 5/5 green.
        Running it on the whole screen found 46 more tooltips beyond the nine PIECE 1 fixed; 45
        were fixed in the same piece as a removal-of-a-number, 1 sits on a dated comment line as
        history.
      - **PIECE 5: the two structural oddities are established, not acted on.** `minTargetScreenPx`
        writes to two stores at two scopes and — as traced from source — reaches no reader on the
        race path; both values feed only their own preview / seed. The reset-scope mismatch is
        precise: the master reset covers the five RACE-RELEVANT blocks (including Auto-Scale in
        its own tab) and deliberately excludes the two COSMETIC blocks (Frame Timing inside Race
        Tuning, Camera in its own card). Written into DEVSCREEN-INVENTORY.md § *Structural
        oddities established 2026-09-26*.
      - **PIECE 6: three candidate groupings are on his desk.** Candidate A re-tags with a
        fingerprint's-own-line badge and moves nothing (~1 day). Candidate B lifts Frame Timing to
        a new "What Watches It" group (~2-3 days, 2 controls moved). Candidate C splits Camera
        Advanced into six timeline cards (~1 week, 79 controls moved, test-id churn). No candidate
        renames a stored key. No recommendation. Report:
        [DEVSCREEN-GROUPINGS-1](../reports/evolution/DEVSCREEN-GROUPINGS-1.md).

      **THE TWO ENTRIES AS THEY STOOD, kept because the original findings are the reason for the
      work:**

      > - **B-UX2** — Dev screen cleanup + help screen
      >   - Dev screen has grown to 30+ tunable values across D9/D10/D11/D7a/D7b.
      >     User finding: "the individual values are hard to contextualize, tooltips alone add little value"
      >   - Planned (spec still pending):
      >     - Structural reordering: race behavior sliders together, visual sliders together, etc.
      >     - Help modal per section with more detailed explanations (more than InfoTooltip)
      >     - Optional: beginner / advanced separation (power user sees everything, standard only key values)
      >     - Optional: visual preview components in sections where useful (analogous to D7a-Plus)
      >   - Priority: medium-high. Should be tackled before D8 (full racer config editor),
      >     so D8 is not built into a disorganized dev screen environment.
      >
      >   **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** waiting on a spec, which the entry says is still pending.
      >
      > - **B-UX3** — Detailed variable documentation
      >   - User finding: "I need an explanation that says more than the tooltip — what do all
      >     the variables in the dev screen actually do"
      >   - Planned (spec still pending):
      >     - A separate doc file per section or a central DEVSCREEN_REFERENCE.md under docs/
      >     - Per parameter: name, type, default, range, effect in plain language,
      >       example values for different use cases (small race vs. large race, etc.)
      >     - Diagrams/images where useful (e.g. comfortThreshold visualized)
      >     - Cross-references to ARCHITECTURE.md pipeline sections
      >   - Priority: together with B-UX2 — the help screen can reference or embed the documentation.
      >     Can also be created as a pure documentation sprint before B-UX2, then B-UX2 uses the content.
      >
      >   **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** waiting on a spec, which the entry says is still pending.

- [x] ★ **FRAME DROPS AT 80 RACERS — CLOSED 2026-10-05 (FRAME-DROPS-80): FOUR FIXES BUILT, MEASURED AND MERGED.**
      (a) the track lights skip the lights the shot cannot show and draw each visible light as one
      cached glow image; (b) dust and finish bursts are drawn from cached dot and glow images, with no
      blur pass per burst particle; (c) each racer's `tFrac` is computed once per step for the
      avoidance pair loop, not once per pair (bit-identical); (d) the racer trails are drawn from one
      cached dot image per racer colour. World, camera, render and replay fingerprints unchanged.
      **Results, N = 30 races per track per arm, master against the branch on the same Quick Test
      seeds:** Mountainstreet 80 — slow frames 19.0 % → 14.4 % (paired −5.2 points, 95 % interval
      −7.6 to −3.3), ending wide shot 23.8 % → 11.7 %; Luger hill 80 — 9.0 % → 7.5 % (paired −1.5
      points, 95 % interval −2.8 to +0.2, **the interval touches zero**), ending wide shot 23.5 % →
      12.5 %. **On 2026-10-05 the owner looked at the drawing changes (a), (b) and (d) and accepted
      slight differences in appearance.** Full account:
      [LARGE-FIELD-PERF-3](../reports/evolution/LARGE-FIELD-PERF-3.md). The row as it stood: ****FRAME DROPS AT 80 RACERS ON OPEN TRACKS — opened 2026-10-05.** At 80 racers, frames over
      33 ms are 9.5 % on Mountainstreet and 4.0 % on Luger hill (N = 5 races each), against under 1 % at
      40; on Luger hill half of them fall in the ending's wide shot. About two thirds of the slow frames'
      time the page's main thread is idle, waiting on the GPU/compositor; our own code is the smaller
      part (physics on Mountainstreet, track effects on Luger hill) —
      [LARGE-FIELD-PERF-2](../reports/evolution/LARGE-FIELD-PERF-2.md). Where the GPU time goes, and
      the cheap fixes built and measured on branch `perf/frame-drops-80` (not merged):
      [LARGE-FIELD-PERF-3](../reports/evolution/LARGE-FIELD-PERF-3.md). **verify:** the slow-frame share
      at 80 racers on both tracks, master against the branch, N = 30 races per track per arm.
      ★ **2026-10-05 — FOUR FIXES BUILT AND MEASURED, NOT MERGED.** Mountainstreet 19.0 % → 14.4 %
      slow frames, Luger hill 9.0 % → 7.5 %, the Luger hill ending wide shot 23.5 % → 12.5 %
      (N = 30 per track per arm, same seeds). Three of the fixes change the picture (track lights,
      particles, trails) and wait for the owner's eye; the stills and the cautions for reading them
      are in [LARGE-FIELD-PERF-3](../reports/evolution/LARGE-FIELD-PERF-3.md).

- [x] ★ **EXACT FIELD SIZE — CLOSED 2026-10-04 (EXACT-FIELD-SIZE-1): BUILT AND MERGED.** Quick Test fills from every existing name list, chosen list first, and refuses a count it cannot fill — [EXACT-FIELD-SIZE-1](../reports/release/EXACT-FIELD-SIZE-1.md). The row as it stood: **EXACT FIELD SIZE — DECIDED 2026-10-04: a race always starts with exactly the number of
      racers the user chose**, on Quick Test and on every other path. Found by LARGE-FIELD-PERF-1:
      "Quick Test (80)" started 70, because the default Quick Test name list holds 70 names. To be
      built on branch `fix/exact-field-size` (EXACT-FIELD-SIZE-1). **verify:** a Quick Test of every
      count up to the track's cap starts exactly that many racers.

- [x] ★ **B4 — CLOSED 2026-10-04 by the owner's decision of that day: the DEFAULT STAYS as it is
      (every interface); behind a reverse proxy the operator sets `RA_BIND_ADDRESS` as
      [DEPLOYMENT.md](DEPLOYMENT.md) describes** (the tested proxy example, PROXY-PROBE-1). The row as
      it stood:
      **B4 — the API binds all interfaces.** `docker-compose.yml:17-18` publishes `4000:4000`,
      so on a VPS the API is reachable directly unless a firewall or a proxy is put in front of it.
      Sits beside the GOING ONLINE row rather than inside it, because that row is about a purchase
      and this is about a port.
      ★ **NARROWED 2026-10-01 (RELEASE-BASICS-1 (c)) — the plain-`node` install has a setting.**
      `RA_BIND_ADDRESS=127.0.0.1` makes the API answer on the machine only, and
      [DEPLOYMENT.md](DEPLOYMENT.md) recommends it behind a proxy (`server/src/bindAddress.js`, tested
      on both values). **The DEFAULT is unchanged** — unset still listens on every interface — and the
      Docker publish `4000:4000` is untouched, so **what keeps this row open is his choice of
      default** ([DEPLOY-NOTES.md](DEPLOY-NOTES.md) §1). **verify:** `server/src/bindAddress.test.js`,
      the test named "DEFAULT (no setting): listens on every interface".

- [x] ★ **PERSONAL DATA — CLOSED 2026-10-04 by the owner's decision of that day: NO DELETION
      FUNCTION is built.** Races use nicknames; the admin-recovery log and a deleted admin's name on
      the accounts they created stay as they are. The row as it stood:
      **PERSONAL DATA — inventoried 2026-10-01; three kinds cannot be deleted except by hand.**
      RELEASE-BASICS-1 (d)1, **facts only, no legal assessment**; the full table (every field, file,
      writer and deletion path) is §(d)1 of
      [RELEASE-BASICS-1](../reports/release/RELEASE-BASICS-1.md).
      **What has no deletion path today:** (1) **race history**, which holds racer names in
      `races.results`, `races.winners` and `rosters` (`races.sqlite`) — `server/src/routes/races.js`
      has POST and GET only, and nothing issues a DELETE; (2) the **admin-recovery audit log**,
      append-only (`server/src/auth/recoverAdmin.js:23-27`); (3) a deleted admin's **username in
      `createdBy`** on the users they created (`usersStore.js:310`; `updateUser` never touches it).
      Also: deleting a user leaves their sessions in place until each one's next request
      (`guards.js:181-185`), and backups and exports have no retention. No email, no request log
      and no stored IP address exist. **Whether any of this must change is the owner's question.**
      **verify:** `grep -n "router.delete" server/src/routes/races.js` prints nothing while (1) stands.

- [x] ★ **B6 — CLOSED 2026-10-04, FOLDED into "BEFORE DELIVERY: SWITCH OFF THE DEVELOPER-ONLY
      DISPLAYS"** by the owner's decision of that day: a race run on non-default settings is **not
      flagged in production**; the off-default settings badge is one of the developer displays that
      row switches off. The row as it stood:
      **B6 — a race that ran on NON-DEFAULT settings is recorded but not flagged.**
      `raceStore.js:164,358,465` store `world_configs` **resolved**, so the record says what the
      config was. Nothing marks the row, so a dispute is settleable only if somebody looks.
      ★ This CORRECTS a hypothesis: fingerprints are built from shipped defaults
      (`camera-fingerprint.mjs:77,131`) so editing stored settings moves no print — but it is not
      true that nothing records the difference.

- [x] ★★ **PERIOD EVALUATION — CLOSED 2026-10-04 (PERIOD-EVALUATION-1): BUILT AND MERGED.** The
      owner looked at it on the production preview on 2026-10-04 (the evaluation with points, the
      one-year refusal, the same name twice refused, the restyled layout) and approved the merge.
      What was built is in [PERIOD-EVALUATION-1](../reports/release/PERIOD-EVALUATION-1.md), part
      two: a Dev Screen section for every signed-in user, names matched ignoring case and spaces,
      finishers only, UTC days, the current month by default, at most 366 days, the points rule
      stored on the server and set by admins, and the same name twice refused on every roster
      path. The row as it stood when open:
      **PERIOD EVALUATION — COMMISSIONED BY THE OWNER, 2026-09-25. It replaces "season scoring",
      which is not what he wants.** *(Three rows until 2026-09-25: this, "Season archive + reset" —
      folded in 2026-09-25 and CLOSED with it, since a period that is chosen by its dates needs
      neither an archive nor a reset — and the standings half of the old row.)*

      **WHAT IT IS.** A table, over a PERIOD the user chooses, of the races that were run in it. Not
      a season with a beginning, an end, an archive and a reset — a period, evaluated on demand.
      **The table counts NAMES**, not racers, not players and not entries: the same name appearing in
      two races is one row with two results behind it.

      ★★ **QUICK TESTS DO NOT COUNT. This is a hard requirement, not a preference** — a table that
      mixes throwaway test races into a standing would be worse than no table.

      ★★ **QUICK TESTS CAN NOW BE TOLD APART — BUILT 2026-09-25 (RACE-SOURCE-1). This is the one
      piece of the row that is DONE; the evaluation itself is not, and the row stays open.**
      A stored race records **how it was started**: `race` or `quick-test`, in a `race_source` column
      on the races table, written from what the client sends. The vocabulary and the rule for reading
      it have one home, [shared/raceSource.mjs](../shared/raceSource.mjs).

      ★★ **ABSENT IS NOT REAL, and a later reader must not invert it.** A race counts as real ONLY
      when it says so. A row with no marker — every row stored before 2026-09-25 — is a **test**
      race. The predicate is `isRealRace(source)`, a positive equality; asking `!== 'quick-test'`
      instead would read every legacy NULL as a real race, which is the exact inversion the column
      exists to prevent.

      ★★ **THE OWNER'S DECISION, 2026-09-25: every race stored so far is a test race, and none of
      them is carried over when the move to a server happens.** So there is **no back-fill problem
      and no migration of old race data** — the rule above and the truth already agree, and the 35
      rows that existed on that date keep their NULL and are correct with it.

      ★ **A TECHNICAL DECISION RECORDED SO IT IS NOT REVERSED AS AN "OPTIMISATION" — Option A, and
      it is NOT the owner's.** The marker is INSIDE the row the content id is taken over
      (`raceStore.js`, `contentId(row)`), so a race's id covers how it was started.
      [contentAddress.js](../server/src/races/contentAddress.js) argues that a content id is a
      statement about a VALUE rather than about a slot; keeping the field beside the row to spare the
      id would degrade that to "the id is most of the content" and leave the next person adding a
      field with no rule to follow. It costs nothing measurable: no stored row changes, the readable
      short key is drawn at random and is deliberately outside the hash, `roster_id` and
      `racer_types_id` are separate content ids over their own sub-objects, nothing pins a race
      content id, and dedupe is unaffected because a retry carries the same marker.

      ★ **What the marker deliberately is NOT:** a boolean. A named source can grow a third value the
      day something genuinely third exists. **Two values exist and no third was invented** — in
      particular a race started from an IDENTIFIER is an ordinary race, not a third kind.

      ★ **What is still open on this row, unchanged:** the evaluation itself — the period, the table,
      the points rule, and the controls. **Nothing of that was built.** What the marker buys is that
      when it is built, excluding Quick Tests is a filter over a recorded fact rather than a guess.
      ★ **2026-10-04 — BUILT on branch `feat/period-evaluation`, not merged:
      [PERIOD-EVALUATION-1](../reports/release/PERIOD-EVALUATION-1.md).** A Dev Screen section with a
      chosen period and a table by NAME; Quick Tests and unmarked races left out; the points rule a
      setting, OFF with no ladder. Eleven choices are listed there as questions for him.
      ★ **2026-10-04 — THE OWNER ANSWERED ALL ELEVEN, and the branch now follows them** (part two of
      the same report): names match ignoring case and spaces; the same name twice in one race is
      refused on every roster path and by the server; ordered by wins, 2nd places, 3rd places, races;
      podium 1–3; the current month by default; UTC days; finishers only; a Dev Screen section for
      every signed-in user; **the points rule SERVER-WIDE** — stored on the server, read by everyone,
      set by admins only — which supersedes "chosen per evaluation" below; periods over 366 days
      refused. Not merged until he has looked.

      ★ **THE POINTS RULE IS DELIBERATELY NOT FIXED.** It must be **flexible and configurable from
      the dev screen** — the rule is a setting, not a constant, and it is chosen per evaluation
      rather than baked in. **NO NUMBERS ARE ADOPTED HERE.** A 10-8-6-5-4-3-2-1 ladder was offered on
      2026-09-25 and **was NOT adopted**; it is recorded only so a later reader does not mistake it
      for a decision that was taken. Writing any ladder into this row would be the same mistake.

      ★ **WHAT ALREADY EXISTS, so the work is not re-derived.** The storage half is done and is not
      in question:
      - Outcomes are persisted in a real database — `server/src/races/raceStore.js:64,72`
        (`better-sqlite3`, `DATA_ROOT/races.sqlite`, its own handle and its own file) — and served
        back by `server/src/routes/races.js`: POST at `:62`, a paged GET at `:121`, GET by short key
        at `:140`.
      - **The races are already team-scoped**, so an evaluation is already answering for one team and
        no other: `server/src/routes/races.js:127` and `:142`. Races stay scoped per team; no further
        boundary is built (the **TENANCY** row, PART TWO, closed 2026-10-01).
      - **Finish time is already indexed** — `CREATE INDEX races_by_team ON races(team_normalized,
        finished_at DESC)` at `server/src/races/raceStore.js:162`, which is exactly the shape a
        period query needs: one team, ordered by when the race ended. ★ *(Address corrected: the
        commission named `:158-162`; at the tree `:158-159` are the `results` and `winners` columns
        and the index is the single line `:162`.)*
      - **NOT DONE:** no standings are computed anywhere. "season" occurs **once** in the whole store
        and there is no evaluation code on the server.

      ★ **SEQUENCING, so this is not built twice.** The controls this needs — the period, the points
      rule, whatever selects what counts — belong in the **reorganised dev screen**, which is
      `B-UX2`, commissioned the same day. Building them into today's dev screen means building them
      into the thing `B-UX2` exists to replace. **`B-UX2`'s inventory comes first.**

- [x] ★★ **B1 — VERIFY A RACE ON DEMAND — CLOSED 2026-10-04 (VERIFY-ON-DEMAND-1): BUILT AND MERGED.**
      The owner looked at it on the production preview on 2026-10-04 (a stored 40-racer race
      verified: match, 40 of 40) and approved the merge. What was built: the admin-only "Verify
      race" button in the Dev Screen's Race History, `POST /api/races/:shortKey/verify`, and the
      Docker image carrying the race engine — [VERIFY-ON-DEMAND-1](../reports/release/VERIFY-ON-DEMAND-1.md).
      The row as it stood when open:
      **B1 — DECIDED 2026-09-27: VERIFY A RACE ON DEMAND. NEITHER OPTION AS POSED.** The
      question was whether the server should check a result or stay a second store. **The answer is
      both halves of neither:** the server stays a second store and goes on accepting results
      without recomputing them, **and a stored race becomes verifiable ON DEMAND** — re-raced from
      its own record and the outcome compared, invoked when somebody disputes a result rather than
      on every submission.
      ★ **The measured fact this rests on** (the owner's measurement, ten tracks, a 2-core machine,
      no browser): re-racing one race costs **0.9 s average and 1.3 s worst case at 20 racers**, and
      **2.2 s average and 2.9 s worst case at 40 racers**. Verifying every submission would put one
      to three seconds and one blocked core in front of **every** race for a suspicion that is
      almost never present; verifying on demand costs nothing until it is needed.
      ★★ **WHAT THIS BUYS, STATED PLAINLY SO NOBODY READS IT AS MORE:** fabrication is **not
      PREVENTED, it becomes PROVABLE.** A replay settles *"did the engine do this"* and never *"did
      this happen"* — replaying a fabricated record reproduces the fabrication faithfully
      (`reports/audit/DELIVERY-CLEAN-1.md` §3.6).
      ★ **What is missing is a door, not an engine.** `scripts/diag/replay-stored-race.mjs` already
      does the racing — it takes a stored record's seed, roster, names, track, laps and whole
      `worldConfigs` and reproduces the race — and §3.6 ran it against a real stored race
      (`W57FQA`) to **40 of 40 positions and 40 of 40 finishing times, to the millisecond**. The
      work is a way to reach that from the product. **COMMISSIONED, not built here.**
      ★ **2026-10-04 — THE SERVER HALF IS BUILT on branch `feat/verify-on-demand`, not merged:
      [VERIFY-ON-DEMAND-1](../reports/release/VERIFY-ON-DEMAND-1.md).** `POST /api/races/:shortKey/verify`
      is admin-only and team-scoped, and reuses one replay module shared with the diagnostic script.
      It reports agreement on positions and times; a falsified record is reported as not matching
      (tested). Open-track races were refused by the old replay and are not now. Cost: 0.8–1.8 s at
      20 racers, 3.9–6.5 s at 40. No button: where and for whom is his decision.
      ★ **2026-10-04 — THE OWNER DECIDED: an admin-only "Verify race" button in the Dev Screen's
      Race History, and the Docker image carries the race engine.** Both are built on the same
      branch, not merged until he has looked. A container built from the image stored one race and
      verified it: **match, 20 of 20 positions and 20 of 20 times**. Details in the same report.

- [x] ★ **THE DELIVERY PLAN OF 2026-08-31 — CLOSED 2026-10-04 (DELIVERY-SHIP-1), by the owner's
      decisions of that day.**
      - **Camera.** His camera settings shipped on 2026-10-02 (SHIP-OWNER-COSMETIC-1).
      - **Tracks.** `searound` and `seatrack` now ship exactly as on his installation — the two
        records copied byte for byte from his `server/data/tracks/` — with their units raised to
        version 2 in `server/seeds/versions.json`, so every install still at 1 receives them once,
        through the existing overwrite-with-notice rule. Checked: an install holding the old records
        is redelivered both (seatrack's bubbles 100 → 36,000).
      - **Not shipped, by his decision:** the brand "Fantasa" and the two test player groups. The
        other eight tracks, the default brand and the default group were already identical
        ([DELIVERY-DIFF-1](../reports/release/DELIVERY-DIFF-1.md)).
      - **Checks.** All four fingerprints unchanged (the track files are engine data, so they were
        checked); `check-seed-versions` green. `seedDelivery.test.js` no longer asserts "every unit
        at 1" and pins the two raised units; putting seatrack back to 1 reddens it and the guard.
      - **Recorded, not carried as a row:** there is still no committed command that copies an
        installation into `server/seeds`. This copy was done by hand again, as the 2026-08-31 one
        was.

      *The row as it stood:*
      **THE DELIVERY PLAN OF 2026-08-31 — the delivery mechanism exists; the step that makes his
      installation the shipped default does not.** RELEASE-BASICS-1 (d)2; detail in §(d)2 of
      [RELEASE-BASICS-1](../reports/release/RELEASE-BASICS-1.md).
      **Exists:** ten shipped tracks with their backgrounds, one default brand with its logo and one
      default player group, each a versioned unit (`server/seeds/versions.json`); a raised version
      **overwrites the operator's copy and warns** — a notice per record, shown as a banner on the
      setup screen (`server/src/seedDelivery.js:162-170`,
      `client/src/components/SeedRedeliveryNotice.jsx:78-83`).
      **Does not exist:** a committed command that copies his installation's current tracks, brand
      and player group into `server/seeds` and raises their versions — the 2026-08-31 copy was a
      one-off, and `GET …/export-seed` returns one record and writes nothing.
      ★ **And the shipped tracks have drifted from his installation:** `searound` and `seatrack`
      differ from their seeds in `effects` (compared 2026-10-01; the other eight tracks and all ten
      backgrounds are byte-identical). **verify:** on his machine,
      `cmp server/seeds/tracks/searound.json server/data/tracks/searound.json`.
      ★ **2026-10-01 — SHIP-OWNER-COSMETIC-1, the camera half of "his installation becomes the shipped
      default"** (branch `ship/owner-cosmetic-defaults`, **NOT merged, NOT minted**). On the owner's
      request of 2026-10-01, his cosmetic settings (`COSMETIC_CONFIG_KEYS`,
      `client/src/modules/parity/configFingerprint.js:27`) became the shipped camera defaults in
      `client/src/modules/storage/defaults.js`, taken from his Dev Screen export with the existing
      `splitConfigDiffs`; his race settings were already the defaults. The owner's decisions of
      2026-10-01 on it: the BATTLE shot ships off (the feature stays in the code), OVERVIEW tracks
      slowly again, the winner card fills the whole pause, and the comeback hold is longer with a wider
      Dev Screen range (the values are in `defaults.js`). World fingerprint unchanged; camera and render
      move and are minted only after his eye. 
      ★ **2026-10-02 — THE CAMERA HALF IS DONE: SHIP-OWNER-COSMETIC-1 merged and minted** on the
      owner's look of that day ([report](../reports/evolution/SHIP-OWNER-COSMETIC-1.md)); his camera
      settings are the shipped defaults on master. **This row stays open for the tracks, the brand and
      the player group.**
      ★ **2026-10-04 — the difference, field by field: [DELIVERY-DIFF-1](../reports/release/DELIVERY-DIFF-1.md)**
      (branch `docs/delivery-diff`, read-only). Of the 12 shipped units, 9 are identical to his. The
      differences are searound's effects (none shipped, bubbles in his) and seatrack's bubbles (count
      100 → 36,000, size and opacity changed), plus the default player group's edit time only. Not
      shipped: his own brand, two test groups and three backgrounds that no track uses.

- [x] ★ **B8 — CLOSED 2026-10-04 (DEVSCREEN-TIER-1): the Dev Screen's admin view comes from the
      SERVER-CONFIRMED session, not from the stored hint.** No code changed. The chain:
      - `DevScreen.jsx:173-174` reads `user.role` from `useAuth()`.
      - `AuthContext.jsx:41-43` sets `user` only from a successful `GET /api/auth/me` (`authApi.js:12,16`).
      - The stored hint `racearena:lastUser` goes only into `offlineUser` (`AuthContext.jsx:60-64`),
        which the Dev Screen never reads.
      - `/dev` (`App.jsx:98-104`) is a `ProtectedRoute` without `allowOffline`, so in the offline-hint
        state it redirects to `/login` (`ProtectedRoute.jsx:46-47`).
      - Pinned by `ProtectedRoute.test.jsx:152` (`/dev` equivalent → `/login` in offline-hint) and
        `:170` (`user` stays null in offline-hint). Sabotage: making the offline-hint branch render its
        children reddens five of its tests, `:152` among them.

      **What stays true, and is not a defect of the role source:** the tier is a filter in the
      client, so a user who alters the client in their own browser can render the advanced sections.
      Those sections write that browser's `localStorage`, and no server authority rests on them — the
      row's own reasoning below. *The row as it stood:*
      **B8 — NEW 2026-09-27: the dev screen's advanced tier is filtered CLIENT-SIDE only.**
      `/dev` is behind `ProtectedRoute` (`App.jsx:97-104`), which requires a session but not an
      admin role; `DevScreen.jsx:191-194` then computes `effectiveView = isAdmin ? view :
      'operator'` and renders 7 of 16 sections for a non-admin. **Low, with the reasoning rather
      than the label:** those sections write `localStorage`, not server state, so an operator who
      defeated the filter would change their own browser's race settings — which §3.4 establishes
      the stored race records. No server authority rests on it; the server's boundary is the 16
      admin-classified routes of §1.4, guarded by `routePolicyDrift.test.js`.

- [x] ★ **THE PRE-COMMIT HOOK REFUSES CONFLICT MARKERS — CLOSED 2026-10-04 (HOOK-CONFLICT-MARKERS-1).**
      `scripts/check-conflict-markers.mjs` runs in the hook with `--staged`, reading the staged blob of
      every staged file, never the working tree. In `verify` it scans every tracked file. It refuses a
      line that begins with seven `<` or `>` followed by a space or nothing, or a line of exactly seven
      `=`; it names the file and the line. **No file is excluded:** on 2026-10-04 no tracked file had
      such a line, and the guard and its test build the markers at run time. A Markdown setext heading
      would be refused, and this repository writes `#` headings. `scripts/check-conflict-markers.test.mjs`
      has 6 tests against a scratch repository. **Sabotage:** dropping the lone-divider shape reddens
      two tests; reading the working tree instead of the index reddens the staged-content test.
      *The row as it stood:*
      **THE PRE-COMMIT HOOK DOES NOT DETECT COMMITTED CONFLICT MARKERS — observed 2026-10-03; a
      proposal, not built.** A merge commit was made with `<<<<<<<` / `>>>>>>>` markers still in
      `reports/evolution/INDEX.md` and `reports/night/MORNING-2026-10-02.md`: the script that was to
      resolve them failed on a Windows path, and the hook printed `GUARDS: PASS 9   FAIL 0`. Caught by
      reading the files, and amended before the push. **Proposal:** a hook guard that fails on a staged
      line beginning `<<<<<<< `, `||||||| ` or `>>>>>>> ` in a tracked text file. A bare `=======` is
      left out, because Markdown uses it as a heading underline. **verify:** stage a file with a line
      `<<<<<<< HEAD` and commit; today the hook passes it.

- [x] ★ **THE COMEBACK RACER RUNNING AWAY — CLOSED 2026-10-03, by the owner's rule of that day: the
      row closes if [COMEBACK-RUNAWAY-1](../reports/evolution/COMEBACK-RUNAWAY-1.md) shows the
      comebacker's largest lead is not larger than the drawn winner's in any field size. It does not
      exceed it in any field size.** Largest lead after first holding 3rd, in canvas widths (median,
      p90, max), comebacker against drawn winner, over the 750 Quick-Test races:
      - closed 20: 0.15/0.29/0.64 against 0.20/0.34/0.86;
      - closed 40: 0.15/0.31/0.38 against 0.21/0.38/0.55;
      - open 20: 0.22/0.38/0.48 against 0.26/0.44/0.62;
      - open 40: 0.16/0.26/0.34 against 0.19/0.34/0.74;
      - open 80: 0.17/0.24/0.29 against 0.17/0.30/0.58.
      Comebackers still win 15–30% of races, because the front five run unsteered past
      `choreoReleaseProgress` (`racePlanner.js:1276-1279`). That is recorded in the report and was not
      changed. *The row as it stood:*
      **THE OWNER'S OBSERVATION OF 2026-10-02 — the comeback racer went on far into the lead.** In
      his Quick Test on River Run, Quick-Test seed 3 (production preview at `b1556bd5`), the comeback
      racer went on far into the lead after the comeback shot cut away. Recorded as he reported it.
      **verify:** none — an observation, not yet a question with a measurement attached.
      ★ **2026-10-03 — measured: [COMEBACK-RUNAWAY-1](../reports/evolution/COMEBACK-RUNAWAY-1.md)**
      (branch `measure/comeback-runaway`, 750 Quick-Test races, nothing changed). A comebacker's lead
      after reaching 3rd is no larger than the drawn winner's. Comebackers win 15–30% of races and
      drawn winners 22–37%: past `choreoReleaseProgress` the front five run unsteered. His own race,
      re-run on current master, finishes with the comebacker 3rd. **Stays open** — what, if anything,
      to change is his question.

- [x] ★★ **THE TWO FAILING PRODUCTION-ARM SPECS — CLOSED 2026-10-03 (BROWSER-SPECS-2, branch
      `fix/browser-specs`): both pass 10 of 10 on the production build, no product code changed.**
      `comeback-precedence.spec.js` is rewritten for the owner's comeback rule of 2026-10-02 and reads
      the race screen's live director from the canvas through React's fiber links (no product code
      exposes it). On Space Sprint, Quick-Test seed 8, it checks four things: the cut comes when the
      wait for the same racer matures (1500–1533 ms in ten runs), the shot ends at his first chance at
      the target place after the minimum (10.7–10.8 s, 3rd), never above the maximum, and never into
      the final scene. **Sabotage, each run once:** the delay forced to 0 fails ("a comeback cut with
      no wait before it"); the target end disabled fails (the shot ran to the 20 s cap); the minimum
      raised to 12 s fails ("ended 1250 ms after its first chance"). The minimum cut to 2.4 s does NOT
      fail, and cannot on this fixture, because here the racer reaches 3rd only after the minimum; the
      minimum's lower bound is held by `comebackHold.test.js`. `garden-path-finishes.spec.js`: its two
      scoreboard reads now poll with bounded timeouts (30 s and 10 s) instead of reading once; both
      assertions are unchanged. At the crossing the board held 1 to 18 finish times across the ten
      runs, which is the race the single reads lost. The re-check that found why, ten runs each on
      the old specs: [BROWSER-SPECS-RECHECK-1](../reports/evolution/BROWSER-SPECS-RECHECK-1.md).
      *The row as it stood:*
      **`comeback-precedence.spec.js` and `garden-path-finishes.spec.js` FAIL on the production
      arm.** *(Three until 2026-09-25: `arrival-shape.spec.js` was the third and is re-pinned and
      green — the title is corrected here rather than left to disagree with the row's own body.)* Found while MEASURING the arm's per-spec cost, not while
      investigating them — see
      [BROWSER-GATE-COVERAGE-1.md](../reports/evolution/BROWSER-GATE-COVERAGE-1.md).
      **They pre-date the branch that found them**, and **they are outside the gate's curated set**
      (`client/package.json:54`), which is why no automatic judgement has been reporting them.
      ★★ **TRIAGED 2026-09-25 by [THREE-FAILING-SPECS-1](../reports/evolution/THREE-FAILING-SPECS-1.md)
      — each run THREE TIMES ALONE. The row STAYS OPEN: establishing why is not fixing it.** Nothing
      was fixed, no assertion changed, nothing added to a gate.
      ★ **`garden-path-finishes` — case (c).** It **passes 3 of 3** run on its own (first crossing at
      100.5 s, 105.7 s, 105.5 s of wall clock). The recorded failure was 1.7 s, which is its FIRST
      assertion — the scoreboard had no field, so the race never started. That run was the whole
      19-spec suite on one worker. **The failure belongs to suite context, not to the spec or the
      product**, and passing alone does not disprove it.
      ★ **`arrival-shape` — deterministic, and the case is HIS TO DECIDE.** Fails 3/3 at
      `client/e2e/arrival-shape.spec.js:155`, **received 0 where > 0.5 is required** — not "steered
      too little" but not steered at all on any in-block frame. The assertion was flipped to its
      present form on 2026-09-19 (`559d7521`) after `17193be6` brought the brake back; the product
      does the other thing. **Whether that is a regression or a dead premise is the question already
      on his list** — `docs/MORNING.md:33` item 1, and `ARRIVAL-BRAKE-1` §5, where both positions are
      recorded as his own arguments fifteen hours apart. Nothing here chooses between them.
      ★ **`comeback-precedence` — deterministic, cause narrowed, case undetermined.** Fails 3/3 at
      `:111`. The race is not missing a comeback shot: it has exactly one, and it comes **from
      OVERVIEW** (held ~4.95 s, at ~73.5 s, the same to within 30 ms on all three runs). The spec
      counts only cuts out of LEADER_ZOOM or BATTLE_ZOOM, the two states with a hold to cut through,
      **so the precedence signature never occurs in this fixture.** Whether the fixture stopped
      casting a climbing comebacker (b) or the precedence stopped firing (a) needs one headless plan
      dump on that seed.
      ★ **Has he seen these behaviours?** `garden-path-finishes` — the CLAIM yes (he trimmed the file
      to it on 2026-09-04), the failure no. `comeback-precedence` — **no**, nothing in `docs/` records
      it being put to him.
      ★★ **RE-ESTABLISHED 2026-09-25 by
      [TWO-FAILING-SPECS-2](../reports/evolution/TWO-FAILING-SPECS-2.md) — a whole production run,
      19 specs on one worker, 41.4 min: **124 passed, 1 failed** of 125, where three failed before.
      The row STAYS OPEN; establishing why is not fixing, and nothing was fixed.**
      ★ **`garden-path-finishes` DOES NOT REPRODUCE.** It **passed inside the full run** (`ok 90`,
      first crossing 110.7 s, 10 finish times), behind all eight of its alphabetical predecessors —
      the exact context the original failure was seen in. With the three solo passes that is **4
      consecutive passes and 0 reproductions**, so it is intermittent rather than an interaction and
      there is nothing to bisect. ★ NOT claimed: that it has gone, or that `appReady.js`'s
      dropped-geometry mechanism is the cause — the condition never occurred to be inspected.
      ★★ **`comeback-precedence` IS CASE (b): THE PREMISE DIED.** Its fixture is garden-path Quick
      Test **seed 41000**, and the plan dump reads **`written [none] shown [none]`** — no comebacker
      is cast there at all, nor on any of the ten tracks at that seed, while the spec's own header
      says the fixture was chosen as *a race whose plan casts a comebacker who climbs*.
      ★ **The mechanism is NOT broken**, which is what separates (b) from (a): space-sprint seeds 2,
      3 and 5 still write a comebacker and the camera still shows it. So the **PLAN** fails to produce
      the state, not the camera's precedence to honour it — the one `COMEBACK_ZOOM` the spec sees
      comes from OVERVIEW, which carries no hold to cut through.
      ★ **Not his question**: a fixture whose seed stopped casting what it was picked for is
      maintenance. **What is still unknown** is whether the assertion holds at a seed that DOES cast
      one — answering that means re-pointing the fixture, which is a change nobody has authorised.
      ★ **`arrival-shape` is gone from this row's subject** — it was re-pinned on 2026-09-25 and
      passed in this run too.
      ★★ **ONE OF THE THREE IS CLOSED, 2026-09-25: `arrival-shape` is GREEN.** He decided that after a
      racer reaches the place the plan drew for him he moves FREELY, and that this is the shipped
      behaviour and stays — so nothing in the product changed and the SPEC was what was wrong. Its
      foot assertion is re-pinned to the shipped behaviour and its header corrected; three runs, three
      passes, 298 in-block frames each at braked 0% / pushed 0%. **It is deliberately still able to
      fail:** the same quantity against the same 0.5 with the inequality turned round, so steering
      returning turns it red. The row is NOT split, because the two that remain are one subject: specs
      that fail outside the gate.
      ★★ **LOAD-BEARING, AND EASY TO LOSE:** `garden-path-finishes`'s surviving test is the **only
      browser evidence that garden-path finishes at all**
      ([DROP-GP-SPEC-1](../reports/evolution/DROP-GP-SPEC-1.md):1,41). Whatever is done about its
      suite-context flakiness, deleting it would remove that evidence entirely.
      ★ **They must not be added to any gate while they fail** — a gate that is red on arrival is one
      nobody believes, and this repository has already paid for that once.

      **VERDICT 2026-09-25 (BACKLOG-TRUTH-1) — STILL OPEN, and it is one day old.** Opened 2026-09-25 by
      this session's own measurement and re-confirmed here rather than assumed: the three are still
      absent from the curated set at **`client/package.json:54`** — which was widened to ten specs
      the same day and deliberately excluded them — so nothing automatic reports them. No cause has
      been investigated, which is what the row says.

      ★★ **UPDATED 2026-09-26 by NIGHT-2026-09-26 PIECE 3.** `comeback-precedence` was re-pinned
      away from the dead Garden Path seed 41000 to **space-sprint seed 2** — chosen from
      `scripts/diag/comeback-beats.mjs`, one of three (2, 3, 5) the diag confirmed as CAST AND
      SHOWN on the driver camera. The spec was then run three times, once against each of those
      three fixtures. **All three failed identically: `the race never cut to a comeback at all`.**
      No `COMEBACK_ZOOM` state in any of the three browser traces. That is bigger than a fixture
      — the plan casts a comebacker, the harness's driver believes the shot fires, and the
      browser's camera does not take it. No assertion was touched. The row STAYS OPEN and moves
      into the finding shape: the fixture is not the wall. The open owner question — why the
      browser's director declines the shot the harness driver takes — is named on
      `reports/evolution/MORNING-2026-09-26.md` under NEEDS HIS WORD. Full evidence:
      [COMEBACK-PRECEDENCE-REPIN-1](../reports/evolution/COMEBACK-PRECEDENCE-REPIN-1.md).

      ★★ **AND THAT CONCLUSION DID NOT SURVIVE THE SAME DAY — COMEBACK-THROUGH-THE-SAME-DOOR,
      2026-09-26. THE CAMERA IS FINE. The fixture was wrong one level deeper, and so was the method
      that chose it.**
      ★ **The confound:** `comeback-beats.mjs` races **40 synthetic racers**; the Quick Test the spec
      drives races **20 real ones** — and a racer's NAME is physics here. The same seed through those
      two doors is TWO DIFFERENT RACES. The diag confirmed a comebacker in ITS race; the browser's
      race at seeds 2, 3 and 5 casts **none**, so there was never a shot to take.
      ★ **Read in the browser, from an observable that already existed** — the DIRECTOR DIAG panel's
      authored role, which comes from `racePlanController.getHeroRoles()`. Nothing was added to the
      product. **Twelve seeds swept: SEVEN cast a comebacker and ALL SEVEN were cut to; the five that
      cast none produced no shot. Perfect correlation, 12 of 12.**
      ★★ **So a comeback shot can and does occur in an ordinary race** — in 7 of 12 seeds on
      space-sprint. The open owner question the night named is **WITHDRAWN**: the browser's director
      does not decline the shot.
      ★ **Re-pinned to space-sprint seed 1**, browser-validated, fixture only — no assertion touched —
      and the lesson is in the spec's header: a harness diag cannot validate a browser fixture.
      `client/e2e/comeback-cast-probe.spec.js` is the instrument, kept and opt-in.
      ★ **WHAT REMAINS RED, and it is a different thing from what this row has said twice:** the
      PRECEDENCE SIGNATURE only. Over three runs the shot fired 3/3 and never cut out of a
      `LEAD_CHANGE` 3/3; two of the three cut at **7846** and **7824** ms — **inside** the real
      8000 ms hold gate, so both beat it, but **outside** the spec's deliberately tighter 7500 ms
      margin. The camera is not deterministic from the race seed, so which state precedes the shot
      and how long it had been held move between runs of one fixture. **Whether that margin is right
      is an assertion change and was not made.** Full evidence:
      [COMEBACK-THROUGH-THE-SAME-DOOR](../reports/evolution/COMEBACK-THROUGH-THE-SAME-DOOR.md).

      ★★ **THE MARGIN IS REPAIRED — 2026-09-26. It now comes from the product instead of from a
      guess, and it is no longer a source of failure.** The spec compared against a hardcoded
      7500 ms that nobody decided. The product's rule is
      `holdGate = minHold === 0 ? 0 : Math.max(minHold, stateCap)`
      (`client/src/modules/camera/CameraDirector.js`, with both inputs out of
      `computeTimingFromConfig`). The spec now DERIVES the gate from that same function, **per state**
      because the gate is per state, so there is no copied number to drift; change the config and the
      spec follows. No assertion's meaning changed and nothing else in the file did.
      ★ Five runs afterwards: the three that produced a shot held **5781**, **966** and **4471** ms —
      **no run failed on the margin.** Sabotage proven both ways (inflate the measured holds past the
      gate → red with the right message; restore → green at 1979 ms).

      ★★ **AND THOSE FIVE RUNS TURNED UP A BIGGER ONE, WHICH IS NOT FIXED AND IS NOT A FIXTURE
      PROBLEM: THE SHOT DOES NOT HAPPEN ON EVERY RUN OF ONE FIXTURE.** Two of the five produced **no
      comeback at all** on space-sprint seed 1 — the same seed whose plan casts a comebacker and
      which the cast probe saw cut to. Across six runs of that fixture the shot occurred in four.
      ★★ **THE NEXT PARAGRAPH IS SUPERSEDED — READ THE CORRECTION BELOW IT (2026-09-27).** It is
      kept, not deleted, because the correction has to have something to point at and because a
      wrong reason that is quietly removed teaches nobody.
      ★ ~~**The mechanism is in the open and is deliberate**~~: a comeback offer is accepted by
      `_acceptsOffer(weight)` — `random() < weight` — in `CameraDirector.js`, `comebackWeight` ships
      **0.6**, and the camera's random stream is **not** seeded from the race. So on a fixed fixture
      the shot is a probabilistic event. *(Four of six is consistent with 0.6 and six runs do not
      prove it; the mechanism is established from source, the rate is not.)*
      ★ **What that means for this spec:** it asserts a shot occurs, and the product makes that shot a
      chance event. **It cannot pass reliably as written**, and the repair for that is a decision
      — not a margin, not a fixture — so nothing was changed. **The row stays open on this alone.**

      ★★ **CORRECTED 2026-09-27 (carried onto master from `read/comeback-gates`) — THE CAUSE
      WRITTEN DIRECTLY ABOVE IS WRONG ON BOTH HALVES, AND IT WAS WRONG BY READING A NAME INSTEAD OF
      A BODY. The paragraph above is kept so the correction has something to point at.**
      - **The shot is NOT gated by `comebackWeight`.** A cast comebacker's FIRST shot is returned
        outright at `CameraDirector.js:1816-1821`, which lands ABOVE `_weightedRandomPick`
        (`:1840`) and above `_acceptsOffer` (`:1844`); the decline path is reachable only by a
        `pick` from the candidate pool. The weight gates a SECOND shot of the same racer, not this
        one.
      - **The camera's stream IS derived from the race seed.** `cameraSeed.js:72-78`
        (`cameraSeedForRace`) salts the race's seed; `RaceScreen/index.jsx:691` calls it and `:701`
        hands it to `setRandomSeed`. CAMERA-SEED-AND-LINE-1 did this deliberately. The drawn branch
        is for `racePlanSeed <= 0`, the EMPTY seed field; this fixture types its seed and never
        enters it — `usedSeed=1` in all ten probe runs.

      ★★ **WHAT THE VARIATION ACTUALLY IS, stated as a fitting mechanism rather than a demonstrated
      one.** The physics is fixed-step (16 ms, catch-up capped at two steps per frame,
      `RaceScreen/index.jsx:1078`) and seeded, so the RACE is identical run to run. The director is
      updated **once per rendered frame** off a wall-clock delta, and every gate the comeback shot
      passes is a time or progress window. So the draws land in different places in an unchanged
      stream, and on a loaded machine a window can open and close between two frames.
      ★ **NOT REPRODUCED ON DEMAND:** ten probe runs on the pinned fixture produced the shot **10 of
      10**; across every run of this fixture it appeared in **17 of 19**. No failing run was captured
      with the frame counter installed, so the frame-count comparison between a passing and a
      failing run **cannot be made** and is dropped with that reason. ★ **And the probe is not a
      faithful stand-in for the spec:** it renders two extra diagnostic panels every frame, which
      changes the very frame cost under test. Naming that confound matters more than the 10/10.
      ★★ **DECIDED 2026-09-27: MAKE THE SPEC TOLERANT, AND DO NOT CHANGE THE CAMERA.** The
      question was whether a browser spec may tolerate a frame-starved run or the shot must be made
      frame-independent. **The spec gives way; the product does not.**
      ★ **Its condition, recorded with it:** the camera is reconsidered only if the owner himself
      ever sees a comeback go unshown. Until then the variation is a property of the harness's
      environment, not a defect in the picture.
      ★ **The spec change is NOT in this block.** It edits
      `client/e2e/comeback-precedence.spec.js`, the file the comeback-correction thread owns, and
      one writer per file — so it belongs to that thread's follow-up, not to this documents-only
      block.

      ★★ **THE REUSABLE FACT SURVIVES THE CORRECTION UNCHANGED, and is in the spec's header where the
      next camera-spec author will meet it: THE SAME FIXTURE DOES NOT GIVE THE SAME PICTURE.** One
      fixture gave `LEADER_ZOOM` held 7846 ms, `BATTLE_ZOOM` held 4614 ms, `LEADER_ZOOM` held
      7824 ms, `LEADER_ZOOM` held 5781 ms, 966 ms, 4471 ms, `BATTLE_ZOOM` held 1979 ms — and twice,
      nothing. **A browser spec that asserts an exact SEQUENCE of camera states, or an exact
      duration, is flaky by construction. Assert a PROPERTY.**

- [x] ★ **`pair-reach-census` REFUSES A SCOPE THAT NAMES NOTHING — CLOSED 2026-10-03
      (PAIR-REACH-SCOPE-1, branch `fix/pair-reach-scope`).** An empty `--tracks=`, or any name no track
      answers to, now exits 2 with nothing on stdout, and the documented `--tracks=a,b` runs both
      tracks. The check reads the registry the tool already loads (`loadTracks()` from
      `scripts/lib/raceDriver.mjs`: every geometry's `id` is the known set), so `trackScope.mjs` stays
      outside the race hull. `scripts/pair-reach-census.test.mjs` covers the three refusals and the
      two-track scope. Sabotaging the refusal reddens three tests; restoring the one-id lookup reddens
      the fourth. *The row as it stood:*
      **`pair-reach-census` STILL ANSWERS A SCOPE THAT MATCHES NOTHING WITH A TABLE AND EXIT 0 —
      opened 2026-10-02, the one remainder of HARNESS-EMPTY-SCOPE-1** (PART TWO). Its documented
      `--tracks=a,b` matches nothing and exits 0. It is an engine-hull driver (it imports `raceCore.js`),
      and wiring it to `scripts/lib/trackScope.mjs` pulled that shared place into the hull, so it was
      left by rule. A fix must refuse the empty scope without making the shared place a hull file.
      **verify:** `node scripts/pair-reach-census.mjs --tracks=no-such-track; echo $?` prints a table
      and 0 while this row is open.

- [x] ★★ **THE STRUCTURAL PROPOSALS — CLOSED 2026-10-03: P1 and P4 merged, as the owner approved
      on 2026-10-02.** P1, the camera director split
      ([P1-CAMERADIRECTOR-SPLIT-1](../reports/evolution/P1-CAMERADIRECTOR-SPLIT-1.md)), and P4, the race
      screen split ([P4-RACESCREEN-SPLIT-1](../reports/evolution/P4-RACESCREEN-SPLIT-1.md)), are on
      master with every fingerprint equal to the record; P2 and P3 were done on 2026-09-27. **Not
      carried forward as rows:** P5 belongs to `B-UX2`, the commissioned dev-screen reorganisation, as
      the row itself said; P6 (unused locals in `scripts/`) is done as each file is next opened.
      *The row as it stood:*
      **THE STRUCTURAL PROPOSALS — NEW 2026-09-27 (DELIVERY-CLEAN-2 arc 4). SIX, RANKED, NONE
      PERFORMED.** The owner judges the product by eye, so arc 4 removed only what is provably inert
      and proposed everything structural. Full costs in
      [DC2-ARC4-SOURCE.md](../reports/audit/DC2-ARC4-SOURCE.md) §4.5; he can commission them one at
      a time.
      - ~~**P1 · `camera/CameraDirector.js` is 5,507 lines** — nearly 3× the next engine file — and
        carries the state machine, the offer arbitration (`_weightedRandomPick:742`,
        `_acceptsOffer:736`) and the framing. The seam the code already implies: the comeback
        precedence branch returns **above** the arbitration (`:1816-1821`) rather than joining it.
        **Cost HIGH:** most fingerprint-sensitive file in the tree. **He would see nothing if it is
        done right — which is why it is dangerous.**~~
        ★ **DONE 2026-10-03 — merged into master.** Master (with COMEBACK-HOLD-2 and
        COMEBACK-CUT-DELAY-1) was merged into the branch. The four conflicts were in the candidate pool,
        which extraction 4 had moved behind `offerPool` / `arbitrateOffers`, and they were resolved by
        porting the cut delay's four touch points onto that structure. All four fingerprints equal the
        record, and 60 Quick-Test races with 33 comeback shots draw a byte-identical camera trace to
        master's. *As it stood before the merge:*
        ★ **Built on branch `refactor/camera-director-split`, awaiting merge (2026-10-02)** —
        [P1-CAMERADIRECTOR-SPLIT-1](../reports/evolution/P1-CAMERADIRECTOR-SPLIT-1.md): 5,526 -> 3,648
        lines, eight extractions, engine fingerprints unchanged at every step; premerge verify and the
        browser gate owed.
      - ~~**P2 · the three upload handlers → one.**~~ ★ **DONE 2026-09-27 (DC3 piece 2)** — see the closed B7/P2 row above.
      - ~~**P3 · the JSON-store preamble**~~ ★ **DONE 2026-09-27 (DC3 piece 3)** — and it was
        **THREE implementations, not two**: `racers.js` carries the same `loadAll` body and §6.1's
        clone report never said so, because a clone report pairs files and never states how many
        copies a shape has in total. ★ **Diffed before unifying, as required: no behavioural
        drift** — the three differed only in a local variable name (cosmetic) and the log label
        (real, so it is a parameter). Now `server/utils/jsonDirStore.js`; the three routes are
        −34 lines net and six now-dead `fs` imports went with them. The skip-and-warn behaviour
        is preserved exactly and `brands.test.js`'s boot-safety test proves it — sabotaging the
        shared helper to throw reddens it. ★ One implementation now means ONE test guards all
        three callers.
      - ~~**P4 · `RaceScreen/index.jsx` is 2,172 lines**, mixing the rAF loop and physics stepping
        (`:1078`) with camera seeding (`:691`, `:701`) and the ceremony. Cost HIGH, in the hull.~~
        ★ **DONE 2026-10-03 — merged into master** (approved by the owner on 2026-10-02 once its
        fingerprints equal the record; they did, all four, after master was merged into the branch,
        and premerge and the browser gate 110/110 passed there). *As it stood before the merge:*
        ★ **Built on branch `refactor/racescreen-split`, awaiting merge (2026-10-02)** —
        [P4-RACESCREEN-SPLIT-1](../reports/evolution/P4-RACESCREEN-SPLIT-1.md): eleven verbatim
        extractions, 2,163 → 1,643 lines, RaceScreen tests and all four fingerprint roles verified
        after each. ★ **Still owed before merge: `verify -- --premerge` and the browser gates** —
        no fingerprint executes `index.jsx`, so only the browser can prove the product path.
      - **P5 · `CameraAdvancedSection.jsx` (2,118) and `DynamicsTuningSection.jsx` (1,730)** —
        mostly repeated slider blocks. ★ **He WOULD see this one**, so it belongs to `B-UX2`, the
        commissioned dev-screen reorganisation, not to arc 4.
      - **P6 · 77 unused local variables across 48 files in `scripts/`**, found by linting a tree
        that had never been linted. **Not removed:** §4.4 authorises a dead variable *in a region
        already touched*, and arc 4 touched none of those files. Two are in the engine hull
        (`sim-fairness.mjs` 11, `camera-replay.mjs` 3). Worth doing as each file is next opened.

- [x] ★ **THE COMEBACK SHOT — CLOSED 2026-10-02 by
      [SHIP-OWNER-COSMETIC-1](../reports/evolution/SHIP-OWNER-COSMETIC-1.md), merged and minted.** The
      owner looked at the branch on the 4173 production preview on 2026-10-02 and approved it: the
      shot holds until the racer reaches 3rd, at least 8 s, at most 20 s, never into the final scene
      ([COMEBACK-HOLD-2](../reports/evolution/COMEBACK-HOLD-2.md)), after a wait before the cut that
      stays at 1500 ms by his decision of 2026-10-02 — fewer comeback shots in 20-racer fields
      accepted; the camera cuts only if the detector still offers the racer after the wait
      ([COMEBACK-CUT-DELAY-1](../reports/evolution/COMEBACK-CUT-DELAY-1.md)).
      *The row as it stood:*
      **THE COMEBACK SHOT HOLDS AT LEAST 8 s, AND LONGER WHILE THE CATCH-UP IS STILL IN PROGRESS —
      the owner's decision of 2026-10-02. Open; measured, not built.** Today it holds exactly 8 s (the
      COMEBACK_ZOOM profile's `maxStateDuration` and `comebackMinDuration` in `defaults.js`).
      [COMEBACK-HOLD-MEASURE-1](../reports/evolution/COMEBACK-HOLD-MEASURE-1.md), N=30 races: 10 shots,
      all ended by the 8 s cap; 6 of 10 racers were still gaining places at the cut; nothing in the code
      today says "the comeback is finished" — the plan's `resolve` beat is an entry gate only, and fell
      before every cut. **What a build has to choose is that end signal.** **verify:** rerun
      `node scripts/diag/comeback-hold-measure.mjs` — today every shot's "ended by" is the 8 s cap.
      ★ **BUILT 2026-10-02 on `ship/owner-cosmetic-defaults` — COMEBACK-HOLD-1, awaiting the owner's
      eye** ([report](../reports/evolution/COMEBACK-HOLD-1.md)). The owner's rule of 2026-10-02: at
      least 8 s, then while the racer is still gaining places, at most 15 s. The end signal is "no
      place gained in the last W ms", read from the detector's own rank history; W chosen by
      measurement (N=30 races per arm). Quick-Test seed to look at: River Run, seed 3. **Stays open
      until the owner has looked.**
      ★ **2026-10-02 — the owner looked; the shot cut while the racer was around 5th.** Diagnosed in
      [COMEBACK-CUT-DIAG-1](../reports/evolution/COMEBACK-CUT-DIAG-1.md): the gain-stop ended it (no
      gate did). His setup fields 40 racers, not the 20 the window was chosen on; on 40-racer fields
      the 2 s window cuts 11 of 18 shots that then gain again within 5 s. The window is open again.
      ★ **2026-10-02 — how long a comeback really lasts, measured:
      [COMEBACK-DURATION-1](../reports/evolution/COMEBACK-DURATION-1.md)** (750 Quick-Test races; the
      owner's definition: a comebacker is real once he has taken 3rd). From the shot's start to his
      first 3rd place, the median is above 8 s in every field size except open tracks with 20 racers,
      and the p90 runs to 25 s (closed, 40 racers).
      ★ **BUILT 2026-10-02 — COMEBACK-HOLD-2, on `ship/owner-cosmetic-defaults`, awaiting the owner's
      eye** ([report](../reports/evolution/COMEBACK-HOLD-2.md)). The owner's decision of 2026-10-02:
      the shot holds until the racer reaches 3rd, at least 8 s, at most 20 s, never into the final
      scene. It replaces the gain-stop rule. Over the 750 races: final-scene overlap 0 of 463 shots.
      Quick-Test seed to look at: Ice Track, 40 racers, seed 4896. **Stays open until the owner has
      looked.**
      ★ **BUILT 2026-10-02 — COMEBACK-CUT-DELAY-1, on the same branch, awaiting the owner's eye**
      ([report](../reports/evolution/COMEBACK-CUT-DELAY-1.md)). The owner's decision of 2026-10-02:
      before cutting to the comeback racer the camera waits 1–2 s, keeping its shot. 2000 ms lost more
      than 10% of shots, so by his rule it is 1500 ms; that still loses more than 10% on 20-racer
      fields and on open 40 — none to the final scene, all to climbs that stopped during the wait.
      Same Quick-Test seed: the shot now starts at 48.9 s. **Stays open until the owner has looked.**

- [x] ★ **DEV SCREEN COMEBACK SETTINGS — CLOSED 2026-10-02 by
      [SHIP-OWNER-COSMETIC-1](../reports/evolution/SHIP-OWNER-COSMETIC-1.md).** The two controls proven
      dead by construction are removed: the COMEBACK_ZOOM column of the per-state table no longer
      shows *inner frame* or *minimum hold* (`onlyFor` in `CameraAdvancedSection.jsx`), and the
      comeback profile in `defaults.js` no longer carries the two keys. Every fingerprint unchanged.
      **Kept, because they are still read** (no effect in the survey's 30 races only): the comeback
      cooldown, the outcome-phase threshold, and the COMEBACK_ZOOM profile's entry speed, lead-in,
      lead-out, entry timeout, lead-ahead and lead-out switch.
      *The row as it stood:*
      **DEV SCREEN COMEBACK SETTINGS THAT MAY HAVE NO EFFECT SINCE THE 2026-09-19 RULE** (a comeback
      is shown when one was planned — PLANNED-COMEBACK-ONLY-1, [TAGS.md](TAGS.md)). Opened 2026-10-01.
      Survey which of the Dev Screen's comeback settings still act on what is shown; remove the ones
      proven dead, and list the rest for the owner. **verify:** rerun the arm's
      `node scripts/diag/comeback-hold-measure.mjs --set=<key>=<value>` and compare `cameraTraceHash`.
      ★ **SURVEYED 2026-10-02 — [COMEBACK-SETTINGS-SURVEY-1](../reports/evolution/COMEBACK-SETTINGS-SURVEY-1.md)**
      (driven over 30 races, camera output compared byte for byte; nothing removed). **Act:** weight
      (rarely), min. positions, window, min. duration, min. start gap, max. current rank, use beats,
      and the COMEBACK_ZOOM profile's world-in-shot, tracking speed and maximum duration; the
      diagnostics toggle acts on the display only. **No effect, structurally:** the profile's inner
      frame and minimum hold. **No effect in these races, live reader:** cooldown, outcome-phase
      threshold and six profile fields. **Stays open:** removing the dead ones is the remaining work.

- [x] ★ **A SWEEP THAT ASKS FOR RACES AND GETS NONE — CLOSED 2026-10-02 by
      [HARNESS-EMPTY-SCOPE-1](../reports/evolution/HARNESS-EMPTY-SCOPE-1.md).** A census of
      `scripts/` finds **30** tools that read a `--tracks` flag. **28 now resolve their scope through
      the one shared place**, `scripts/lib/trackScope.mjs` (reused, not added beside:
      `resolveTrackScope` for tools that iterate geometries, `resolveTrackScopeIds` for tools that
      iterate names) — seven were already on it, **21 were wired here**, including the file-reading
      `-sum` analysers the 2026-09-26 block left alone: their scope is still a list of TRACK names, so
      the registry is the known set. Each of the 28 was run with `--tracks=all` and with
      `--tracks=`: **exit 2, the refusal naming what was asked and what exists, 0 bytes on stdout.**
      An EMPTY `--tracks=` is now refused rather than read as "every track", and
      `viewer-invariants.mjs` calls the shared place instead of keeping the original copy of its
      wording. **What keeps it closed:** `scripts/lib/trackScopeWiring.test.mjs` fails if any script
      outside the race hull reads a `tracks` flag without importing the shared place.
      ★ **TWO ARE LEFT, BY RULE, AND NAMED:** `outcome-phase-window.mjs` and `pair-reach-census.mjs`
      import `raceCore.js` directly, so they are race-hull DRIVERS and `engine-reach.mjs` counts their
      whole import closure. Wiring them put `trackScope.mjs` into the hull (measured:
      `engine-reach --check` answered *3 paths can change the race*), so they were reverted; the
      wiring test pins `trackScope.mjs` OUTSIDE the hull. `outcome-phase-window` already refuses an
      empty or unknown scope with exit 2 on its own. **`pair-reach-census` does not:** its documented
      `--tracks=a,b` goes to `loadTracks({ only })`, which matches ONE id, so any multi-track scope
      prints nothing and exits 0 (measured on master). That is a defect of one tool, not of the
      shared place, and it is named here rather than fixed with a second copy of the refusal.
      **Not claimed either:** a valid scope whose DATA is missing (a `-sum` analyser pointed at a
      `--dir` with no files) still prints "NO FILE" rows and exits 0 — that is the data half, a
      different question from the scope. *The row as it stood:*
      **A SWEEP THAT ASKS FOR RACES AND GETS NONE STILL PRINTS A TABLE AND EXITS 0.**
      ★★ **RETARGETED 2026-09-25 — the DRIVER half is done and the row no longer claims it.** A
      truncated race now throws (`scripts/lib/raceDriver.mjs:627-635`), so the original framing —
      *"44 call `runRace` and exactly one reads its return value"* — describes a problem that has been
      answered at the source and is deleted here rather than left to look unbuilt.
      **What reproduces today is the SCOPE half:** a tool handed a track name that matches nothing
      filters its work list to empty, prints a full table with zero data rows, and exits 0. That is
      the failure the guard on the viewer harness catches for itself and nothing else does.
      ★ **The row now asks for ONE shared place** that validates a track name against the registry
      and refuses an empty scope, used by the tools that take `--tracks`, rather than the same check
      copied per tool.
      ★ **Deleted as stale: "the guard is NOT wired into CI, verify or a hook."** `scripts/verify.mjs`
      makes `viewer-invariants` the pre-merge gate guard, so that sentence has been false for weeks.
      Establishes it: [HARNESS-LOUD-ZERO-1](../reports/evolution/HARNESS-LOUD-ZERO-1.md).
      **NEEDS: BUILDING** — the design and its measured cost (0 of 1,140 cells on today's master) are
      in the report.

      **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** unbuilt. Re-counted today: `runRace` is exported from `scripts/lib/raceDriver.mjs:414` and **exactly one** caller reads its return value — `scripts/raceDriver.test.mjs:157`, the driver's own test. Waiting on BUILDING.

      **NEXT OCCURRENCE, 2026-09-04 — `--tracks=all`.** A run asked the viewer harness for all ten
      tracks, got a track list of length zero, **reported 0 races in 52 s and exited clean**.
      ★ **RE-MEASURED ON THE NIGHT OF 2026-09-04 BY REMOVING THE NEW GUARD AND RE-RUNNING IT, AND IT
      IS WORSE THAN THAT ENTRY SAYS: the run exits 0 in 43 s and prints
      `Every frame of every race swept satisfied all five invariants. PASS`.** It does not merely
      fail to answer — it answers PASS, over zero races, in the voice the gate uses when it has
      checked everything. That is the cost, and it is not the 43 seconds. **The mechanism,
      established at source:** `scripts/viewer-invariants.mjs` filters
      `geometries().filter((g) => trackArg.split(",").includes(g.id))` — no geometry has the id
      `all`, so an unknown name filters to nothing and nothing downstream asks why. It is the same
      class as the entry above and a DIFFERENT instance of it: this one loses the races before any
      race is driven, so `runRace`'s return value could not have caught it either.
      **Guarded 2026-09-04 (night chain, piece E)** at that harness only — a zero-length scope and an
      unknown track name both fail loudly, naming what was asked for and what was found. The guard is
      NOT wired into CI, verify or a hook; that is its own order and has not been given. Every other
      `--tracks` entry point named in the piece-E report still has the defect.

      **VERDICT 2026-09-25 (BACKLOG-TRUTH-1) — STILL OPEN, and the figures have GROWN.** Re-counted at the
      tree today, not carried: `runRace` is exported from **`scripts/lib/raceDriver.mjs:491`** (the
      entry says `:414`; the line moved, the mechanism did not) and **exactly one** caller still reads
      its return value — **`scripts/raceDriver.test.mjs:157`**, the driver's own test. The
      surrounding numbers are larger than when the row was written: **82 files import the driver**
      (was 56) and there are **71 `runRace` call sites** (was 44). Unbuilt.

      **VERDICT 2026-09-25 (WORKBENCH-THREE) — NARROWED. One shared place now exists and three
      callers are on it; the row claims only the callers that are not.**
      ★ **The shared place:** `scripts/lib/trackScope.mjs`, `resolveTrackScope()`. It validates the
      requested scope against the tracks that exist and REFUSES by name — naming what was asked for,
      what the repository has, that there is no "all", and why exiting 0 would be wrong. **The
      wording is not new:** it is taken from `scripts/viewer-invariants.mjs:313-331` and `:353-362`,
      which already guarded exactly this, rather than invented beside them.
      ★ **Wired, and each PROVEN to refuse (exit 2) where it used to exit 0:**
      `line-visible-truth.mjs`, `pan-lag-account.mjs`, `endgame-width-truth.mjs`.
      ★ **SABOTAGE, both ways:** with the refusal disabled, `--tracks=all` prints the full headers
      with zero data rows and exits **0** again; restored, it exits **2**. A valid scope
      (`--tracks=river-run`) is unaffected — real rows, exit 0.
      ★★ **TWO OF THE FIVE NAMED CALLERS WERE ALREADY GUARDED, and were left alone.**
      `company-spread-sweep.mjs:160` refuses with exit 2 and names what is missing and what is
      available; `zoom-rate-truth.mjs:174` throws. Neither is a silent zero, so neither was changed —
      the second is louder than it needs to be rather than quieter.
      ★ **WHAT REMAINS, and why it was not forced:** several tools under `scripts/diag/` take a scope
      in a DIFFERENT shape — `aim-levers.mjs:78` is a single-track `Map.get`, `binding-census.mjs:10`
      iterates every track with no scope at all. Passing the scope through is not enough for those,
      so by this block's own rule they stop here and are named rather than half-converted.

      ★★ **NARROWED FURTHER 2026-09-26 by NIGHT-2026-09-26 PIECE 4.**
      `scripts/lib/trackScope.mjs` grew a second entry point, `resolveTrackScopeIds`, aimed at
      the diag shape (iterate ids, look each up per iteration via `Map.get`). Same refusal wording,
      same exit code, same provisions — one home, two doors, not two homes. Five diag tools brought
      under the refusal (`company-ceiling-who`, `company-under-floor`, `endgame-spec`,
      `headcount-price`, `sprite-premise`); the sabotage arm on each was verified (`--tracks=nope`
      / `--track=nope` → exit 2 naming the ten known tracks; a valid scope still produces rows).
      Ten file-based `-sum.mjs` analysers were NAMED and left alone — their scope reaches
      `readFileSync(--dir=...)` rather than `loadTracks()`, so they have no natural "known set" to
      validate against. Report:
      [TRACKSCOPE-DIAG-REACH-1](../reports/evolution/TRACKSCOPE-DIAG-REACH-1.md).

- [x] ★ **TENANCY — CLOSED 2026-10-01: THE BOUNDARY WILL NOT BE BUILT (decision of the owner,
      2026-10-01).** Organizers on one installation share everything that is shared today; races stay
      scoped per team exactly as already built (`server/src/routes/races.js:69`, `:91`). This
      supersedes the boundary decided on 2026-09-25 and the order decided on 2026-09-27, both kept
      below as they stood. **The survey and the build plan T1–T8 are archived as the tag
      `archive/tenancy-survey-1`** (`042f06cc`, `reports/release/TENANCY-SURVEY-1.md` in that tree);
      nothing from it was built. What an operator needs to know is in [DEPLOYMENT.md](DEPLOYMENT.md),
      *What organizers on one installation share*. *The row as it stood:*
      **TENANCY — what is scoped and what is not. (Two rows until 2026-09-25: this and
      "Per-tenant localStorage namespace or server-side data isolation", folded in here as one
      subject.)**
      **SCOPED TODAY:** races. `server/src/routes/races.js:127` and `:142` filter by the team stamped
      on the request from the user's own database record, so a race is visible to its author's team
      and to no other, decided on the server.
      **NOT SCOPED:** `server/src/routes/tracks.js`, `brands.js`, `racers.js` and `playerGroups.js` —
      every organizer shares one set of each.
      **Branding profiles exist** as a feature (`brands.js`, CRUD at operator level and above, logo
      upload, serve and delete); what does not exist is one set of them PER organizer.

      **VERDICT 2026-09-25 (BACKLOG-TRUTH-1) — NARROWED — BRANDING PROFILES exist, ISOLATED TRACK SETS do
      not.** `server/src/routes/brands.js` is a built feature: brand CRUD at operator level or above,
      with logo upload, serve and delete, and admin promote/export.
      **The isolation half is absent:** `server/src/routes/tracks.js` contains **zero** occurrences
      of "team" — tracks are not scoped to an organizer at all. **The row now claims the isolated
      track sets only.**

      ★★ **THE BOUNDARY — DECIDED BY THE OWNER, 2026-09-25. The row STAYS OPEN: this is the shape
      of the work, not its completion.**

      ★★ **AND THE ORDER IS DECIDED, 2026-09-27: BUILD THE BOUNDARY BEFORE A SECOND ORGANISER IS
      INVITED.** The boundary itself is unchanged from 2026-09-25; what is settled now is that it
      comes first. The alternative reading — invite, and accept that everything but races is common
      until the work is done — is rejected.
      ★★ **A WARNING THAT TRAVELS WITH THIS ROW.**
      `server/src/routes/crossTeamAccess.audit.test.js` is green, **and it asserts today's truth
      INCLUDING WHERE THAT TRUTH IS "NO SCOPING"** — it pins both that team B cannot read team A's
      races and that six of seven modules carry no team vocabulary at all. That is correct for an
      audit probe and **wrong the day the boundary is built.** Nobody may read that green as a
      boundary that exists, and **whoever builds the boundary changes that test in the same
      commit.**

      **PER TEAM** — each team has its own and sees no other team's:
      - **brands** (branding profiles)
      - **player groups**
      - **tracks the team itself created**

      **SHARED** — one set for everybody, not duplicated per team:
      - **the shipped tracks**
      - **the racer types**

      ★ **So "team-created" is the line inside tracks**, and it is the only place in the boundary
      where one collection splits two ways. A shipped track is common ground; a track a team drew is
      theirs. Nothing in the tree distinguishes the two today — `server/src/routes/tracks.js` contains
      **zero** occurrences of "team" — so that distinction is part of the work, not a filter waiting
      to be switched on.

      ★★ **THIS IS PREPARATION, NOT A DEFECT.** Nothing is leaking and nothing is broken. There is one
      team using the system, so an unscoped collection and a scoped one look identical from the
      outside; the boundary is being written down now so that the day a second team exists the answer
      already exists too. **A row that reads like a bug report would be wrong about what this is.**

      ★ **What is true at the tree today, so the starting point is not re-derived later:**
      - **Races are scoped, on the server.** `server/src/routes/races.js:127` pages the list by the
        team stamped on the request, and `:142` takes the team as a required argument to the
        short-key lookup — so a key from another team answers **404**, the same answer as a key that
        was never issued, deliberately, because "forbidden" would confirm the race exists.
      - **Nothing else is scoped.** `tracks.js`, `brands.js`, `racers.js` and `playerGroups.js`
        contain **zero** occurrences of "team" between them (counted 2026-09-25).
      - **A team is deliberately NOT a permission** — `server/src/auth/teams.js:9-12` states it: it
        is data about a user, consulted by neither `requireAuth` nor `requireAdmin`. Scoping a
        collection per team is therefore **not** a matter of adding a role; the boundary and the
        permission system are separate machines and this decision touches only the first.
      - ★ **And a new route cannot be added quietly.**
        `server/src/auth/routePolicyDrift.test.js:133-148` fails on any mutating `/api` route that is
        neither admin-classified nor on the operator+ allowlist, naming each one. So the work below
        will be met by a red test rather than by silence if a route arrives unclassified.

      ★ **THE MULTI-TENANT ARC IS FOLDED IN HERE** (from *Phases 5–7 — the planned server, deployment
      and multi-tenant arc*, and from the collected-wishes line in `OPEN.md`). It was being carried
      as a separate future phase while this row carried the same subject at the tree; they are one
      subject, and the boundary above is what that arc was waiting for somebody to state.

- [x] ★★ **RELEASE-BASICS-1 — delivery basics for the first release. Opened and closed 2026-10-01
      (branch `release/basics`), on the owner's facts of 2026-10-01** (recorded in PART ONE,
      *Delivering to someone else*). Report: [RELEASE-BASICS-1](../reports/release/RELEASE-BASICS-1.md).
      (a) **Install, update and roll back from a release download — ONE home,
      [DEPLOYMENT.md](DEPLOYMENT.md), FOLLOWED LITERALLY:** an older commit installed from GitHub's
      archive, data created, updated, rolled back; sign-in, a session from install time and the
      created record checked after every step. Following it literally failed in three places, all
      fixed: the setup `curl` had no `Origin` header (`403 origin required` under production
      settings); the client install needs `--include=dev` once the settings file is loaded
      (`NODE_ENV=production` skips `vite`); `npm run status` exited 127 on a libuv assertion after
      a pass (now `process.exitCode`). The Docker path was not re-run.
      (b) **`npm run backup`** (the existing tool and its refusal to write into the data directory;
      target from `RA_BACKUP_DIR`) and **`npm run status`** (health route, free disk, writable data
      directory, newest backup's age; exit 1 on any failure). Tests for both, each sabotaged once.
      (c) **`RA_BIND_ADDRESS`** — an IP address the API listens on; **unset is today's call,
      unchanged**; tested by listening on both values. B4 stays open on the default.
      (d) two read-only inventories, which opened the PERSONAL DATA and DELIVERY PLAN rows.

- [x] ★★ **B2 — THE DATA AND ITS BACKUP END UP ON ONE MACHINE. — CLOSED 2026-10-01 by
      RELEASE-BASICS-1 (b)**, which built what the decision below says the work owes: a CONFIGURABLE
      destination (`RA_BACKUP_DIR`, read by `npm run backup` and `npm run status`) and the
      documentation of how to set it ([DEPLOYMENT.md](DEPLOYMENT.md), *Backups, and the status
      check*). The install layout there also puts the data OUTSIDE the release directory, and
      `npm run status` fails when the newest backup is older than 26 h, so a scheduler notices a
      backup that stopped. Moving the archive to another disk stays the operator's choice, as
      decided. *The row as it stood:* `scripts/backup.mjs:186` refuses
      to write the archive inside the data root and `:320` requires `--out`, so the tool is doing
      its part. But *outside the data root* is not *another disk*, and `docker-compose.yml:48-55`
      bind-mounts the data directory out of the repository checkout with **no production compose in
      the tree**. A disk loss takes the races and the archive together.
      ★ The round trip itself is PROVEN: export → wipe → restore, **14 of 14 scalar fields plus
      names, results, winners and worldConfigs, nothing lost** (§8.2).

      ★★ **DECIDED 2026-09-27: THE PRODUCT DOES NOT DECIDE WHERE THE BACKUP GOES.** Each operator
      of the server chooses his own destination; the project prescribes none and ships no default
      pointing anywhere in particular. **What the work owes is therefore a CONFIGURABLE destination
      and documentation of how to set it — nothing more.**
      ★ **Why that is the right shape and not a dodge, in two facts:** on a Windows machine an
      operator can point it at a folder that syncs to a cloud drive, and the syncing is then not the
      project's business at all; on a rented server no such folder exists and he must point it at
      whatever he can reach. **One prescribed destination could not have served both.**
      ★ **The one destination rule that IS the product's business already holds:** the tool refuses
      to write the archive inside the data root (`scripts/backup.mjs:186`, §6.10), because a copy
      beside the original is not a second copy.
      ★ **This row no longer waits on anything from the owner** — noted because it used to. Not
      built here.


- [x] ★ **The Browser gate was RED on master — the merge of `fix/particles-visibility` (`fc4dd636`).** Opened and closed
      2026-10-01, by MASTER-GREEN-1 (branch `fix/master-green`).
      **What failed.** The production browser arm (fast set, run 36785405858): 2 failed, 108 passed. CI itself was green.
      1. `client/e2e/b1617-smoke.spec.js:44` "Track Editor loads without JS console errors" — strict mode violation,
         `locator('canvas')` resolved to 2 elements. **Why:** since PARTICLES-VISIBILITY-10/12 the Track Editor renders
         two canvases, the track view and the race view (`TrackEditor.jsx`); a bare `canvas` locator is ambiguous. The
         ship ran `verify -- --premerge`, which does not run the browser suite, and the suite was not run before merging.
      2. `client/e2e/d11-ux-verification.spec.js:182` (V8) — `apiRequestContext.get: socket hang up` on `GET /api/tracks`.
         Run again 5 times on the production arm: 5 of 5 passed, and it passed in the full local fast set. Recorded as an
         intermittent; cause NOT PROVEN; not changed.
      **What fixed it:** both Track Editor locators in `b1617-smoke.spec.js` (lines 44 and 58; 58 used `.first()` and so
      depended on the DOM order) now name the editor canvas by its label, `canvas[aria-label^="Track editor canvas"]`.
      No other spec in `client/e2e/` locates a bare `canvas` on the Track Editor route (the others use
      `canvas.race-canvas` on the race screen). Test-only; the production arm's fast set locally: 110 passed, 0 failed.
      ★ **The lesson:** a change to a screen's markup needs the production browser arm run before merging, because
      `verify` does not run it.

- [x] ★★ **PARTICLES-VISIBILITY-1 to -13 — dust, rain and the other track effects showed only sometimes; the Track
      Editor could not show how they look in the race.** Opened 2026-09-28, closed 2026-10-01 by the merge of
      `fix/particles-visibility`.
      **The owner's approval, 2026-10-01:** he looked at the branch on the production preview and approved it.
      **The owner's decisions on record:** 2026-09-28 — rain falls over the whole track and its amount is his; the
      finish burst stays as it is; the fix covers every effect; every effect reaches from off to many and never makes
      the race stutter; lower the fireflies maximum, look unchanged; every amount shows 0–100 (0 off, 100 the maximum,
      linear). 2026-09-29 — a preview at race-camera distance, effects not re-sized or re-counted; two switchable
      views and a test race with the unsaved settings, nothing stored until Save, 40 racers of the track's type, the
      track's length. 2026-09-30 — fix the known faults before he looks.
      **What closed it, one line per piece** (each report is the detail):
      1. [PV-1](../reports/particles/PARTICLES-VISIBILITY-1.md) — measured on his race VY7KKE: dust culled with the wrong axis scale, rain
         spawned in a canvas-sized corner of the world; the finish-burst complaint NOT PROVEN.
      2. [PV-2](../reports/particles/PARTICLES-VISIBILITY-2.md) — fixed: the cull tests each axis with its own scale, a finished racer's
         dust fades out, every track effect covers the whole track.
      3. [PV-3](../reports/particles/PARTICLES-VISIBILITY-3.md) — every effect's amount from off to a measured maximum; an opacity control
         for every racer trail; the server's effect cap raised to match.
      4. [PV-4](../reports/particles/PARTICLES-VISIBILITY-4.md) — effects draw only what is on screen, cheaper where measured to help;
         ceilings re-measured.
      5. [PV-5](../reports/particles/PARTICLES-VISIBILITY-5.md) — the pre-start flight measured: mud and dust add no stutter, fireflies
         lower the frame rate evenly, the flight never takes longer.
      6. [PV-6](../reports/particles/PARTICLES-VISIBILITY-6.md) — no lower fireflies maximum passed a strict rule; nothing set.
      7. [PV-7](../reports/particles/PARTICLES-VISIBILITY-7.md) — fireflies maximum 250 under a corrected rule (median and p90 against ten
         baseline runs).
      8. [PV-8](../reports/particles/PARTICLES-VISIBILITY-8.md) — every amount on one 0–100 level scale; storage unchanged, an untouched
         amount saves byte-identical.
      9. [PV-9](../reports/particles/PARTICLES-VISIBILITY-9.md) — Seatrack's bubbles at level 10: 2 on screen, count not size; the editor
         preview now places and draws effects in the world, as the race does.
      10. [PV-10](../reports/particles/PARTICLES-VISIBILITY-10.md) — a race-view panel at the race camera's own racing zoom; same zoom and
          density as the race, MEASURED.
      11. [PV-11](../reports/particles/PARTICLES-VISIBILITY-11.md) — the panel's track lines, three racers at race size (MEASURED equal) and
          its area framed in the main view.
      12. [PV-12](../reports/particles/PARTICLES-VISIBILITY-12.md) — a Track / Race view switch and a test race with the unsaved effects;
          MEASURED to store nothing, with a control.
      13. [PV-13](../reports/particles/PARTICLES-VISIBILITY-13.md) — the false "An unsaved track … was found" fixed (each load wrote two
          drafts); the one-off red run of `fingerprint-default.test.mjs` measured, then fixed on master by
          FINGERPRINT-DEFAULT-FLAKE-1.
      **Left as is** — noticed in the reports, not changed, and deliberately not opened as rows:
      - The finish-burst complaint stays NOT PROVEN; the burst is unchanged by his decision (PV-1).
      - Racers' dust is faint (contrast about 1.3), and Sand dust stays faint even at opacity 1.0 because of its colour
        (PV-2, PV-3).
      - The race reads surface classes from the browser cache, filled only by screens that load them (PV-3).
      - The racer edit modal's overrides are three hard-coded cloud fields, not the schema (PV-3).
      - Rain, stars and wave are capped below "clearly many" by frame cost on the test machine; the ladders stopped at
        the levels tried (PV-3, PV-4).
      - Mud, dust and fireflies are one frame step slower in the whole-track worst case at their maxima, and a slow frame
        slows the race itself (PV-4).
      - A pre-rendered sprite drawn with `drawImage` measured slower than `arc` + `fill`; the racer-trail generators
        were not converted (PV-4).
      - The test machine flips between about 60 and 30 fps within a batch, and single-frame spikes of 250–400 ms occur at
        the ceremony's start with or without effects (PV-6, PV-7).
      - Level 1 is coarse for the per-minute effects, so a small stored amount cannot be set again once its slider has
        moved; the schema step no longer shapes that slider; its label still says "Count" (PV-8).
      - On an open track the editor's whole-track view and the race's venue shot differ in scale and shape; the editor
        draws effects over its track lines and on a darker background than the race (PV-9).
      - The race view shows the ordinary racing shot only, without the finish gate, lights, trails or name tags; it
        recentres on track points only; boundary-mode tracks use the reference corridor width; its background builds a
        darkened world-sized copy (about 100 MB on Seatrack) (PV-10, PV-11).
      - The reference racers assume a 40-racer field and wear the default coat; the editor's lines are heavy at race
        zoom; a 300-px corridor's edges fall outside the view (PV-11).
      - A test race runs the saved geometry, not unsaved point edits, and draws a fresh seed each time;
        `loadCameraConfig` may prune stored camera keys equal to their defaults, as it did before (PV-12).
      - Effects, lights and the background are not in a draft, by that module's design; a reload drops the track from
        the address (PV-13).
      - Noticed and later resolved within this row: the bubbles cap (PV-2 → PV-3), effects drawing off-screen items
        (PV-3 → PV-4), and the false draft message (PV-12 → PV-13).

- [x] ★ **CI was RED on master — the client "Security audit gate" (`c4a869c0`).** Opened and closed 2026-09-30, by
      AUDIT-2026-09-30.
      **What failed.** Four HIGH advisories, published after the day's scheduled audit had passed, blocked
      `scripts/audit-gate.mjs` in the *Client checks* job — on the merge of FINGERPRINT-DEFAULT-FLAKE-1, which changed
      no package file (the master before it, `7a8166f8`, failed the same gate). All four are in DEV-ONLY packages:
      - `brace-expansion` 5.0.9, via `eslint-plugin-react` → `minimatch` — GHSA-qhr7-859c-m2p7 and GHSA-6j4f-fj2g-mc7p
        (denial of service by uncontrolled recursion); vulnerable up to 5.0.11.
      - `undici` 7.29.0, via `jsdom` — GHSA-rfgv-xxqx-mfg5 (denial of service) and GHSA-w293-vg96-wgc3 (TLS
        certificate validation bypass); vulnerable up to 7.29.0.
      The server tree had no high advisory.
      **What fixed it: two overrides in `client/package.json`** — the existing `"brace-expansion"` raised from
      `^5.0.9` to `^5.0.12`, and `"undici": "^7.30.0"` added (`jsdom` asks for `^7.24.5`, so it stays in range) — and
      the lockfile re-resolved (12 lines). Installed afterwards, checked in the tree rather than trusted from npm's
      exit code: `brace-expansion@5.0.12`, `undici@7.30.0`. Client gate 0 high (3 moderate, advisory only), the full
      client suite (4,778 tests) green, lint and build clean, server gate 0 high.
      ★ **Left on purpose:** the three MODERATE client advisories, one of which (`vitest`, `@vitest/mocker`) would
      need the vitest 4 → 5 major; the gate does not block moderate, and a major is its own decision. No allowlist
      entry was added — the advisories were FIXED, not waived.
      ★ **2026-10-19 (A7-03 piece 2, vitest 5): the `undici` override is removed.** jsdom 30 asks for
      `undici ^8.12.1`, past both advisories, and the override would have held it at 7; installed: `undici@8.12.2`,
      `npm audit` 0. The vitest 4 → 5 major this entry left for later is the same piece.

- [x] ★ **`scripts/fingerprint-default.test.mjs` went red ONCE in a premerge run.** Opened 2026-09-30 by
      PARTICLES-VISIBILITY-13 piece B, closed 2026-09-30 by FINGERPRINT-DEFAULT-FLAKE-1.
      **What it was.** Seen 2026-09-29 in PARTICLES-VISIBILITY-12's second `verify --premerge` run: *"CONSEQUENCE:
      the same flag AFTER a label is accepted and reaches the sim"* failed in 2,805 ms with an EMPTY stdout. It did
      not come back in 40 repeats (30 alone, 10 in the script suite), so the first pass changed nothing.
      **The cause, in the harness.** It ran the script with `spawnSync` and a fixed 2,500 ms `SIGKILL`, and the
      verdict was whether the awaited line had reached stdout by then. The line comes ~60 ms after start on an idle
      machine; under verify's parallel load a Node start can take longer than the whole deadline, and then a
      correct script read as a failure.
      **What closed it: the harness waits for the OUTPUT, not a clock** — it spawns asynchronously, settles as soon
      as the awaited line appears (or the child exits), kills the child, and keeps a 30 s cap only to fail a script
      that never prints the line, with a message that says so. Test file only; no product code, no fingerprint.
      Afterwards, all green: 30 of 30 runs alone (the positive case now settles in 91–223 ms instead of always
      waiting out 2.6 s), 10 of 10 runs of the full script suite (305–547 ms), and 5 of 5 `verify --premerge` runs with
      the script suite passing in each. Those five route only 15 guards for a test-and-docs change, so they carry less
      load than the failing run had; under an added client-suite load the new harness settled in 207–679 ms — and the
      OLD harness also passed 10 of 10 there, so the original red run was never reproduced. The fix removes the clock
      from the verdict; it does not prove the cause. Sabotaged twice — the line never printed (red at the 30 s
      cap: *no "extra sim args:" line within 30000 ms — stdout was: ""*) and a wrong line printed (red on the match,
      209 ms) — then restored.
      ★ **Left as it was, on purpose:** the two ABSENCE cases (*no arguments*, *a bare word*) still watch a 2.5 s
      window, because nothing the script prints can confirm an absence early. Under load they can only pass without
      proof, never fail falsely; proving them would need a marker in the script itself, which this piece did not
      touch. Report: `reports/particles/PARTICLES-VISIBILITY-13.md` §B on branch `fix/particles-visibility`.

- [x] ★★ **CI was RED on master — `scripts/migrate.test.mjs` could not resolve `bcrypt`.** Opened and
      closed 2026-09-24, by FIX-CI-MIGRATE-TEST-DEPS.
      **What it was.** PIECE 4 (`6a379b1d`) gave `buildDefaultMigrations()` an eager
      `await import` of `server/src/auth/migrateTeams.js`, which imports `usersStore.js`, which
      imports `bcrypt`. The CI job *"Living-doc guards + script tests"* installs the ROOT tree only
      — on the standing assumption its own comment in `.github/workflows/ci.yml` states, that the
      script suite has no external dependencies — so merely BUILDING the registry threw
      `ERR_MODULE_NOT_FOUND`. 625 tests, 620 pass, **1 fail**, on every push to master including
      docs-only ones. It was green locally the whole time, because the server tree is installed here.
      **What closed it: the import is LAZY now**, moved out of `buildDefaultMigrations()` and into
      the migration's own `run()`. Building the registry costs nothing; only RUNNING the migration
      needs the server tree.
      ★ **The sibling import stayed put on purpose.** `server/src/auth/teams.js` imports NOTHING, so
      the observable-state probe still resolves with no server dependency installed — which means
      the probe test **runs** in CI rather than skipping. That is why the lazy import was preferred
      over the skip-with-reason pattern `backup.test.mjs` uses for `better-sqlite3`: a test that
      always skips in CI protects nothing in CI.
      **Proven in the condition that actually failed**, not locally: with `server/node_modules`
      renamed aside, the script suite is **625 tests, 622 pass, 0 fail, 3 skipped** and the probe
      test PASSES; restored, **624 pass, 0 fail, 1 skipped**.
      ★ **The rule this leaves behind:** a script under `scripts/` may reach into `server/` for work,
      but never at module- or registry-BUILD time. The guards job will not have those dependencies.

- [x] ★★ **Q-22b — editing an existing track is drafted too.** Closed 2026-09-24, the half split out
      the day before rather than implied. The key is now **per track**, the shape Q-22 specified when
      it was written: `racearena:trackEditor:draft:new` for a fresh drawing,
      `…:draft:<serverId>` for an edit.
      ★ **Why the first half could not just be widened:** a single key cannot hold two tracks' drafts.
      Open track A, draw, open track B, and B would overwrite A with nothing to say so — which is why
      the write was gated to new-track mode rather than left to store drafts nobody would ever be
      offered. With separate keys the gate is gone and both modes draft.
      ★ A draft written by a pre-Q-22b build is **cleared** on mount rather than left in storage for a
      week being offered by nothing.
      **128 editor tests green**, including the one that is the whole point: two tracks' drafts
      round-trip independently and neither lands in the `new` slot.

## Small fixes closed by POLISH-2026-09-24B

- [x] **Q-22 (the new-track half) — a crash can no longer lose a hand-drawn track.** Closed
      2026-09-24. `client/src/screens/TrackEditor/trackEditorDraft.js` keeps the drawn geometry in
      `localStorage` and the editor OFFERS it on mount rather than restoring silently — restoring
      over something already started would be its own way to lose work. Cleared on a successful save,
      keyed off `useTrackIO.js:130`'s existing `setIsDirty(false)` rather than a second success path.
      Nine tests cover the round trip, the refusal to write an empty draft over a real one, corrupt
      JSON, an unknown version, points that are not points, the age limit, and storage that throws.
      ★ **Scope, stated rather than implied:** this is the NEW-TRACK half. Q-22's per-track key for
      load-mode editing is **Q-22b in PART ONE**.

- [x] **Q-24 — `isDefault` immutability through PUT is now explicitly tested.** Closed 2026-09-24.
      ★ **The behaviour was ALREADY CORRECT: this was a test gap, not a defect, and it is recorded as
      such rather than dressed up as a fix.** `PUT /api/tracks/:id` spreads the client body and then
      writes `isDefault: existing.isDefault` AFTER it (`tracks.js:542`), so a client-sent value is
      discarded — but nothing asserted that, and restructuring the handler could have dropped the
      line silently, which is exactly what the audit feared. Two tests now cover both directions: a
      default track cannot be un-defaulted, and a non-default one cannot promote itself.
      ★ **HONESTY PROOF, run rather than claimed:** deleting that line turns BOTH tests red; with it
      present both pass. A test that would pass without the protection is not testing the protection.

- [x] **Q-20b — the server test cleanup survives Ctrl+C.** Closed 2026-09-24. `afterAll` only runs
      when a suite ENDS NORMALLY, so an interrupted run left every track and backup file the suite
      created in the real data directory. A `SIGINT`/`SIGTERM` handler now removes them
      synchronously. ★ **It does the FILE half only**, deliberately: on a signal the process is going
      away and an awaited HTTP round-trip may never resolve, so what can be guaranteed is done and
      what cannot is not attempted. ★ **And it re-raises the signal** rather than swallowing it — a
      test harness that makes Ctrl+C stop working is worse than one that leaves files behind.

- [x] **Q-20c — `.tmp` orphans from an interrupted atomic write are swept at boot.** Closed
      2026-09-24, `server/utils/sweepOrphanTmp.js`. `atomicWriteJson` already cleans up after the one
      failure it anticipates (a transient OneDrive `EPERM` on rename); what it cannot clean up is the
      process dying between the write and the rename. ★ **They are inert but not harmless**: they
      accumulate, and `scripts/backup.mjs` copies the data root whole, so an orphan from a crash in
      March is still being archived in September. ★ **Boot is the only safe moment** — nothing is
      mid-write — and it runs before `createApp()` so it cannot race a live write and delete a tmp
      that was about to be renamed. Removes only `*.tmp`, never a directory, and is non-fatal in
      every direction including the OneDrive `UNKNOWN(-4094)` this project has actually hit. 6 tests.

- [x] **Q-25 — a track that saves while its background does not now SAYS which half failed.** Closed
      2026-09-24. The save and the image upload are two server calls that fail for different reasons,
      and one `catch` covered both, so a background failure reported the same *"Server unreachable"*
      as a track that never saved — leaving the person unable to tell whether their geometry was
      safe. It is: the track is already on the server by then. The upload now has its own `try`, and
      the message says the track was SAVED, names why the image did not land, and tells them Save
      retries just the image. ★ It deliberately does NOT show "Saved ✓" or mark the editor clean,
      because something they asked for did not happen.

- [x] **Q-26 — an out-of-range min/max in the Dev Screen is refused OUT LOUD.** Closed 2026-09-24.
      `if (v > config.minScale) set('maxScale', v);` meant a typed value outside the range did
      nothing at all — indistinguishable, on screen, from one that was accepted.
      `RangeRejectionNotice.jsx` now says what was rejected and why, and clears when a valid value
      lands. ★ **Reused rather than invented:** the amber treatment is the Dev Screen's existing
      warning style (`DynamicsTuningSection.jsx:69-77`). 3 tests, and the one that matters asserts
      the rejection is VISIBLE — the value was always rejected; only the silence was the defect.

- [x] **Q-28 — a helper that clears the dead `.git/worktrees` registrations.** Closed 2026-09-24,
      `scripts/worktree-stubs.mjs`. ★★ **It only ever touches `.git/worktrees/<name>`, and that is the
      whole safety argument**: a scratch worktree's `node_modules` is a JUNCTION to the real one, and
      deleting a CHECKOUT follows it and hollows the real one out — this repository has been bitten
      by exactly that. Nothing here removes anything outside `.git/`. It exists because
      `git worktree prune` fails with EPERM under OneDrive, and because `git worktree list` HIDES a
      registration whose checkout is gone, which is why 18 of them had accumulated unnoticed. Listing
      is the default; `--remove` is opt-in. **All 18 removed, `git worktree list` clean.** 6 tests,
      one of which asserts the checkout survives.

- [x] **Q-29 — saving a track with no background now says so.** Closed 2026-09-24. A NEW track
      already refuses without one; an EXISTING track saved without one was allowed and silent, and
      then raced on a blank backdrop with nobody told why. ★ It is rendered as a HINT and styled
      apart from the error channel, because telling someone their work failed when it did not is its
      own defect.

## Measured and closed by NIGHT-2026-09-24C

- [x] ★★ **"Road edge out of frame" IS NOW A STANDING NUMBER — and it is 77.3%.** Closed 2026-09-24
      by NIGHT-2026-09-24C piece 1. The instrument the item was waiting for exists:
      `reports/evolution/road-edge-data/road-edge.mjs`, committed with its data, ten tracks x ten
      seeds at the SHIPPED `quiet` stage.
      **195,135 of 252,428 corridor-guarantee frames — 77.3% — have the road edge out of frame.**
      Per track it runs from **searound 36.2%** to **mountainstreet 97.6%**; the median fraction of
      the track width that fits is **0.444 on mountainstreet** and 0.482 on river-run, i.e. less than
      half the road.
      ★ **Against the control the item argues from** — 45.9% of Mountainstreet frames — today's
      reading for that track is **97.6%**. ★★ **They are NOT directly comparable and this does not
      claim a regression**: the control was measured with the corridor guarantee FULLY ACTIVE, this
      is the shipped configuration, and the two are different worlds. What is now true is that a
      standing number exists where only an impression did.
      ★ **The denominator is corridor-guarantee frames only**, because that is the guarantee that
      promises the road; counting LEADER_ZOOM frames would dilute the rate with frames nobody claimed
      anything about.
      ★ **Sabotage passed:** blinding the detector collapses every count to zero (0 corridor frames
      against 5,298 in the control).
      ★★ **What it does NOT establish, and why nothing was changed:** the item asked for a NUMBER, and
      a number is what it got. **Whether 77.3% is bad is not a question this instrument can answer** —
      the fraction is measured perpendicular to the heading from the anchor, and a viewer's sense of
      "the road ran off the screen" is not the same quantity. **No camera change of any kind was
      made.** Any remedy is his.
      ★★ **DECIDED 2026-09-24 by the owner: the road edge does not have to be visible — what the
      frame owes is the racers.** The measured 77.3% is **ACCEPTED as it stands**, across its whole
      range from 36.2% to 97.6% and at a median fitted width of 0.444 of the road. **This row is
      therefore closed as DECIDED, not as a measurement still awaiting a verdict**, and **no framing
      work follows from it.**

## Closed by the owner's decisions of 2026-09-25

*Recorded on the day he gave them. Each row states the decision and its date — and where the row it
closes made a factual claim, what that claim really was when it was checked at the tree.*

- [x] ★★ **THE COLLECTED WISHES — CLOSED, REOPENABLE. The owner, 2026-09-25.** Four pieces of
      work that had real shapes and no owner's word behind them come off the list. **CLOSED,
      REOPENABLE is not the same as dropped:** `B-UX4` above was DROPPED and will not come back;
      these four are simply not on the list until he asks for one, and a sentence from him puts any
      of them back exactly as it stood. Their content is moved here, not deleted, which is what
      makes reopening cheap.

      ★ **Two of the six that were collected under this heading are NOT closed here, because they
      are alive somewhere else on this list:** the **server / deployment / multi-tenant arc** is
      folded into the TENANCY row (closed 2026-10-01, not built); and **`B-UX3`**, the written reference
      for every dev-screen value, is folded into `B-UX2`, which is COMMISSIONED. Neither is closed
      and neither is dropped — they moved.

      **1 · SURFACE ZONES** — local surface-class overrides inside a track (a puddle on asphalt, a
      mud pit on dirt), with a zone-drawing tool in the track editor.

      > - **Surface Zones** (follow-up phase after Visual Racer Effects) — local surface class overrides
      >   within a track (e.g. puddle on asphalt, mud pit on dirt). Track editor gets a
      >   zone drawing tool; `EditorShape` gets `getZonesAtPosition(t, offset) → Zone[]`. Planned
      >   once Visual Racer Effects is complete.
      >   _(Previously tracked as D6 / RTE reservation — `rteDefinitions` placeholder on SpriteRacerType will be
      >   replaced by Surface Classes; old placeholder cleaned up in VRE-1.)_
      >   **verify:** `git grep -l "getZonesAtPosition" -- client/src` returns nothing — the named API
      >   exists only in prose (checked 2026-08-23), so **still open**.
      >
      >   **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** `git grep -l "getZonesAtPosition" -- client/src` still returns nothing, and the TrackEditor has no zone tool. Waiting on Visual Racer Effects being complete, by its own sequencing.

      **2 · `D8`, THE FULL RACER CONFIG EDITOR** — the coats-edit UI and the sprite-swap UI. The
      basic editor shipped long ago; what closes here is the "full" half.

      > - **D8** — Full racer config editor: coats edit UI, all fields, sprite swap UI.
      >   Builds on override pattern (B-7).
      >   ⏳ **PARTIAL (2026-07-14 audit):** basic racer editing already shipped — `RacerManager.jsx`
      >   (list / create / delete) + `RacerEditModal.jsx` (per-field tuning overrides → localStorage/server).
      >   Still open for the "full" editor: the coats-edit UI and the sprite-swap UI.
      >   **verify:** `git grep -ni "coat" -- client/src/screens/DevScreen/sections/RacerEditModal.jsx`
      >   returns nothing (checked 2026-08-23), so the coats half is **still open**.
      >
      >   **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** `git grep -ni "coat" -- .../RacerEditModal.jsx` still returns nothing, so the coats-edit and sprite-swap halves are unbuilt. Waiting on the B-UX phase, by the order below.

      **3 · `B-UX-ManualFocus`, CLICK-TO-LOCK-CAMERA** — the game master clicks a racer and the
      camera locks to it.

      > - **B-UX-ManualFocus** — MANUAL_FOCUS: game master click on racer locks camera
      >   - Canvas click handler + hit test racer + new MANUAL_FOCUS state in CameraDirector
      >   - Lock UI indicator, unlock mechanism (click empty / button)
      >   - Effort: ~150–200 LOC, new camera state
      >   - Priority: after camera phase (too complex for this phase)
      >
      >   **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** unbuilt — `MANUAL_FOCUS` appears nowhere in `client/src`. Waiting on the camera phase.

      **4 · ONE PARTICLE SYSTEM INSTEAD OF TWO** — consolidating `dustParticles` and
      `surfaceParticles`.

      > - **Dual particle system consolidation** — `dustParticles` (home trail, global pool) + `surfaceParticles` (VRE, per-racer) as separate render paths. Consolidation makes sense after Surface Zones when a third emitter type (zone effects) is added.
      >
      >   **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** both pools still exist — `dustParticles` and `surfaceParticles` are both live in `client/src/screens/RaceScreen/drawing/particleRendering.js`. Waiting on Surface Zones, by its own sequencing.

      ★ **What is deliberately NOT claimed:** that any of the four is a bad idea, or that its own
      verify command has stopped being true. Each one's command still returns what it returned — the
      work is unbuilt, exactly as described. What changed is only that they are no longer presented
      as things waiting to happen.

- [x] ★★ **B-UX4, THE SPRITE-SIZE SYSTEM OVERHAUL — DROPPED BY THE OWNER, 2026-09-25.** Not
      deferred, not parked on a spec: **dropped.** The three concepts it was holding open — override
      as a multiplier, a mixed mode with min/max bounds, a redesign with selectable modes — are not
      going to be built, and the vision discussion the entry was waiting for will not happen.

      ★ **Its content is moved here rather than deleted**, because the entry recorded a real defect
      and the reason it never mattered, and both are worth finding again:

      > **Current behaviour:** per-type overrides (e.g. `displaySize: 50` for Rocket) are absolute
      > values and completely disable auto-scaling (`displaySizeScale = 1`). Sprites can therefore
      > appear too large on narrow tracks — and this was one of the factors behind an incorrect
      > `racersPerRow` value during the D7c diagnosis.
      >
      > **Alternative concepts (spec still pending):** **(a)** override as a MULTIPLIER over auto
      > scaling (e.g. `displaySizeOverride: 1.25` = 25% larger than auto); **(b)** MIXED MODE with
      > min/max limits — auto scaling runs, the override sets an upper/lower bound; **(c)** COMPLETE
      > REDESIGN of the tunable concept — auto and absolute value as selectable modes.
      >
      > Arose during the D7c diagnosis (2026-04-29). Needs a vision discussion before a spec is
      > written. **Priority: low.** Not a UX blocker — only visible with a deliberate `displaySize`
      > override on a large-field, narrow track.
      >
      > **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** waiting on the vision discussion
      > the entry says must come first.

      ★ **Why this is a clean drop rather than a loss.** The entry's own priority line already said
      it: the defect is reachable only by deliberately setting an absolute `displaySize` on a narrow
      track with a large field. Nothing ships in that state, and the D7c diagnosis it confused has
      long since been settled. A concept question nobody has needed to answer in five months is not
      a backlog row, and holding three unbuilt alternatives open costs a reader every time they pass.

- [x] ★★ **THE AUTHORED BEATS STAY AS THEY ARE — DECIDED BY THE OWNER, 2026-09-25.** The camera
      goes on INFERRING the comeback moment from rank history; nothing from the plan is handed
      through to it. The open point this row carried since 2026-08-23 (PART TWO **D14**) is answered,
      and **no work follows from it.** The row is closed, not parked.

      ★★ **ITS BLANKET CLAIM IS CORRECTED HERE RATHER THAN CARRIED ACROSS.** The row said the
      authored beats *never reach the camera* and are *discarded on arrival*. Checked at the tree on
      2026-09-25 that is **no longer true as written**, and the precise version is worth keeping
      because the decision above is what freezes it:

      - **Three beat kinds are authored**, one per hero-curve point — `anchor` (the first), `peak`
        (the middles), `resolve` (the last): `client/src/modules/heroCurveGenerator.js:789-791`.
      - **`anchor` and `peak` reach nothing, in any configuration.** No production file under
        `client/src/modules/camera/` reads either of them.
      - **`resolve` IS kept and IS read.** COMEBACK-CONNECT-1 built the path: the beat is picked up
        on the same walk that already reads the role (`comebackDetector.js:110-117`), stored as
        `_resolveByIndex` (`:117`), and consulted inside `best()` at `:239`, where a plan-named racer
        is not offered before his own resolve beat.
      - **But it decides nothing in the shipped product.** That clause sits behind `g.useBeats`
        (`comebackDetector.js:238`) — which is `comebackUseBeats` (`CameraDirector.js:668`), whose
        shipped default is `false` (`client/src/modules/storage/defaults.js:398`). **At defaults no
        authored beat changes any camera behaviour.** So the row was right about the PRODUCT and
        wrong about the CODE, and the two had drifted apart without the row noticing.
      - ★ **The row's own verify command has flipped.** It read: *"The day a camera file reads a
        beat, this point is answered."* `git grep -n "beats" -- client/src/modules/camera` now
        returns `comebackDetector.js:112`, production code reading a hero's beats. **The day came.
        The answer he gives is to leave the switch off.**

      ★★ **AND ONE PIECE OF EVIDENCE READS BACKWARDS — written down so it is not repeated.**
      `node scripts/diag/comeback-beats.mjs --tracks=space-sprint --seeds=2,3,5`, reproduced today,
      prints `written [#9@resolve 0.7] shown [#9@0.6001]`, `[#38@resolve 0.7] / [#38@0.6001]` and
      `[#15@resolve 0.7] / [#15@0.7137]`. That looks like the beat arriving. **It is not.** What
      crosses to the camera there is the **ROLE** — the cast, which the detector has read since the
      beginning — and `shown` is the camera's OWN inferred progress: **0.0999 EARLY** of the written
      beat at seeds 2 and 3, 0.0137 late at seed 5. The dump is a picture of the inference, which is
      precisely what this decision keeps.

      ★ **What the closed row carried and is not lost:** the owner's 2026-08-23 definition (a comeback
      is a racer STORMING FROM FAR BACK TO THE FRONT) and the retirement of the camera-timing-levers
      proposal that would have shown the slow climb sooner. Both are stated in full in **PART TWO
      D14**, which is their home; this row only pointed at them.

## Closed by the owner's decisions of 2026-09-24

- [x] ★★ **THE SPRITE IS NOT THE CAUSE — CLOSED AS REFUTED, 2026-09-25, on his eye and on the
      measurement, which agree.**
      ★ **His verdict, 2026-09-25.** He watched `space-sprint`, Quick Test seed **9**, stage `quiet`,
      around **35 s**, on a configuration his own badge showed as **0 race / 11 cosmetic** — that is,
      default race settings — and sees nothing wrong.
      ★ **The measurement says the same thing from the other side**
      ([ROCKET-SHAPE-TRUTH-1](../reports/evolution/ROCKET-SHAPE-TRUTH-1.md)): the ratio was swept from
      today's **2.8813** down to **1.0000**, the duck's own shape, at N=30 per cell. The residual went
      **446 -> 166** — and river-run sits at **29**. **A 5.7x gap survives the most extreme physical
      arm, so the sprite shape is not what the residual is measuring.**
      ★ **What IS the cause, and it is not a sprite property:** `space-sprint`'s heading runs
      **|ux| 0.354** against river-run's **0.951**, so a diagonal road is bounded by the frame's
      **720 px height** instead of its 1280 px width. No shape arm can move that.
      ★★ **THE TWO TRAPS, kept because they are the reusable part of this row:**
      **(1)** `displaySize` DIVIDES OUT — only the RATIO `bodyFillY / bodyFillX` reaches the screen, so
      sweeping the size produces a table of identical pictures that looks like a measurement.
      **(2)** `bodyFillX/Y` are a **MEASUREMENT of the artwork** under the rule at
      [RACER_DATA_MODEL.md](RACER_DATA_MODEL.md):232-253 — the opaque bounding box of the sheet, union
      over every frame — **not settings.** Editing them describes a body the sprite does not have, and
      it changes the RACE, not the picture: the draw path reads no `bodyFill` at all, while
      `bodyFillLong` reaches `drawnBodyLengthPx` (`raceCore.js:214`) and a one-digit change selects
      **all four fingerprints and `golden-races`**.
      ★ **And the figure is unfit as a target anyway:** `bodyFillY` **0.801 gives 463**, **0.801001
      gives 446** — one part in 800,000 for 3.7%. Anything chasing this number to a set value is
      chasing noise.

- [x] ★★ **"No artefact ties a verdict to the BEHAVIOUR judged" — CLOSED 2026-09-25: the artefact
      exists and it is the camera marker.** Established by reading it, not assumed.
      ★ **Pressing M builds a record that already carries all three things the row asked for**
      (`client/src/screens/RaceScreen/index.jsx:749-756`): the CONFIGURATION —
      `cfg.fingerprint` (the same `configFingerprintBadge` value the HUD draws), `cfg.diff` (what
      differs from the defaults, with values) and `cfg.racerTypeOverrides`; the BUILD — `build:
      RA_BUILD.commit`; the SHOT — state, lerp and observer phase, zoom, offsets, targets, camT,
      effective zoom on both axes and the anchor's label; and `at`, the moment. **A judged moment is
      therefore already tied to the configuration and the build that produced it**, and
      `scripts/camera-replay.mjs` replays it.
      ★ **AND THE ROW'S OTHER HALF IS NOW TRUE TOO.** It observed that the `[RA CAMERA LIVE TRUTH]`
      line named the build and the camera path but never the configuration. It does now: `cfg=` was
      added to `index.jsx:701-709` in the same commit, reusing the badge value rather than computing
      anything. So the line a reader meets first no longer says which build without saying which
      world.
      ★★ **WHAT IS DELIBERATELY NOT BUILT: a mechanism that RECORDS AN OWNER PASS.** The row's last
      sentence wanted one. What such a record should be — what it captures, where it lives, what makes
      it authoritative — is a design question and it is his; he has not been asked, and nothing here
      answers it on his behalf. What is closed is the artefact question: the moment, the world and the
      build are tied together and reachable.

- [x] ★★ **THE JUDDER ROW CLOSES ON HIS EYE, NOT ON A BUILD — and the check STAYS.** Closed
      2026-09-25 by two owner decisions of that date, after
      [JUDDER-TRUTH-1](../reports/evolution/JUDDER-TRUTH-1.md) measured it.
      ★★ **HIS VERDICT.** He watched the five worst moments the measurement produced, on his own
      Quick Test, seed 9, stage `quiet` — dirt-oval **27.7 s** (the 12.9x one) and **29.1 s**,
      city-circuit **29.1 s** and **63.4 s**, ice-track **45.0 s**. **No judder is visible.** Zoom
      changes are visible and change the picture, and they are not objectionable.
      ★★★ **THIS WAS A TWO-PART PREMISE AND THE SECOND PART FAILED.** The row was escalated on the
      reasoning *"the check returns a false answer AND the owner sees jumps"*. **The first half
      stands** — the check does grade a quantity that is not the picture. **The second does not.**
      That is why this closes rather than becoming work: there is no defect to chase.
      ★★ **SECOND DECISION, SAME DATE: THE STEP CHECK IS KEPT.** Not removed, its bar not lowered,
      what it grades not changed. **It is a CATASTROPHE LINE, not a judder detector, and silence is
      its normal state.** It exists to fire when the camera breaks outright and the picture leaves
      the screen inside one frame — a condition headless runs have actually produced, above its bar,
      up to **2,332 px**. A healthy race staying far below it is the check WORKING.
      ★ **That sentence was misread once, on 2026-09-25 itself**, as evidence the check was broken —
      and that misreading is what put this row on the escalation list. It is now written into
      `viewerProbe.js`'s own declaration block so the next reader meets it before proposing a delete.
      ★ **PAN IS CLEAN.** 61,429 frame steps, ten tracks, seed 9, shipped stage: maxima **0.021 to
      0.052 frame widths**. Nothing anomalous anywhere.
      ★ **THE ZOOM STEP IS MEASURED AND ACCEPTED:** about **0.12 ln in a single frame**, always in
      **LEADER_ZOOM**, at **24.2-26.3 s**, on **five of ten tracks** — roughly 80 px of frame-edge
      movement. A real, recurring, visible event, and accepted.
      ★★ **AND THE MOST USEFUL THING THE MEASUREMENT PRODUCED, for whoever picks the design up later:
      THE DESIGNED REPLACEMENT RULE WOULD HAVE FLAGGED STILLNESS.** Its largest local-median ratios —
      **64.9x, 64.2x and 36.5x** — sit on pans of about **one screen pixel**. A local-median rule with
      no floor finds a camera that is barely moving, not a jolt. **Read this before building it.**

- [x] ★ **`deploy.yml.disabled` — CLOSED: the file says what it is, and the row has no closing
      condition anyone wants.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      `.github/workflows/deploy.yml.disabled:8-9`: *"THIS FILE IS A RECORD, NOT A PIPELINE. It is
      kept deliberately: deleting it would delete the record of a decision, and this project's rule
      is that doing so is how a project forgets why."* And `:41`: deployment today is **manual**, and
      the server runs only on the owner's machine.
      The four blockers are all still true — they are the record, not a defect. The row would close
      only by reviving a workflow nobody has asked to revive.

- [x] ★ **`npm run data:export` — CLOSED: the tool is built, and the figure the row carried is one
      the command re-measures on the day.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      `package.json:13` runs `scripts/data-export.mjs`, which is present. What the row held beyond
      that was a snapshot from his machine — 247 files / 14.4 MB — which will be a different number
      whenever the migration actually happens, because the command measures it then.
      ★ **The one procedural line moved to where a procedure belongs**, the migration step of
      [DEPLOYMENT.md](DEPLOYMENT.md), rather than living as an open item.

- [x] ★★ **i18n (ENGLISH + GERMAN BASE) — CLOSED as a decision for the owner, because as an
      engineering row it contradicts a standing rule.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      `CLAUDE.md`'s **Language rule (permanent)** requires all user-facing text, comments, labels and
      documents to be in English, with no German anywhere in the codebase — including file names. A
      German locale cannot be built without that rule changing first, and **changing it is his, not
      an engineering task's.** The row also asks to rebuild something this project deliberately
      removed. **A duplicate in the Parking Lot was deleted in the same commit.**
      ★ Nothing here says a second language is unwanted. It says the row cannot be worked as
      written. ★ **DECIDED 2026-10-18:** the owner decided on 2026-10-18 that the whole game stays
      English-only; there is no second UI language to plan.

- [x] ★ **INVITE FLOW — CLOSED: adding a person to a roster already works; only SELF-SERVICE is
      missing, and it needs something no package here has.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      An admin creates a user WITH a team today: `server/src/auth/usersRouter.js:27-46` takes
      `username`, `password`, `role`, `team` and `allowNewTeam`, and the team is required — *"a
      create that names no team is a 400, not a user quietly filed under somebody else's team."* The
      Dev Screen surface is `UserManagementSection.jsx`.
      ★ **What "invite" adds over that is self-service by email**, and **no mail sender exists in any
      `package.json` in this repository** — not root, not server, not client. That is a dependency and
      a decision, not an unfinished row.

- [x] ★ **MOBILE / TABLET RESPONSIVE TUNING — CLOSED: the race picture is fixed BY DESIGN and a
      responsive baseline already exists.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      The race canvas is a fixed **1280x720** store — `client/src/screens/RaceScreen/index.jsx:104-105`
      — and the draw path and overlay geometry are sized from that store, not from the viewport. That
      is a design decision, not an omission: it is what makes a race reproducible frame for frame.
      Around it the app is already responsive: `client/index.html:12` carries the viewport meta, and
      the screen stylesheets carry media queries. **A duplicate in the Parking Lot was deleted in the
      same commit.**

- [x] ★ **STATS PAGES — CLOSED: it is three subjects, and two of them are other rows.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      *Season history* is the season-scoring row, which survives in PART ONE parked on a decision
      nobody has made. *Top racers* is the same subject. *Busiest tracks* is answered crudely today —
      the race list exports to CSV at
      `client/src/screens/DevScreen/sections/RaceHistory.jsx:249` (`handleExportCSV`), so the
      question can be asked of a spreadsheet.
      ★ **One sentence for if he ever asks:** "busiest tracks" needs nothing else built first — the
      races are already stored with their track, so it is a query, not a feature.

- [x] ★★ **LEADERBOARD READING FROM THE SERVER API — BUILT, inside the existing history, and
      the decision not to build a second screen is written down.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      `client/src/screens/DevScreen/sections/RaceHistory.jsx:10-14` records it: the history already
      lived there, the section is operator tier behind `/dev` with no `requiredRole`, **so every race
      director already reaches it** — which was the requirement. *"There was no admin-only problem to
      solve and therefore no reason to build a second history somewhere else... the tree has exactly
      one race list."*
      It reads the server: `fetchRacesPage` imported at `:42` and called at `:119`.

- [x] ★ **SOCKET.IO EVENT STREAMING — CLOSED: no code, no producer, no consumer, and the
      architecture it belonged to was decided against.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      `socket.io` appears in **neither** `server/package.json` nor `client/package.json`. It was the
      transport for the authoritative finale above, which the owner's rule of 2026-09-06 replaced
      with a second store. **A duplicate of this subject in the Parking Lot was deleted in the same
      commit** — a subject appears once.

- [x] ★★ **SERVER-AUTHORITATIVE RACE FINALE — SUPERSEDED by the owner's rule of 2026-09-06.**
      Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      The rule is written at the head of the route it governs, `server/src/routes/races.js:20-25`:
      **this route is a SECOND STORE, never a gatekeeper.** The race is written locally first,
      always; by the time anything reaches the server the race has run, the result is on screen and
      the entry is already in the player's local history. *"Nothing here can prevent a race, end one,
      or change what the player saw."* A signing, authoritative finale is the opposite architecture,
      and it was decided against.
      ★ **The threat it would have answered is on the accepted list, not lost:** `docs/BACKLOG.md`
      "Known Limitations — Deliberately Accepted", **SEC-2** (race state reachable through React
      DevTools), which says in as many words that full protection needs server replay or
      cryptographic signing. It is accepted, with its severity stated.

- [x] ★★ **THE RACE-IDENTITY HASH — BUILT, AND THIS ROW SHOULD NEVER HAVE BEEN RE-OPENED.**
      Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      `raceHash(identity, cameraConfig)` at **`scripts/lib/raceDriver.mjs:207-213`** is exactly what
      the row asked for: the camera config is **required**, and calling it with the identity alone
      THROWS, with a message naming this row's own reasoning — *"a hash over the identity alone
      cannot tell two arms apart, which is the case this exists for."* It is recorded as closed at
      **`docs/VERIFY-RULES.md:754-755`**: the identity line carries a `race=` hash over the identity
      and the canonicalised camera config.
      ★★ **HOW IT WAS RE-OPENED, recorded because the mistake is instructive.**
      [BACKLOG-TRUTH-2](../reports/evolution/BACKLOG-TRUTH-2.md) judged this row on 2026-09-25
      against a DIFFERENT function — `hashIdentity` in `client/src/modules/parity/raceIdentity.js`,
      which really is identity-only — and concluded the requirement was unmet. It searched for *a*
      hash, found one, and stopped. The right one was in the driver all along. **Looking for a thing
      by shape rather than by address finds the wrong thing and reads as evidence.**

- [x] ★ **THREE DRIVER COPIES — CLOSED: the argument the row existed to preserve is permanent
      where it belongs.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      [ONE-DRIVER-1](../reports/evolution/ONE-DRIVER-1.md):133-142 carries both arguments in full —
      the two fingerprint tools are the gate the consolidation is measured against and *"a tool that
      changes in the same commit it is meant to validate cannot validate it"*; `camera-replay.mjs`
      takes its identity from the owner's marker and is his live repro tool. The report itself says
      they are *"on the noticed-but-left list rather than hidden"*, which is the whole job of this
      row, done in a better place.
      ★★ **RECORDED, NOT ACTED ON: the real count is FIVE, not three.**
      `scripts/exp-anchor-truth-ab.mjs` and `scripts/check-ending-frame.mjs` also hand-roll the loop,
      and **neither has a recorded argument for doing so** — unlike the three above. That is a fact
      for whoever next opens the consolidation, not a task created here.

- [x] ★★ **THE CONTENTION WATCH IS ONE-WAY BY ACCEPTANCE, NOT BY OVERSIGHT — CLOSED.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      The row read the one-way behaviour as an unfinished implementation. It is not: the owner judged
      a production build with it on and **accepted the picture on 2026-08-24**, and the reason is
      written beside the key at `client/src/modules/storage/defaults.js:649-658`, with
      `contentionWatch: true` at `:659`. His reason is recorded there in the project's own words — the
      judgement comes from what is visible on track and never from the race plan, because *the camera
      should SHOW the race, not KNOW it*, and dropping a racer who still looks close on screen would
      spoil the result. Measured in
      [CONTENTION-WATCH-1](../reports/evolution/CONTENTION-WATCH-1.md). It stays a key and a Dev
      Screen toggle, so the other behaviour is one click away.

- [x] ★★ **THE CEILING AND THE LAP COUNT — CLOSED, and the ceiling was DECIDED rather than
      deferred.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      **The lap half is built:** `scripts/lib/raceDriver.mjs:416` reads `lapsOfClosedTrack(geo)`,
      which at `:299-310` takes the track's own `defaultLaps` and throws rather than substituting one.
      **The ceiling half is a decision, not an omission** —
      [HARNESS-CEILING-LAPS-1](../reports/night/HARNESS-CEILING-LAPS-1.md) §3c, *"the ceiling is NOT
      raised"*, on the evidence in its §2: **0 of 10 tracks exceed it at their own defaults**, the
      longest being dirt-oval at **93.1 s of 200**, better than 2x headroom over the worst. His
      judgement of 2026-08-25 that this was not pressing is now backed by the measurement.

- [x] ★★ **THE CANONICAL SILENT ZERO — CLOSED. The driver refuses loudly now.** Closed 2026-09-25 (TRUTH-UP-1), verified at the tree before moving.
      A truncated race is no longer returned at all: `scripts/lib/raceDriver.mjs:627-635` THROWS,
      naming the track, how many of the field finished and how far it got, and saying *"Refusing to
      return it: every number taken from a truncated race describes a race the product does not
      run. Raising the ceiling is a decision, not a fix."* The silence this row was about is gone —
      the failure is now the loudest thing in the run.
      The lap mechanism it argued from is also gone (`:299-310`, `:416`). Closed by
      [HARNESS-CEILING-LAPS-1](../reports/night/HARNESS-CEILING-LAPS-1.md).

- [x] ★★ **"A SEED IS NOT A RACE IDENTIFIER" — SUPERSEDED, and the two rows that said it are
      MERGED into this one.** Closed 2026-09-25 by RACE-IDENTIFIER-1, which was built 2026-09-05 and
      is on master today.
      ★ **THE MERGE, and why there were two.** PART ONE carried this subject twice: *"A seed is one
      of NINE inputs, not six"* and *"A seed is not a race identifier — it is one of SIX inputs"*.
      The first existed only to correct the second's count, and the second had already absorbed the
      correction in place (*"COUNT CORRECTED 2026-08-26: it is NINE inputs, not six"*). One subject,
      two rows, one of them a patch on the other. **The count is NINE.**
      ★ **WHAT SUPERSEDED IT.** `client/src/modules/raceIdentifier.js` — "ONE STRING THAT REPEATS A
      RACE ON ANOTHER MACHINE" — encodes **the nine inputs, counted at source** rather than carried
      over, and its header names the exact mechanism both rows were written about:
      `SetupScreen.jsx:677` fixes the plan seed, but `RaceScreen/index.jsx:488` reads the action
      stage and `:503` the whole config world **from the host's own storage at press time**, so the
      same seed on two machines is two races and neither operator changed anything.
      ★ **It reaches all three places the rows said it had to.** The DURABLE record stores it —
      `client/src/modules/raceHistory.js:100-106` keeps "every input `raceIdentifier.js` encodes,
      taken from the race that RAN", with an `identifierVersion`. The HOST surface carries it —
      `client/src/screens/SetupScreen/RaceSettings.jsx:33,35`. And it is proven in a REAL BROWSER —
      `client/e2e/race-identifier.spec.js`, which as of 2026-09-25 is inside the browser gate's
      curated set, so a regression now reddens master rather than waiting for a night.
      ★★ **AND THE OLDER ROW'S OWN VERIFY COMMAND STILL RETURNS NOTHING — that is recorded here on
      purpose, because it is the interesting part.** It said the row closes when
      `git grep -n "racerTypeId\|targetLaps\|targetDurationSec" -- client/src/screens/ResultScreen/index.jsx`
      returns lines; run today it still returns none. **The row is closed anyway**, because that
      command tested ONE candidate mechanism — putting the missing fields onto the ResultScreen's
      record — and a different, better mechanism solved the problem instead. A verify command tests
      the fix somebody imagined, not the problem; when the two part company the problem wins.
      ★ **What is NOT claimed:** that every one of the nine is individually round-tripped through the
      history UI. What is established is that the identifier encodes nine, the record stores what it
      encodes, and a browser test holds the end-to-end path.

- [x] ★ **"Nothing removes a throwaway worktree at creation's end" — MOOT, settled 2026-09-25 by
      the row's OWN verify command.** It asked that whatever creates a throwaway worktree remove it in
      a `finally`, and set its own test: *grep the tooling for `worktree add` and check each caller
      has a `finally`*.
      **Run today: there are no callers.** `worktree add` appears nowhere under `scripts/` — only in
      `docs/`, in reports, and in one client test about build identity. Nothing in the tooling creates
      a worktree, so there is no caller to give a `finally` to. Worktrees here are made by hand, and a
      hand is not a code path.
      **And the symptom is absent:** `ls .git/worktrees` returns **0** today, against the **3** its own
      verdict of 2026-09-02 recorded.
      ★ **The cure exists, and the row was right to refuse it as the prevention:**
      `scripts/worktree-stubs.mjs` (Q-28, 2026-09-24) removes stubs that appear. This row closes not
      because the cure arrived but because the prevention it asks for has no subject.

- [x] ★★ **THE BROWSER GATE IS WIDENED, AND IT COVERS EVERY SPEC THAT DOES NOT WAIT FOR A RACE.**
      Closed 2026-09-25 by the owner's decision of the same day: **the gate widens on the POST-MERGE
      side, and no pre-merge spec gate is built.** The basis recorded with it — the merge result is
      waited on before work continues anyway, so a gate that reports after the merge costs no waiting
      in practice.
      **What changed: ONE list.** `client/package.json:54` gained `teams-session`, `race-identifier`
      and `d9-smoke` — the three specs outside the old set that do NOT wait for a real race,
      established spec by spec in
      [BROWSER-GATE-COVERAGE-1.md](../reports/evolution/BROWSER-GATE-COVERAGE-1.md). That list's only
      consumer is `.github/workflows/browser-gate.yml:177`, so widening it widened the post-merge gate
      and nothing else. **No second curated set, no parallel npm script, no "fast"/"wider" pair.**
      **Before → after, measured, not estimated:** **7 specs / 82 tests / 3.1 min → 10 specs /
      110 tests / 3.8 min**, run locally before the merge, 110 passed, 0 failed. Coverage goes from
      66% of the suite's tests to **88%**, for about a tenth of the full arm's 38.6 min.
      ★ **The three FAILING prod-arm specs were deliberately NOT added** — `arrival-shape`,
      `comeback-precedence`, `garden-path-finishes`. All three wait for a race, all three are red
      today, and they keep their own row in PART ONE; **a gate that is red on arrival is one nobody
      believes.**
      ★ **Why the pre-merge half is not merely undone but IMPOSSIBLE as a wiring job**, established
      the day before in [BROWSER-GATE-PREMERGE-1.md](../reports/evolution/BROWSER-GATE-PREMERGE-1.md):
      the pre-merge gate runs no Playwright specs at all (`verify.mjs:257`, `GATE_GUARD =
      "viewer-invariants"`). Building one is a second gate mechanism, and the decision above is to
      not build it.
      ★ **The documents that stated the old size were corrected in the same commit**, which is the
      half this project keeps paying for: `NIGHT-RUN.md` (the cost table, the coverage share, the
      membership list, and a list that WRONGLY called these three race-waiting), `VERIFY-RULES.md`,
      `MORNING.md` and the workflow header.

- [x] ★★ **THE GATE NO LONGER GRADES FRAMES THE OWNER DOES NOT JUDGE. Closed 2026-09-25 by his
      decision of 2026-09-24.** Invariant 6 grades the RUN-IN, on the racer LEADING each frame, up
      to and including the frame in which the leader has crossed. Nothing after that is graded.
      **The reasoning behind the scope**, recorded because it is what makes the leader sufficient:
      grading the leader of every frame necessarily grades the eventual winner over every frame in
      which he leads, and the winner-specific version was deliberately not built.
      **Before → after, per race, per kind.** `city-circuit` seed 9: **17 → 0** (all 17 were the
      after-the-crossing "at the edge" kind, which no longer exists). `space-sprint` seed 9:
      **0 → 0**. The new run-in kind, **`6-leaderedge`, reports 0 in both races** — it is not that
      nothing is looked at, it is that nothing was found; the leader is inside the region on every
      in-window frame and on the crossing frame, in both. ★ The gate exits **0** for the first time
      since the item was opened.
      ★ **WHERE IT MOVED, AND WHY IT HAD TO.** The "not at the edge" half now lives in
      `client/src/modules/viewerProbe.js`, beside invariant 2's leader test, because that is where
      the window is: its start is `endgameFrom`, supplied to the probe per frame and never exported.
      A guard-side version could only ever have run from the crossing onwards — which is exactly the
      scope that produced the red. The bar is unchanged and no number was added.
      ★ **The clause that was never true is gone.** The scope note claimed the window ran "as long as
      the shot that owned the crossing is still running"; WINNER-AFTER-CROSSING-1 measured that the
      duration cap always closed it first, so the clause never bound. Cap and clause both removed.
      ★ **Proved it can still fail:** `--sabotage-corner`, which moved to the probe with the test it
      arms, takes the gate from 0 to a four-figure count of `6-leaderedge` and exit 1; reverted, 0
      and exit 0 again.

- [x] ★★ **INVARIANT 6 — THE WINNER'S CROSSING ON `city-circuit` SEED 9. ANSWERED by the owner,
      2026-09-24.** The row asked for his eye before anything else, and it has it: **the framing of
      the frames AFTER the finish is not something he judges.** The crossing frame itself was never
      in question and is not disposed of by the ruling — it passes on its own figures, the winner at
      **0.369, 0.275** against the inner 0.7 bar (0.15–0.85 on both axes).
      **What was measured before he looked**, kept because it is what the ruling was given against:
      `node scripts/viewer-invariants.mjs --gate` exits 1 with **17 crossing violations in 1 of 2
      races**, all 17 on `city-circuit` seed 9, shipped arm; `space-sprint` seed 9 contributes 0.
      Worst frame **6600** at PHOTO_FINISH, the winner at **(0.388, 0.112)**. All seven
      per-invariant counters 0. Measured as pre-existing rather than assumed — master `c38ad11c`
      gave the same 17 as the night branch.
      ★ **The red itself is NOT closed by this**, and the successor row in PART ONE says why: the
      violations all fall after the crossing, so what is now in question is the guard's SCOPE and not
      the picture. A subject closing does not close the thing it turned into.

- [x] ★★ **A BREAKAWAY HELD BY TWO RACERS IS ACCEPTED — the owner's decision of 2026-09-24.**
      Closes the nine pair breakaways, which were blocked on a ruling that did not exist.
      **The figures the decision was taken with**, recorded in the same row because the acceptance
      was given against these rates and not in the abstract: seven at `quiet`, worst `ice-track`
      seed 20 @ **214 px**; two at `wild`, `dirt-oval` seed 9 @ **208** and `garden-path` seed 13 @
      **202**. That is **2.3% of races at quiet and 0.7% at wild**.
      ★ **A materially higher rate is a NEW question, not a settled one.** What was accepted is a
      pair at those rates; nothing here says a pair is acceptable at any rate.
      → [GLOSSARY.md](GLOSSARY.md), "breakaway", carries the ruling itself.

- [x] ★★ **THE BREAKAWAY THREAD IS CLOSED — the owner's decision of 2026-09-24.** No further work
      is commissioned on the remaining solo breakaways.
      **The accepted remainder, kept listed so it stays visible:** `dirt-oval` seed 20 @ **205 px**
      (the worst), `ice-track` seed 10 @ **163**, `ice-track` seed 23 @ **159**, and at `wild`
      `dirt-oval` seed 3 @ **166** — **1.0% of races at quiet and 0.3% at wild**. A solo is his own
      definition of the thing he does not want, so these four close as **accepted remainder, not as
      a solved problem**.
      **The arc that justifies closing it.** The rate of races containing a breakaway fell from
      **16.0 in 100** to **7.3% at quiet and 1.7% at wild**. Six directions were measured, **five
      were refused after measurement** and one shipped — the chase past `choreoOutcomeStart` — and
      it is **the only arm in four blocks that improved both halves at once**: fewer breakaways AND
      more overtakes, on **10 of 10 tracks**.

## Closed by the owner's decisions of 2026-09-23

- [x] **Q-27 — the track backgrounds keep their current quality. DECIDED BY THE OWNER, 2026-09-23.**
      `river-run` at 9.69 MB stays. The measurement that informed it (POLISH-2026-09-24B §2): **zero
      image bytes in the client bundle** — 3.49 MB across 52 files, none of them a background — so
      first paint costs nothing, and the cost is per track when one is chosen: **median 3.61 MB,
      worst 9.69 MB**, with seatrack 9.53 and mountainstreet 9.32 the only others above 5 MB.
      ★ The re-spec/drop question that had been open since the item was written is answered: **no
      re-encoding.** Nothing further is owed here.

- [x] **The group-of-three part of "why are the remaining worst races worse" — SUPERSEDED by the
      owner's ruling of 2026-09-23.** He watched `city-circuit` seed 30 on the shipped `quiet` stage
      — the largest gap in 600 measured races, 349 px, held by three — and accepted it; a large gap
      held by a group of THREE is not the picture he objects to
      ([GLOSSARY.md](GLOSSARY.md), "breakaway"). **12 of the 22 quiet crossings and 2 of the 5 wild
      ones are disposed of by that sentence.**
      ★★ **The rest of the item closed too, one day later — on 2026-09-24**, by two separate
      decisions that have their own rows in this part: the **pair** case was RULED ON and accepted
      at the measured rates, and the **thread itself** was CLOSED, leaving the four solos as
      accepted remainder.
      ★ **They were right not to close together.** Closing the whole item on his acceptance of a
      different case would have been exactly the error the last three nights were commissioned to
      stop. The sentence that stood here until 2026-09-24 — *"the rest of the item is NOT closed and
      is in PART ONE"* — was true when it was written and false the next day; it is corrected here
      rather than deleted, so the reason it was ever written survives.

- [x] ★★ **THE DEPLOYABLE PACKAGE NOW BRINGS EVERYTHING ITSELF — the owner's decision of
      2026-09-23, built and PROVEN 2026-09-24.** `server/Dockerfile` gained a `client-build` stage
      that runs `npm ci && npm run build`, so `client/dist` no longer has to be built by hand and
      handed in through a named build context. `additional_contexts` is gone from
      `docker-compose.yml` and `--build-context` is no longer needed:
      **`docker build -f server/Dockerfile .` is enough on its own.**
      ★ **MEASURED COST, cold cache both times: 328 s before, 336 s after — +8 s, +2.4%.** Far below
      what the proposal feared ("an npm install of the whole front end on every image build"); the
      front-end install and Vite build are small against the Alpine native-module compile that
      already dominated.
      ★ **PROVEN BY RUNNING IT, not asserted:** built with no named context, `docker run` with no
      mounts, container reported **Up (healthy)**, `/api/health` 200, `GET /` served an 886-byte
      index referencing `/assets/index-B1XzFI_w.js`, and that asset returned **934,343 bytes** — the
      bundle the image built for itself.
      ★★ **A DEFECT FOUND BY BUILDING IT:** the client is **not self-contained within `client/`**.
      Four modules import UP into `shared/` — `SetupScreen.jsx`, `PlayerGroupsManager.jsx`,
      `exportRaceConfig.js` and `raceIdentifier.js`. Copying `client/` alone into a flat workdir put
      those specifiers above the build root and Vite died with six UNRESOLVED_IMPORT errors. The
      stage now preserves the repository layout (`/build/client` + `/build/shared`). Found by running
      it, not by reading it.

- [x] ★★ **`VITE_API_URL` DEFAULTS TO SAME-ORIGIN FOR REAL DEPLOYMENTS, AND HIS 4173 FLOW IS
      PROVEN UNTOUCHED — his decision of 2026-09-23, built 2026-09-24.** The server now writes its
      runtime marker on **every** page it serves, not only when `RA_PUBLIC_ORIGIN` is set, and an
      empty `apiBaseUrl` inside it is a POSITIVE statement of same-origin rather than an absent one.
      ★ **What was actually broken:** an un-configured server served a page indistinguishable from any
      other static server's, so the standalone image's client fell back to `http://localhost:4000` —
      **the recipient's own machine**, not the server's.
      ★★ **The escape hatch is STRUCTURAL, not a flag, which is why his flows cannot break:** neither
      of his two local flows is served by our Express app. 5173 is Vite; **4173 is
      `scripts/serve-production.mjs`, a plain `node:http` static server**. Neither imports
      `staticClient.js`, so neither ever gets a marker, and both keep falling through to
      `VITE_API_URL` / `localhost:4000`.
      ★★★ **PROVEN BY RUNNING BOTH, not asserted.** His 4173 preview, started the way he starts it:
      `GET /` returned 886 bytes with **NO marker**, and the bundle it serves still carries
      `http://localhost:4000` baked in, with the API on 4000 answering 200. Our own server on a
      scratch port with no `RA_PUBLIC_ORIGIN`: `GET /` returned the marker `{"apiBaseUrl":""}` —
      same-origin — and `/api/health` answered 200 **on that same origin**, so the statement is true.
      ★ One test changed rather than deleted: *"NOTHING CONFIGURED → the html is returned
      byte-identical"* asserted exactly the behaviour this decision reverses. It now asserts the new
      contract, with the old wording quoted above it and why it was right at the time.

## Delivering to someone else — what CLOSED (2026-09-23/24)

**Three of the five delivery gaps NIGHT-2026-09-24 found are closed. What still stands is in PART
ONE**, under the same heading, so the subject is in exactly one of the two parts as this document's
contract requires.

- [x] ★ **CLOSED 2026-10-08 — BEFORE DELIVERY: SWITCH OFF THE DEVELOPER-ONLY DISPLAYS — scheduled after all other open
      items (owner, 2026-10-02).** Quick Test; the rings and dots on director-steered racers; the
      on-screen build/source badge; the off-default settings badge; plus a sweep for any further
      developer-only display. Not started. **verify:** none yet — the sweep is the first piece of the
      work and names a check per display.
      ★ **2026-10-04 — THE SWEEP IS DONE: [DEV-DISPLAYS-1](../reports/release/DEV-DISPLAYS-1.md).**
      27 items, each with file:line, its default, who sees it and its one switch. Nothing switched
      off yet. Ten have no switch at all; three of his items are on by default for every viewer.
      Open for him: what "the dots" are (the only dots, the battle diagnostics, ship off with the
      BATTLE shot); which borderline items count as developer displays.
      ★★ **2026-10-04 — THE OWNER DECIDED THE DESIGN: ONE TEST-AIDS SWITCH.** Item numbers are
      [DEV-DISPLAYS-1](../reports/release/DEV-DISPLAYS-1.md)'s, where the same list is written out.
      - **One switch for the whole installation, stored on the server** (not per browser), flipped by
        admins only, **shipped OFF**.
      - **OFF hides:** items 1, 2, 3, **4 (the red and green hero rings — these are the "dots" of this
        row)**, 7, **9 (Quick Test)**, 13–25, 26 (`?constSpeed`), 27 (`/diagnose-distribution`) and the
        console-only probes. **While OFF, items 13–25 cannot be switched on in the Dev Screen either.**
      - **Admin-only regardless of the switch:** all of item 11 (the seed field, the copy row, the
        run-it-again line, the build-mismatch alert).
      - **Unchanged, always shown, not on the switch:** items 5, 6 and 8; item 10, the gear (admins see
        everything, other signed-in users the operator tier, as today); item 12, Test race, for anyone
        allowed to edit a track; and the green comeback marker.
      - **B6 is folded in here (2026-10-04):** a race on non-default settings is not flagged in
        production.
      - **Still built LAST**, after every other open row. Nothing of it is built yet.
      ★★ **2026-10-06 — BUILT (TEST-AIDS-1), on branch `feat/test-aids-switch`, NOT MERGED; the row
      stays open until the owner has looked.** Exactly the design above: the switch lives on the server
      (`GET`/`PUT /api/settings/test-aids`, admins set it, missing or unreadable is OFF), the client
      reads it in one place (`client/src/modules/testAids.js`), and the control is the first of the
      Dev Screen chapter *Diagnostics and verification*. How each item is gated, and the delivery
      check that now runs first in the Browser gate on a fresh profile and a fresh data folder:
      [DEV-DISPLAYS-1](../reports/release/DEV-DISPLAYS-1.md), *Built 2026-10-06*. How an operator
      uses it: [DEPLOYMENT.md](DEPLOYMENT.md), *Test aids*.
      ★★★ **CLOSED 2026-10-08.** The owner looked at `review/2026-10-06` on the production preview (4173)
      on 2026-10-08 and accepted it: the test-aids switch works. Merged to master that day with the
      branch it was reviewed on. **As built:** one switch per installation, stored on the server in
      `<data>/test-aids.json`; `GET`/`PUT /api/settings/test-aids`, admins set it; missing or unreadable
      is OFF, so an installation ships with it OFF. The client reads it in one place
      (`client/src/modules/testAids.js`); the control is the first of the Dev Screen chapter
      *Diagnostics and verification*. Item by item: [DEV-DISPLAYS-1](../reports/release/DEV-DISPLAYS-1.md),
      *Built 2026-10-06*.

- [x] **THE NUMBER-OF-WINNERS SETTING IS GONE — the podium is three places everywhere.** Decided
      2026-10-06 (REMOVE-WINNERS-SETTING-1), accepted by the owner on the production preview on
      2026-10-08, merged that day. Removed: the Dev Screen's "Podium Spots" stepper, the setup
      screen's per-race stepper and its "Top N", the race default `winners`, and — beyond the brief,
      by the same decision — the Track Manager's per-track "Default Winners" stepper, which nothing
      read. The podium size is `PODIUM_PLACES` (`shared/podium.mjs`), used by the race history and the
      period evaluation. Old races keep the winners they were stored with; a stored `winners` race
      default and a track's stored `defaultWinners` are left in place, unread.

- [x] **A BACKUP PROCEDURE, AND A RESTORE THAT HAS BEEN PERFORMED** — closed by DELIVERY-BACKUP-1,
      merge **`616f6ea8`**. `scripts/backup.mjs` archives the whole resolved data root as one tar
      **while the server runs**, taking the two SQLite databases through the driver's own online
      `.backup()` rather than a file copy — a copy of a live database can capture a torn page set and
      the result looks perfectly normal until the day it is restored. **The acceptance criterion was
      performed, not argued:** a scratch instance was built through the API, backed up live, its data
      root DESTROYED, restored, and the server restarted against it — the account signed in and the
      stored race was read back with its seed intact. Evidence:
      [DELIVERY-BACKUP-1.md](../reports/evolution/DELIVERY-BACKUP-1.md).
      ★ It also found a real bug while proving itself: backing up under write load crashed on
      `races.sqlite-journal` vanishing between the directory listing and the read.

- [x] **AN UPGRADE PATH, INCLUDING THE WAY BACK** — closed by the same merge **`616f6ea8`**.
      [DEPLOYMENT.md](DEPLOYMENT.md) gained a *Backing up, and upgrading* section written for someone
      who has never seen the project: where the data is, how to back it up and why copying the folder
      is not equivalent, and an eight-step upgrade ending with **how to go back**. An upgrade
      procedure without a way back is a one-way door.

- [x] **`DEPLOYMENT.md` WAS NOT EXECUTABLE AS WRITTEN — ALL FOUR ASSUMPTIONS ARE NOW CLOSED**, and
      they were checked one at a time rather than as a group. Fixed by NIGHT-2026-09-24, merge
      **`842371e6`**: **(a)** it never said to install dependencies — `npm ci --prefix` now appears
      four times; **(b)** it needed `openssl` without saying so — named at `:82` as absent from a
      default Windows box; **(c)** it named no Node version — now *"Node 20 or newer"*, taken from
      the declared `engines`; **(d)** ★ a real defect: `RA_BOOTSTRAP_TOKEN` was set as a per-command
      prefix to `node` and then used in a fresh shell where it is empty, so the printed setup `curl`
      sent an empty token — it is `export`ed now.

- [x] **NO BROWSER TEST RAN AUTOMATICALLY, ANYWHERE** — closed by DELIVERY-BROWSER-GATE-1, merge
      **`8efc426f`**. `playwright` appeared in `.github/` nowhere, so every automatic statement this
      project made about itself was made without a browser.
      `.github/workflows/browser-gate.yml` builds the production client and drives **82 tests**
      through a real Chromium on every push to master, daily, and on demand. **It is its own
      workflow** because the absence was a decision (`audit-schedule.yml:18`), and the scheduled path
      files an issue rather than going red. **Proven stable before it was allowed to block**: five
      runs on an unchanged tree, 5 of 5 green, no retries. ★ **Its SCOPE remains open in PART ONE.**

- [x] **THE LINUX HALF OF THE CLEAN-MACHINE QUESTION** — closed by the same merge **`8efc426f`**, and
      closed permanently rather than once. The gate compiles `bcrypt` and `better-sqlite3` on
      `ubuntu-latest` every run and proves they **LOAD**, not merely install — a prebuilt binary that
      does not match the runtime still installs. Observed: `OK bcrypt loaded on linux/x64`,
      `OK better-sqlite3 loaded on linux/x64`. **ARM is still untested** and that is not claimed.

## DECISIONS — the owner's, recorded so they stop being re-proposed

**Every entry carries its own date.** The section was headed *2026-08-23* until **D25 was added on
2026-08-24**; the date moved onto the entries, where it belongs, rather than the heading growing a
range.

**These are DECISIONS, not open items.** Each carries its date. Where an open item existed for the
same subject it has been closed and points here. **A decision recorded is a decision that does not
have to be made twice** — which is the whole reason this section exists rather than the items simply
being deleted.

---

### D1 · The track-width overshoot comments — a RIDE-ALONG, not a piece of its own · 2026-08-23

**The finding (CORRIDOR-DIAG-ARMED-1):** two comments say `getActualTrackWidth()` overshoots the
stored width *for open tracks*. Measured over all ten committed geometries, **it overshoots on every
one of them** — closed tracks by up to **12.8%**, open ones by 22.7–49.7%.

**His decision: the next change that touches either line corrects the comment. No piece is opened
for it.**

**The two sites, so it is findable from both:**

  - `client/src/screens/RaceScreen/index.jsx` — the comment above `trackWidthPx`
  - `scripts/sim-fairness.mjs` — the comment above `geometricTrackWidth`

**verify:** `git grep -n "overestimates for open" -- client/src scripts` — **this decision is
discharged when it returns nothing.** Until then the comments are simply imprecise, which is why
this is a ride-along and not a defect.

### D2 · `RaceScreen` is not testable — the finding STAYS, nothing is done · 2026-08-23

**His decision: keep the finding, do no work.** It is recorded so the next person who meets the wall
knows it is known and does not spend the evening rediscovering it. **No rewrite is implied and none
is proposed.**

The evidence is in PART ONE and is deliberately left there rather than moved here: the finding is
still true, so it is not closed — **what is closed is the question of whether to act on it.**

### D3 · `deploy.yml.disabled` gets no `permissions:` block · 2026-08-23

**His reasoning, recorded as his:** the file is disabled, so **no run can exercise an edit to it**,
and an unverifiable security change is false comfort. **It belongs to whoever re-enables it.**

CI-PERMISSIONS-1 had already left it alone for the same reason and put the question to him; this is
the answer. **The general rule it leaves behind:** a security control you cannot exercise is not a
control, it is a note — and a note is better written where the work will happen than in a file
nobody runs.

### D4 · The backlog MAY grow when it retires an item · 2026-08-23

**His decision: struck history is KEPT.** Striking a claim in place and recording what closed it
takes more lines than the claim did — `docs/BACKLOG.md` grew by 132 lines while retiring 16 items on
2026-08-22 — and that trade is accepted.

**This is the rule PART TWO of this file is built on.** Nothing is deleted from CLOSED.

### D5 · A Dev Screen change reaching a RUNNING race is NOT wanted · 2026-08-23

**Declined on 2026-08-22 and again on 2026-08-23.** Closed as a DECISION and not as a fix, so it
stops being re-proposed — it has been offered as "one line, the highest-leverage line in the file"
more than once, and it will read that way again to the next person who finds it.

**The related question is answered too: `npm run dev` should NOT refuse to start when the build
identity is unreadable — NO, for now.** The silent failure that question guarded against was
removed by BUILD-FROM-OUTSIDE-1: the identity is now reported by `/api/health`, and an unreadable
one says so with a reason rather than failing quietly.

### D6 · The fairness SPLIT will NOT be measured · 2026-08-23

**His reasoning, recorded as his: what matters is that the race is fair, not where the fairness
comes from — and the measurement costs hours for an answer he does not need.**

**A COMPLETE RUN OF THE REACHABLE HALF EXISTED, AND IT WAS DISCARDED ON HIS INSTRUCTION — recorded
here so nobody re-derives it by accident, thinking it was never taken.** Four arms (shipped and
`--bandBias=false`, on dirt-oval and river-run, seed 1, 100 races, 40 racers) ran overnight on
2026-08-23 and **all four completed successfully**: 184 MB across 13 files, finishing 04:59–09:23.
He cancelled the measurement, the output had no consumer, and it was deleted. **He reaffirmed the
decision afterwards: D6 stands.**

**It is REPRODUCIBLE, not lost work** — the run is seeded, so the same command yields the same
numbers if the question is ever reopened:
`node scripts/sim-fairness.mjs --races=100 --racers=40 --track=<id> --seed=1 [--bandBias=false]`.
**And note what that half could and could not have answered:** it isolates the biased DRAW only. The
regulator arm was never runnable, for the reason below.

**THE FINDING IS FILED SO IT IS NOT REDISCOVERED AS AN OPEN QUESTION.** It is not that the
measurement is hard; it is that **the regulator has no external switch**:

  - `DEFAULT_CONTROLLER_PARAMS` — carrying `gain`, `maxMult`, `minMult`, `bandStrictness` — is a
    **module constant in `client/src/modules/racePlanner.js`**, not a key in `defaults.js`.
  - `createRacePlan` accepts `config.controllerParams`, and **the only supplier of it in the whole
    tree is `client/src/modules/racePlanner.test.js`** — a unit test proving the hook works. No
    production caller, no harness, no CLI.
  - **`bandStrictness` is not the lever it looks like.** It changes what the regulator *aims at*
    (exact rank → band edge), not whether it runs: the multiplier is still `1 + gain·(error/nActive)`.
    **The lever that would neutralise it is `gain`.**

**WHAT IT WOULD TAKE, so the work is already scoped if it is ever needed:** one line in a harness
passing `controllerParams` through to `createRacePlan`. **That harness is `scripts/sim-fairness.mjs`,
which is inside the world fingerprint's declared reach** — so the change needs its own piece with
the fingerprint proved unmoved, which is exactly why it was not done inside a read-only measurement.

### D7 · `_lfEntryByState` is DOCUMENTED IN PLACE, not deleted · 2026-08-23

**His decision.** The reason is now written beside it in `client/src/modules/camera/CameraDirector.js`
and is repeated here because it is the kind of reason that gets lost:

**The reader is LIVE** (`_lerpFactorForState`), and the older transition grammar is **a shipped
CONFIG SWITCH** (`defaults.js`, `'glide'` shipped) **rather than removed code** — so deleting the map
would change behaviour the moment that switch is flipped. **It is consumed on zero frames of a
shipped race today**, and that is a fact about the shipped *value*, not about the code being dead.

### D8 · `reports/perf` — superseded by PERF-CLEAR-1 · 2026-08-23

**The rule as it was actually applied:** a write-up that cannot be reproduced is kept only if it
names a source state that RESOLVES TODAY *and* the thing it measured still exists. Raw chains older
than two weeks go regardless.

**Applied:** ten of eleven write-ups deleted, one kept, **and no raw chain deleted** — every raw file
turned out to be two weeks old or younger. See **[../reports/perf/DELETED.md](../reports/perf/DELETED.md)**
for the file-by-file record and `reports/evolution/PERF-CLEAR-1.md` for the classification.

### D9 · The server suite failing twice at different tests is a WATCH, not a defect · 2026-08-23

**No work.** It failed twice on 2026-08-23 at *different* tests (`sessionInvalidation`, then
`recoverAdmin`), both 5-second timeouts in bcrypt-heavy auth tests, while background sim processes
were competing for the cores. It did not reproduce: both files pass in isolation, master passed the
full suite clean under the same load, and the suite then passed twice with the change in place.

**verify:** none, and that is stated rather than papered over — **a flake that did not reproduce
cannot be checked by a command.** It closes when it happens a third time and is diagnosed, or when
nobody has seen it for long enough to stop caring.

### D10 · The action dial's MAPPING is decided by MEASUREMENT, not at the desk · 2026-08-23

**His decision: the question stays OPEN, and it stops being his to answer unaided.** The HOW MUCH
ACTION section's question 1 — _what does one dial map onto_ — was written as a design question and
was therefore stuck: the candidate keys plainly overlap (`gapReroll*` and the pulk rotation close
gaps by different means), and no amount of reading `defaults.js` settles which of them a host would
actually feel.

**So the next step is a measurement, not a proposal.** Which candidate keys move visible action at
all, by how much, and where two of them do the same job, is a question an existing harness can
answer. The dial cannot be designed before that table exists, and it is not designed here.

**The measurement is `reports/night/ACTION-KEYS-1.md`** (2026-08-23, read-only:
no default moved, no key wired, no mapping proposed). Question 1 is re-stated in place as _waiting
on the table_ rather than as _waiting on him_.

### D11 · The action dial is BOUND BY THE FAIRNESS GATE — the gate does not become a function of the dial · 2026-08-23

**This answers HOW MUCH ACTION question 3, which the section itself called the one that most needed
answering before anything is built.** The section put two options side by side — bound the dial by
the gate, or make the gate a function of the dial. **He took the first.**

**The rule, in the form a later block must apply it: EACH OF THE THREE STAGES MUST PASS THE FAIRNESS
GATE ON ITS OWN, OR THAT STAGE DOES NOT SHIP.** Not the dial as a whole, not the middle stage as a
proxy for the other two — each stage, its own gate run, its own verdict. A stage that cannot pass is
dropped or re-mapped; the gate is not moved to accommodate it.

**Why this is consistent with the stage decision already on record.** Question 2 was answered on
2026-07-06 with _three stages, quiet / medium / wild_, and its stated reason was exactly this: a
STAGE can be measured against the gate one stage at a time. That reason only pays off if the gate is
the thing the stages are measured AGAINST. A gate parameterised by the dial would have made the
2026-07-06 decision pointless — three gate runs, each against a different bar, is one gate run's
worth of evidence spread over three verdicts.

**What it does NOT decide:** what the stages map onto (D10), or what the gate's thresholds are.
Those live in [FAIRNESS.md](FAIRNESS.md) and are unchanged by this.

### D12 · The chosen action stage is STORED WITH THE RACE, like the seed · 2026-08-23

**This answers the first half of HOW MUCH ACTION question 4.** A race records which stage it ran, in
the race payload, beside the seed — so a replay is unambiguous and a saved result can say what it
was a result OF.

**Why it is the seed's shape and not a global setting.** A setting read at replay time answers "what
is the dial on now", which is a question about the machine rather than about the race. The project
has already paid for that distinction once: a stored camera config silently beats `defaults.js` per
key, forever, so "the default says X" and "this race ran X" are different claims. A value carried by
the race cannot drift away from the race.

**What it does NOT decide:** what happens to the FINGERPRINTS when the dial moves — the second half
of question 4, which stays open and is a ship-ceremony question, not a storage one.

### D13 · The proposed owner eye-test session is SUPERSEDED — and EVERY ACCEPTANCE IS A SAMPLE · 2026-08-23

**The session is not scheduled, and it is not deferred either — it is replaced by a standing
principle**, because the thing the session was meant to buy (coverage) is not buyable that way.

**HIS PRINCIPLE, in his terms: EVERY ACCEPTANCE IS A SAMPLE. A verdict covers the track, the state
AND THE SEED it was given on. The same track with another seed can look entirely different.** So a
pass is evidence about one draw from a distribution, and a session of ten more races would produce
ten more samples rather than a covered surface.

**It is a caveat on every "owner-approved" claim in this repository, and it is written where blocks
are bound**: [VERIFY-RULES.md R5a](VERIFY-RULES.md). Everywhere else points there.

**AND THE "THREE OF TEN TRACKS" FRAMING IS RETIRED, because it was never a record of what he
watched.** It came from a documentation COUNT taken on 2026-08-05 — the tracks that happened to be
named in write-ups — not from any log of races he sat through. Counting mentions and reporting the
result as coverage is the same error in a smaller frame: it reads as a measurement and is an
artefact of who wrote what down. **No replacement number is offered**, because the honest one is not
known and a made-up one would be worse than none.

### D14 · COMEBACK is defined by the owner: STORMING FROM FAR BACK TO THE FRONT · 2026-08-23

**His definition, and it is now the requirement:** a comeback is a racer **storming from far back to
the front**. A racer climbing slowly from progress ~0.28 is **not** a comeback — it is a racer
moving up, which is a different and much more common thing.

**What this closes.** The Race-Action Arc item _"camera timing levers — the comeback shot appears
late (tune the two sliders by eye)"_ is REPLACED, not scheduled. Its whole proposal was to show the
authored climb EARLIER by lowering `outcomePhaseThreshold` and re-weighting `comebackWeight`.
Against this definition that proposal shows **the wrong thing sooner**: the slow climb from ~0.28 is
not the event the shot is for, so making it visible earlier buys nothing and costs the front battle
the weight contest was protecting.

**THE OPEN POINT THIS LEAVES — established at source 2026-08-23 and re-verified before it was
written here. Nothing is proposed and nothing is built; whether to act on it is his, and it needs
his eye afterwards.**

The generator authors each hero with a ROLE **and BEATS** — `anchor`, `peak`, `resolve`
(`client/src/modules/heroCurveGenerator.js`, `buildCameraPlan`). The **full** `cameraPlan` IS
delivered to the director: `client/src/screens/RaceScreen/index.jsx:1012` calls
`CameraDirector.setCameraPlan(cp)` once the heroes are cast mid-race. But
`client/src/modules/camera/comebackDetector.js` (`setPlan`) reads **only** `role === 'comebacker'`
and keeps the indices — **the beats are discarded on arrival.**

**So the camera still has to INFER from rank history what the plan already states.** The detector
holds a rolling rank window and reports the best current climber that passes its gates
(`comebackDetector.js`, `recordRanks`) — which is a reconstruction of timing information that was
handed to it and dropped. **And the `resolve` beat — the storm the owner is describing — never
reaches the camera at all.** The authored beat that says _this racer arrives at the front, here_ is
the one signal the definition above is about, and it is the one that is thrown away.

**verify:** `git grep -n "beats" -- client/src/modules/camera` — **still open while it returns only
the two JSDoc `@param` lines** (in `CameraDirector.js` and `comebackDetector.js`) and no code that
reads them. That is today's output. The day a camera file reads a beat, this point is answered.

★★ **ANSWERED AND CLOSED, 2026-09-25 — and the verify line above has since FLIPPED, which is why it
is left standing rather than edited.** `git grep -n "beats" -- client/src/modules/camera` now returns
`comebackDetector.js:112`: production code reading a hero's `resolve` beat, built by
COMEBACK-CONNECT-1. By this point's own stated test the day came. **The owner's answer, 2026-09-25,
is to leave it switched off** — the camera goes on inferring, nothing is handed through, and no work
follows. `comebackUseBeats` ships `false` (`client/src/modules/storage/defaults.js:398`), so at
defaults no authored beat changes any camera behaviour; `anchor` and `peak` are read by nothing in
any configuration. The full correction, and the one piece of evidence that reads backwards, are in
*Closed by the owner's decisions of 2026-09-25*.

### D15 · The company guarantee on a SPREAD field — his 5 STANDS, unchanged · 2026-08-23

**Re-affirmed, no change.** `minRacersVisible` keeps the value his eye settled on until the
spread-field case is measured across field sizes and he has seen the result. The recommendation to
raise 5 → 15 came from a pack-case measurement only (n = 65, where the guarantee binds ~0%), and his
observation corrects it: on a spread field it clearly binds and widens a lot at 5.

**The open item is unchanged and stays open** — see _Camera residuals after CAMERA-COMPANY-ONLY-3_.
What is decided is that **nobody changes the value first and measures afterwards.**

### D16 · The PULK→OUTCOME speed step is ACCEPTED AS DESIGN — E3 is closed · 2026-08-23

**His decision: intended dramaturgy.** Racers are genuinely faster in OUTCOME than in PULK — the
pack's `trajectoryMult` is pinned to 1.0 in PULK and the P-controller returns at the boundary — and
that step is **wanted**, not a seam to smooth.

**Documented as design in the living document that owns the mechanism**:
[RACE-ACTION.md](RACE-ACTION.md) § _Phase discipline — how forces fade_. This backlog does not
restate it.

**E3 is now closed in both halves.** The `rowBonus`/`rowEnvMult` half shipped on 2026-07-19
(`v-rowenv-default-on-complete`) and was already out of scope for re-opening; the `trajectoryMult`
half — the only remaining open question — is this decision. **Do not re-open either half.**

### D17 · OUTCOME climb-capacity — drama-at-leader vs deep-band reach: CLOSED BY THE OWNER · 2026-08-23

**Closed. The backlog's "deferred pending owner decision" was the wrong status and is corrected.**
The investigation stands as evidence — two fixes measured and rejected, the faller-undershoot
diagnosis, the endpoint-determined finding — and **the open LEVER it proposed is not ordered.**
Nobody is to build OUTCOME servo runway or extra `trajectoryMult` authority for B3–B5 on the
strength of that item.

**What survives it, because it is a general finding rather than a work item:** band-reach is
ENDPOINT-determined (the servo steers to the Fisher-Yates target over
[`choreoOutcomeStart` → finish]), so a mid-race checkpoint reshapes the curve and not the
destination; and the distributed smoothers are load-bearing for servo accuracy (Lesson 177). Both
are kept in PART TWO for exactly the reason PART TWO exists.

### D18 · 100-racer performance (`D7d`) is an OBSERVATION, not a work item · 2026-08-23

**His decision, and it rests on his own use: he runs 100-racer races routinely and has seen nothing
wrong.** So the three unbuilt mechanisms the item lists — spatial grid for O(N) avoidance, a smarter
pack-overview camera, LOD — are **not ordered**, and no direction is given on them.

**If it ever bites, it shows as STUTTER, and then it is a MEASUREMENT question** — not a design
question, and not this item. Nobody is to build a mechanism against a performance problem nobody has
observed.

**A NAMING COLLISION, stated so it is not mistaken for a cross-reference:** the backlog item is
called **`D7d`** (a Phase-D sub-item) and has nothing to do with **decision D7** above.

### D19 · ADOPTED — the juxtaposition rule for reports, in its NARROW form · 2026-08-23

**Adopted as a standing rule on every future block.** Written into the canonical document that binds
blocks — [VERIFY-RULES.md R16](VERIFY-RULES.md) — and not restated here.

**The narrow form is the whole point, and the wide one is explicitly rejected:** _"every number
carries its identity"_ is ceremony, because most figures sit under a shared header that already
covers them. The rule adopted is **two numbers placed side by side must come from the same run or
carry their provenance visibly** — the hazard lives in comparison, not in isolation.

### D20 · ADOPTED — a block that re-mints a fingerprint names invariants that must NOT move · 2026-08-23

**Adopted as a standing rule on every future block.** Written into
[VERIFY-RULES.md R17](VERIFY-RULES.md) and not restated here.

**The failure it closes, which is the reason it is a rule and not advice:** a fingerprint EXPECTED to
move stops guarding what moved with it. FINISH-MOTION-1 caught a 108 px regression in the resting
frame **by accident**, while measuring something else — the camera fingerprint had moved as intended,
so the regression would have read as intended too.

### D21 · Audit gate — DEV dependencies REPORT, they do not BLOCK · 2026-08-23

**His decision, and his reason: a dev dependency never runs in front of a viewer.** So a fresh
upstream advisory against a build- or test-only package must not stop CI. The split he chose:
**hard-fail on runtime dependencies, report-only on dev ones.**

**The question is closed; the BUILD is not ordered here** and is not bundled into a documentation
piece. What it needs is small and is already half-present: `scripts/audit-gate.mjs` **already
computes reachability** — it runs `npm audit --omit=dev` alongside the full audit and annotates every
blocking line `PRODUCTION` / `dev-only` / `reachability UNKNOWN` — but the PASS/FAIL policy does not
read that annotation yet. **`reachability UNKNOWN` must not be treated as dev-only**; the gate
already refuses to claim "dev-only" without having looked, and the split must inherit that.

**AND THE OTHER HALF OF THAT ITEM WAS ALREADY CLOSED, so nothing is left open for it.** The gap the
item named — **`server/` is audited by nothing** — was closed by SERVER-AUDIT-1 and re-confirmed at
source 2026-08-23: `scripts/audit-gate.mjs` takes `--tree=`, `.github/workflows/ci.yml` runs it with
`--tree=server` on every push and pull request, and `audit-schedule.yml` runs **both** trees daily
with `--report-only`. See PART TWO, _Before the VPS migration_, where that line is already struck.

### D22 · The `body-parser` LOW advisory — RECORDED, no action, revisit at the next version bump · 2026-08-23

**No work.** GHSA-v422-hmwv-36x6 in `server/` sits below the `high` gate, so CI is unaffected and the
gate prints it as an advisory line. It is a **runtime** dependency, which is why it was never bundled
into a lockfile chore commit — and it stays that way. **It is revisited when `server/` is next bumped
for another reason**, not on its own schedule.

### D23 · The seed for a normal race — BUILD IT, and make it OUTLIVE THE SESSION · 2026-08-23
### ✅ DISCHARGED 2026-08-27 — built, merged, and accepted on screen

**Both halves are done and confirmed.** Built and merged by `7a3942fa` (`feat(SEED-REAL-RACE-1)`),
and judged on the production build on **2026-08-27**: the drawn seed reads correctly on the setup
panel and survives a browser restart. **The decision below stands as taken; this line records that it
is discharged**, so the rows above can close without the decision itself looking unanswered.

**His decision on both halves of the browser-seed follow-up, taken together because they are one
thing.** The normal "Start Race" path hardcodes `racePlanSeed: 0`, so **no race he watches is
reproducible — including the ones he judges**. That is decided against: a normal race draws a seed,
the same way Quick Test already does, and the seed survives the browser being closed.

**Adopt the Quick-Test model rather than inventing a second one** — same semantics, same code
(`client/src/screens/SetupScreen/quickTestSeed.js`): an empty field draws a fresh seed per race, a
typed value fixes the race, seed 0 stays the legacy unseeded value and is not reachable from the
field.

**Built on `feat/race-seed`, and NOT MERGED — it waits for his eye.** See
`reports/night/SEED-REAL-RACE-1.md`.

### D24 · Merge ROADMAP into BACKLOG — APPROVED as work, and deliberately NOT done here · 2026-08-23

**Approved.** The intended landing is unchanged from what DOC-ORDER-1 recorded: **BACKLOG owns
both**, with ROADMAP reduced to a phase-status table.

**It is not done in the same piece that edits BACKLOG**, and that is the conservative choice rather
than a delay: a real merge is a careful pass over two large files with a high chance of silently
dropping an item, and doing it inside a block that is also rewriting a dozen entries in the target
file would make it impossible to tell a dropped item from an edited one. It gets its own piece.

---

### D25 · The start-row advantage is ACCEPTABLE — the row bonus, the row gap and the row count all stay · 2026-08-24

**His decision: the start-row advantage as it stands is acceptable. NOTHING IS CHANGED** — not the row
speed bonus, not the row gap, not the row count. **This is a decision, not a fix**, and it closes the
start-row fairness line.

**The evidence is in two reports and is NOT restated here:**
[ROW-ADVANTAGE-1](../reports/evolution/ROW-ADVANTAGE-1.md) (the size, per row and per track) and
[ROW-BONUS-TIMING-1](../reports/evolution/ROW-BONUS-TIMING-1.md) (the timing, and the two candidate
shapes). **What is recorded here is what a later reader needs in order not to reopen this blind.**

**THE COMPENSATION IS EXACT, BY DERIVATION RATHER THAN BY MEASUREMENT.** The row deficit and the row
bonus both scale with the row number, so the row number cancels: **the catch-up point is the finish
line, on every track, for every rear row, and there is no leftover uplift.** It is algebra over the
shipped configuration, not a result that a larger sample could move.

**AND THE RACES AGREE WITH THE DERIVATION.** Finishing time is **flat across start rows on 9 of 10
tracks**, which is precisely what exact compensation requires.

**`luger-hill` IS THE SINGLE EXCEPTION, AND ITS SIGN IS THE OPPOSITE OF THE WORRY.** It carries **nine
start rows against the usual four**, and its deviation is **UNDER-compensation** — so on that track the
**front** rows are slightly favoured, not the back. **Anyone reopening this on the assumption that the
rear rows are advantaged should read that sentence first.**

**OPEN BUT NOT PURSUED — one question is genuinely unsettled, and the owner accepted the current state
rather than spend on it.** Whether the position-within-band tilt is a real row advantage or a
**selection effect** is not established. It appears **only in the one measure conditioned on band
arrival**; the two unconditioned measures show nothing outside luger-hill. **Settling it needs an
unconditioned position measure and NO races** — it is cheap, and it is not being done because the
decision above makes the answer non-actionable, not because it is hard. **If this line ever reopens,
that is the first thing to run.**

**AVAILABLE IF IT IS EVER NEEDED — recorded as a fact, proposing nothing.** The start-row deficit has
exactly one reachable lever. The row **COUNT** follows from track width and sprite size and is **not
freely choosable**. The row **GAP** is sprite size × `rowGapMultiplier`
(`client/src/modules/storage/defaults.js`, the `DEFAULT_ROW_LAYOUT_CONFIG` block) — and that
multiplier **is a set value**, so it is **the one place the size of the deficit can be reached from**.
*(The value is deliberately not quoted here: `defaults.js` owns it, and this file states no config
values.)*

**CARRIED FORWARD AS CLOSED — the two shapes he asked about, so neither is proposed again:**

- **The SWITCH-OFF is a no-op.** "Switch it off once its purpose is served" resolves to the finish
  line, because that is where the catch-up happens. **There is nothing left to switch off**, and any
  earlier cut-off is not a switch-off but an under-compensation.
- **The FADE halves the compensation** unless it is re-sized to start higher — and the re-sized
  variant **breaches the ±20% naturalness envelope on luger-hill**, the nine-row track, which is
  exactly where it would breach first if anywhere.

---


### D26 · The config badge's "2 race" on WILD is CORRECT and is NOT being reworded · 2026-08-24

**His decision: leave it. Nothing is proposed here and nothing is built.**

**THE FRICTION, in one sentence.** The config badge counts KEYS that are off default, while the Race
Action stage is ONE host decision that sets TWO keys — so a `wild` race honestly reads `2 race`, and
the owner, who made one choice, reads it as two.

**IT IS NOT A DEFECT, and that was established at source rather than assumed.**
[ACTION-BADGE-1](../reports/evolution/ACTION-BADGE-1.md) answered three questions with file:line
evidence:

- **The badge compares the config the RACE WAS HANDED, not the stored blob.** `RaceScreen/index.jsx`
  builds the badge's world with the race's stage, and `exportRaceConfig.js` applies the stage inside
  it — the badge and the race come from one gather. **So the two deviating keys are the STAGE'S OWN
  VALUES, not a hand-set slider that leaked.** The count would be exactly two on a completely
  untouched install with the stage on `wild`.
- **The stage wins on BOTH start paths**, and they converge on ONE application line, so they cannot
  disagree. **No leak was found on either.**
- **The count is right; only the WORDING misleads** — the pill says how MANY keys are off default,
  never WHICH, and never that the stage caused them. The key names are already computed and carried,
  and simply never displayed.

**WHY IT IS NOT BEING REWORDED — his reason, and it is about the surface's future rather than about
the wording.** These HUD diagnostics are **test tooling**. They are eventually going behind the dev
toggle, together with the Quick Test bar, and will not be on screen during a presented race at all.
**Improving a display that is on its way out is not worth the work.**

**THIS COUNTS AS HANDLED WHEN THAT MOVE HAPPENS.** Whoever hides them does not need to reword
anything first, and should not treat this as an open item blocking the move.

**THE MOVE ITSELF HAS NO ENTRY ANYWHERE IN THIS TREE — searched, not assumed** (`docs/` returns
nothing for the Quick Test bar going behind a dev toggle). So this decision is filed here rather
than beside it, and it names the surfaces so that whoever does the move lands on it:

- the in-race pill column — `client/src/screens/RaceScreen/renderRaceFrame.js`, `drawHudPills`, the
  `cfg` row among them
- the Quick Test bar — `client/src/screens/SetupScreen/SetupScreen.jsx`

**WHAT WOULD REOPEN IT.** Only one thing: the diagnostics staying on screen for a presented race
after all. The reason to leave the wording alone is that nobody outside development will read it;
if that stops being true, the reason stops holding and the wording question comes back — with the
key names already available to whoever picks it up.


### D27 · The acceptance of 2026-09-04 REACHES gate item 2 · 2026-09-05

**His decision. Recorded in three places and ACTED ON IN NONE.**

ACCEPTED-FINISH-1 reported this as an open question: item 2 measures behaviour (i) — the closing
zoom not having arrived at the crossing — directly, while his acceptance named item 9. It was
flagged and left to him. **He has now answered: the acceptance reaches item 2.**

**What changes:** what a FAIL on item 2 MEANS. A fail whose cause is the closing zoom not yet
arrived is not, by itself, evidence of a regression — the same standing item 9 has. A fail from any
other cause is still a finding.

**What does NOT change:** item 2's computation, its tolerance, and what it reports. Nothing was
touched (`scripts/endgame-sheet.mjs`).

**★ THE CONSEQUENCE, RECORDED AND NOT TAKEN.** luger-hill and dirt-oval each fail item 2 **alone** at
seed 9, and nothing else. With item 2 inside the acceptance, **both of those failures are accepted
behaviour and neither hides a defect** — measured again on 2026-09-05: both crossings carry the
accepted cause, `binding "level"` with the closing zoom still 0.2585 and 0.5373 ln short of
`photoFinishZoom`. That is written into the `GATE_TRACKS` comment in
`scripts/viewer-invariants.mjs`. **WHICH TRACKS THE GATE RUNS WAS NOT CHANGED**, and may not be
changed on this decision alone — widening the gate is its own decision and has not been given. The
reason already recorded there still stands: a gate that goes red on day one for accepted behaviour
is a gate that gets ignored within a week.

★ **THE WORDING OF THIS PARAGRAPH WAS CORRECTED ON 2026-09-05 (GATE-WIRED-AND-CAUSED-1) AND THE
CORRECTION IS NOT COSMETIC.** It said the two tracks were *"excluded from the SHIP gate"* and that
*"both exclusions now rest entirely on accepted behaviour"*. **There is no exclusion.** `GATE_TRACKS`
names two tracks and the harness keeps the geometries on that list; there is no exclusion list, no
exception mechanism and no skip. Eight tracks are not chosen, and the three that get discussed have
no standing the other five lack. Every measured fact above survives the correction; only the invented
status is gone.

### D28 · The closing phase WILL end a `BATTLE_ZOOM` too · 2026-09-05

**His decision, and it settles a collision rather than adding a rule.** His instruction of
2026-08-24 — *at the start of the closing phase, whatever camera phase is running must be ended* —
**applies to every phase running at that moment, with no exception for a battle shot.**

**Why it needed saying.** [CLOSING-CUT-1](../reports/night/CLOSING-CUT-1.md) (the night of 2026-09-04) measured what is actually running
at that moment and found a `BATTLE_ZOOM` on city-circuit, a SHIP-gate track, with 98% of it still to
come. That met the then-recorded claim that a battle shot near the finish was accepted behaviour, so
the instruction and the acceptance appeared to point opposite ways. **Two things resolve it:** he has
answered the collision here, and the acceptance claim itself was wrong — see the correction below.

**THE MEASURED FACT THAT GOES WITH IT**, from [CLOSING-CUT-1](../reports/night/CLOSING-CUT-1.md), ten tracks at seed 9, one race each:
**four different camera phases occur at the cut** — `LEADER_ZOOM` 4, `OVERVIEW` 3, `LEAD_CHANGE` 2,
`BATTLE_ZOOM` 1, ten of ten races — and **`PHOTO_FINISH` is not among them.** So this decision covers
a real and varied set, not one special case. *(That report was on an unmerged branch when D28 was
written; it landed on 2026-09-05 and is linked above.)*

**BUILD NOTHING. Nothing in `CameraDirector.js` ends a running phase at the closing boundary today**,
and this decision does not build it — the rebuild is its own block. What is recorded is that the
requirement admits no battle-shot exception.

**Consistent with what the gate already assumes:** `scripts/viewer-invariants.mjs` already notes that
the exemption for the group-framing states is about the EARLIER race, so a battle or comeback shot
running after 95% falls under his rule like any other. That line needed no change.

### D29 · `date-fns` STAYS — the 27.1 MB is accepted · 2026-09-05

**His decision: leave it. Nothing is removed, no dependency is changed, no Dockerfile line is
written.**

[IMAGE-DATE-FNS-1](../reports/night/IMAGE-DATE-FNS-1.md) (the night of 2026-09-04) established that `date-fns@2.16.1` is pulled by
`better-sqlite3-session-store`, appears in no `package.json` in the tree, measures **27.1 MB inside
the image — 42% of its dependency tree** — and that **the package which declares it never imports
it**: its only mentions there are its own `package.json` and its test file, and nothing else in the
image imports it either.

**It was not removed then and it is not removed now.** The three clean routes each required something
that was out of scope — an `overrides` entry, dropping the session store, or a version bump — and the
only remaining route, deleting the directory in the Dockerfile, would leave the image's tree
disagreeing with its own manifest. **That is the anonymous-volume defect one layer over**, and the
trade was not worth taking unasked. **He has now made it a decision rather than an open question.**

**WHAT WOULD REOPEN IT:** the session store gaining a real use for `date-fns`, or being replaced for
an unrelated reason — at which point the weight goes with it and nobody needs to decide anything.

### D30 · The deployed client's API address moves from BUILD time to START time · 2026-09-05

**His decision on the one thing standing between this project and a one-command deploy. BUILD
NOTHING — the change is its own block.**

**The problem, measured rather than argued.** `client/src/services/api.js` resolves `API_BASE_URL`
from `VITE_API_URL` **at build time**, falling back to a hard-coded localhost address, and there is
no `.env` anywhere in the tree. Read inside the shipped image, the baked bundle carries exactly one
occurrence of that fallback. **So a visitor loading the app from a public origin sends every API call
to their own machine**, and the artefact is origin-specific: there is no one image, and therefore no
one command.

**His decision: resolve it at START time**, so one image works at any address without a rebuild.

**WHICH OPTIONS THIS CLOSES.** [DEPLOY-NOTES.md](DEPLOY-NOTES.md) §2 laid out three and chose none:

- **A · keep it** — one image per public origin, rebuilt per deployment. **CLOSED.**
- **B · make the default RELATIVE** so every call is same-origin. **CLOSED** — it still decides the
  address when the bundle is built, and it would need the dev server's split ports handled anyway.
- **C · resolve it at RUNTIME** — the server injects its own origin into the served `index.html`, or
  the client reads a small config endpoint. **CHOSEN.** It is the most work and the only one that
  makes the image genuinely portable.

**Still his, and not decided here:** a domain, which reverse proxy terminates TLS, and where the data
lives. **The server has no TLS at all** — searched for, not assumed — and that is a design decision
rather than an omission: it sets `trust proxy` and issues `__Host-` Secure cookies, expecting a
terminator in front.

**WHERE THIS BELONGS — settled 2026-09-05 when `night/2026-09-04` merged.**
[DEPLOY-NOTES.md](DEPLOY-NOTES.md) carries the three options this closes. It did not exist on master
when D30 was written, so the decision was filed here — the register being its proper home anyway —
with a note to connect the two once the branch landed. **That is done: §2 of that document now points
at D30 and does not restate the reasoning, and its "one command" checklist marks hurdle 2 answered
but NOT YET BUILT.**

### D31 · Three of THE SEVEN THAT ARE HIS are closed, and one of them was already built · 2026-09-05

**His decisions, taken together because they were taken together. Nothing is proposed in their place
and no successor item is opened.**

**1 · Coarser fairness bands — CLOSED, not traceable.** The entry said the owner "has raised" a
product-level simplification of the finishing-place bands. It carried **no date, no source and no
evidence** that he did. A question attributed to him that nothing can be traced back to him is not
his to answer, and it has sat in his set since 2026-09-02 on that attribution alone.

**2 · The story layer (owner-cast narrative toolkit) — CLOSED. The subject is implemented by the
director.** ★ **Both source facts were re-established before this was written, not taken from the
entry:**

- `client/src/modules/racePlanner.js:728` — *"Retain the authored ROLE (sovereign-lead / comebacker /
  faller) the generator already produced"*, populated into `plan._heroRoles` and, beside it,
  `plan._cameraPlan` carrying the full authored cast.
- `client/src/modules/camera/comebackDetector.js:64` — `setPlan(cameraPlan)` reads
  `h.role === 'comebacker'` and keeps those indices as the primary comeback candidates. The roles
  are **consumed**, in the shipped camera.

So the roles the entry asked to have DEFINED already exist, are authored per race, and reach the
camera. He considers the subject implemented by the director. **What this does NOT close, because it
is a different question already recorded elsewhere:** the authored **beats** are still discarded on
arrival — that is **PART TWO D14**, unchanged and still his.

**3 · Camera block reset — CLOSED, not traceable.** The entry recorded that a symptom existed
without recording the symptom: *"needs the owner to restate the exact symptom before it is
actionable"*. There is nothing to investigate, and nothing to restate a question about.
**The `relative vs absolute camera weights` question that sat beside it is closed for the same
reason** — no date, no source, and a design question with neither is not a deferral, it is a note
somebody wrote.

### D32 · THE CLOSING PHASE ENDS WHATEVER WAS RUNNING — CLOSED, it is in the tree · 2026-09-05

**His instruction of 2026-08-24 — *at the start of the closing phase, whatever camera phase is
running must be ended, whichever one it was* — is BUILT. The section that carried it as open work is
closed here and moved whole into this register.** Established at source on 2026-09-05
([OPEN-LIST-TRUTH-1](../reports/evolution/OPEN-LIST-TRUTH-1.md)).

**WHAT THE TREE DOES.** `client/src/modules/camera/CameraDirector.js:1663` —
`if (leaderProgress > this._endgameThreshold)` — returns `CAM_STATE.LEADER_ZOOM` at **:1680**,
labelled *"Endgame — leader past threshold → LEADER, bypasses cooldown"*. It admits **one**
exception, `LEAD_CHANGE` at **:1668-1673**, and that exception is itself weight-gated
(CAMERA-WEIGHTS-1). No phase carries its subject past that point by any other route.

**★ IT IS NOT FRAME-EXACT, AND THAT IS THE DELAY `CLOSING-CUT-1` MEASURED.** `_pickNextState`
(**:1544**) is reached only through `_transition` (**:1788**), which `update()` calls only when
`decideTransition` returns TRANSITION — gated by `holdGate = minHold === 0 ? 0 : Math.max(minHold,
stateCap)` at **:956**. So the force takes effect at the running shot's **next decision point**, not
on the frame the closing phase begins.

**★ AND THE TWO BOUNDARIES ARE NOT THE SAME MOMENT, which is why four different phases were seen at
the cut.** The force fires at `_endgameThreshold`, whose value lives in `defaults.js`. The run-in begins
COMPOSING earlier — `_runInComposingNow` is set at **:3505**, after `_scheduleEngaged(...)`, with
`_endgameThreshold` used at **:3493** as the schedule's *deadline* rather than its start. Between
those two moments the previous shot is still running, which is exactly what CLOSING-CUT-1 recorded.

**★ THE LIMIT, AND ITS PRICE — recorded so this does not come back as a proposal.**
`CameraDirector.js:1675-1678` (RUNIN-OWNS-1): *"the run-in owns the endgame's FRAMING, not its state
slot… Taking the slot here was the previous shape and it cost the photo finish its slow motion,
which RaceScreen triggers off `hudState === 'PHOTO_FINISH'`."* **Both halves verified at source:**
the branch returns a state and touches no framing, and
`client/src/screens/RaceScreen/index.jsx:943` reads `const isPhotoFinish = hud === 'PHOTO_FINISH'`,
which selects `photoFinishSlowmoFactor` at **:946-947**. A rebuild that takes the state slot removes
the slow motion.

**SUPERSEDED BY THE TREE:** that section's own closing sentence — *"nothing in `CameraDirector.js`
ends a running phase at that boundary today"* — and the BACKLOG-VERDICTS-1 verdict of 2026-09-02 that
repeated it. Both are wrong about the tree as it stands. **Everything else the section carried is
measurement and is not withdrawn**: CLOSING-CUT-1's four phases at the cut, LATE-LEAD-HUNT-1's and
LATE-LEAD-AXIS-1's 250 opening-glide hits over 1,260 races, and the standing warning that a big zoom
change needs a glide or an anchor. **Nothing was built here and nothing is proposed.**

### D33 · Three items are to be MEASURED or NAMED first — recorded, not designed · 2026-09-05

**His decisions of 2026-09-05, given together, on three items that stay OPEN.** Recorded here so the
items keep their place unchanged and the reason they are still open is not re-derived.

**1 · The race identity.** A new short value is to REPLACE the seed as the thing that repeats a race.
**Not designed here.** What the seed does today, at source: `SetupScreen.jsx:533` puts `racePlanSeed`
in the payload and `:508` and `:537` put the roster and the action stage there with it — but
`RaceScreen/index.jsx:476` and `:483` gather every config through `loadRaceDynamicsConfig()` and
`buildWorldConfig(...)`, which read the HOST'S STORAGE at race start. So the same seed on two
machines is two races.

**2 · The comeback BEATS (D14).** To be **MEASURED first** — night piece L, which was not reached.
Re-established at source: `comebackDetector.js:64-75` keeps `role === 'comebacker'` and nothing else;
the per-hero `beats` array is dropped on arrival, and no code under
`client/src/modules/camera/` reads a hero's beats.

**3 · The render fingerprint's blind spot.** To be taken into a **night run**. Its entry under THE
SEVEN THAT ARE HIS is left exactly as it stands; the count two records disagreed on is settled in
[OPEN-LIST-TRUTH-1](../reports/evolution/OPEN-LIST-TRUTH-1.md) and both were right about different
quantities — **THREE declared fields are absent from the instrument, and the blindness costs TWO
behaviours**, because the third (`state`) is read by no live drawing code.

**verify (section-wide):** none possible — **this is his time.** No command can report whether he has watched a race.

- [x] ~~**PROPOSED OWNER SESSION — his time, not scheduled here.**~~ **SUPERSEDED, NOT SCHEDULED —
      see PART TWO D13.** The session was one race per unseen track (dirt-oval, garden-path,
      ice-track, luger-hill, river-run, seatrack, space-sprint) plus one pass watching COMEBACK_ZOOM
      and LEAD_CHANGE, and it is replaced by a standing principle rather than booked:
      **every acceptance is a sample** ([VERIFY-RULES.md R5a](VERIFY-RULES.md)). Ten more races
      would have produced ten more samples, not a covered surface.
      **AND THE THREE-OF-TEN-TRACKS FRAMING IS RETIRED WITH IT.** It came from a documentation
      COUNT on 2026-08-05 — the tracks that happened to be named in write-ups — not from any record
      of what he watched. **No replacement number is offered**; the honest one is not known.
      The sentence the item was built around SURVIVES, because it is the principle in miniature:
      every "owner-approved" claim in the repo is evidence about the track and state it was given
      on, and nothing more — and now, explicitly, about the SEED as well.
      Reference: [CAMERA_DIRECTOR.md §8.3](CAMERA_DIRECTOR.md) (was §7.3 until ONE-TRUTH-2 renumbered a duplicated section 7).


## Documentation (2026-08-07, from DOC-ORDER-1)

- [x] ~~**Authentication and authorization — DESIGN EXISTS, nothing is built.**~~ **NEVER TRUE as
      written today — established at source 2026-08-23.** `server/src/auth/` holds `authRouter.js`,
      `csrf.js`, `guards.js`, `paths.js` and their tests, and **37 commits** touch that directory
      from `d0a57d44` onward. **The POINTER below is why this line is kept**, and it is the useful
      part: the full v3.2 design
      (route inventory, session model, CSRF posture, the E2E test prerequisites) is
      [archive/AUTH.md](archive/AUTH.md). It was moved to the archive on 2026-08-07 because it
      described a RaceArena that does not exist while sitting among the documents that describe the
      one that does — **archived is not abandoned**: if auth is built, that document is the starting
      point and this line is how you find it. Related: **Q-16** below (the CORS wildcard, deliberately
      accepted for local-only operation) becomes binding the moment this is built.

## The owner's camera-defaults session (2026-08-06, from MERGE-AND-GUARD-1)

- [x] **CLOSED 2026-08-22 by `46736d81`** — the shipped default is 5 (`defaults.js:883`) and
      `git ls-remote --heads origin | grep -c min-racers-visible` returns 0, so the branch is gone from
      the origin. **~~FIRST ITEM — `minRacersVisible` is already done and waiting.~~** The reasoning below
      is kept because it states a general rule about branches that outlive their decision. Branch
      **`feat/min-racers-visible-5`** (`c57e37d4`) sets the shipped default to the value his own
      recorded verdict names — his words on 2026-08-05, _"`minRacersVisible` stays at 5"_, against a
      source that said 3 ([CAMERA_DIRECTOR.md §8.1](CAMERA_DIRECTOR.md)). It is **committed,
      measured, NOT minted and NOT merged**, deliberately.
      **What it costs, and why it belongs in the sitting rather than alone:** it moves **TWO**
      fingerprints, not one — the camera one AND the **render** one, because
      `scripts/render-fingerprint.mjs` builds a real `CameraDirector`, so any change to the shot
      changes the draw-call transform on every sampled frame. **Any camera-default change has this
      property**, which is the whole argument for batching them: one re-mint of two fingerprints and
      one eye test can cover every knob he changes that day, where doing them one at a time pays the
      ceremony over and over.
      Already measured on that branch: the world fingerprint does NOT move, and the full client
      suite passes unchanged. What is still owed is the mint, and his eye on the state the knob
      governs (the company guarantee, in both the torn-apart and tight-pack regimes he named).

## Dev Screen labels (2026-08-05, from FINISH-COMPANY-1)

- [x] ~~**The two finish knobs read alike and govern different moments.**~~ **CLOSED by
      `82a03eb7` (ENDING-HOLD-1, 2026-08-12) — confirmed at source 2026-08-23**, not taken from the
      report that claimed it: both controls are now numbered by ending phase in
      `CameraAdvancedSection.jsx` (`:1491` and `:1635`), and the two labels this item quoted exist
      nowhere in the tree. **The rule it stated stands and is why the line is kept:** two controls
      governing different moments must not be able to read as one control at a glance — a tooltip
      that explains the difference is not a substitute for a label that shows it.

## `RaceScreen` is not testable — ✅ ANSWERED 2026-09-04 ([RACESCREEN-MOUNT-1](../reports/night/RACESCREEN-MOUNT-1.md))

**It mounts.** `client/src/screens/RaceScreen/mount.test.jsx` renders the real component, gets it
past its own `Loading…` placeholder, and asserts the race chrome is on the page. Three tests, and
the run log shows the real `CameraDirector` initialising (`[RA CAMERA LIVE TRUTH] … cameraSeed=…`),
so the race is genuinely built rather than the chrome merely drawn.

**★ THIS SUPERSEDES D2, WHICH IS NOT WITHDRAWN.** D2 (2026-08-23) decided to keep the finding and
do no work — *"what is closed is the question of whether to act on it"*. The night chain of
2026-09-04 re-opened exactly that question and ordered the test, with its own reason: **the action
dial is about to be built on this screen.** D2 was not wrong; the trade changed when the next
feature landed on this file.

**NO PRODUCTION CODE WAS CHANGED.** RACESCREEN-SEAM-1 priced a seam at one line (a default
parameter for `canvas.getContext`) and concluded the file did not need it. **It still does not** —
`getContext` is stubbed in the test, which is where scaffolding belongs. Five things are supplied
from outside the component: `sessionStorage['activeRace']`, the track geometry in `localStorage`
(**the real shipped record** from `server/seeds/tracks/`, not a hand-made shape), a 2D context, a
bounded `requestAnimationFrame`, and a Router.

**★ AND THE FIFTH ONE IS THE FINDING WORTH KEEPING.** `index.jsx` imports no router package, so
grepping the file for `react-router` says it needs none — **and that is wrong.** It calls
`useFadeNavigate()` at `:121`, and that hook (`contexts/TransitionContext.jsx:47`) falls back to
`useNavigate()`, which throws outside a Router. It was found by RUNNING the mount, not by reading
for it. That is a small live example of this entry's own thesis: a source-reading test is a lexical
approximation of behaviour.

**SABOTAGE — 3 of 3 caught, with a green control, each mutation applied to the real `index.jsx` and
the file restored byte-identical:**

| the defect it stands for | result |
| --- | --- |
| a reference error in the animation effect — the screen never renders | **RED**, 3/3 tests |
| the load effect never setting `raceData` — a permanent `Loading…` card, no error, no crash | **RED**, 3/3 tests |
| the geometry lookup always failing — the error card instead of the race | **RED**, 3/3 tests |

All three ship silently on master today, because not one existing test renders the component —
`App.test.jsx:18` replaces it with `() => null`.

**⚠ THIS ENTRY'S OWN `verify` COMMAND DOES NOT FIRE, AND IT IS NOT GOING TO.**
`git grep -n "render(<RaceScreen" -- '*.jsx'` still returns nothing and exits 1 — because the screen
**cannot** be rendered in that shape. It needs a Router, so the mount reads
`render(<MemoryRouter …><RaceScreen /></MemoryRouter>)`. The verify line was written against a form
the component does not have. **The command to use instead is
`git grep -ln "RaceScreen" -- 'client/src/screens/RaceScreen/mount.test.jsx'`, or simply run that
file.** Recorded rather than quietly fixed, because a liveness check that was itself a lexical
guess is the same lesson one level up.

**WHAT THIS DOES NOT DO.** It is a smoke test: it proves the screen renders, not that it renders
anything correctly. Nothing about the picture, the camera or the physics is asserted, and it must
not grow into that — `render-fingerprint.mjs` and `viewer-invariants.mjs` drive the real bundle in
a real browser and are strictly better instruments for every one of those questions. **What this
catches is the class they cannot: the screen failing to render at all.** The file is still 1,959
lines and no rewrite is implied, proposed or wanted.

<details><summary>The original PART ONE entry, verbatim</summary>


- [ ] **`client/src/screens/RaceScreen/index.jsx` cannot be mounted in a test, so the behaviour that
      lives inside it can only be proven by READING ITS SOURCE.** This is a finding with evidence, not
      a proposal — nothing is proposed here, and no rewrite is implied.

  **The evidence, established at source on 2026-08-22:**

  - **One component, 1907 lines.** `wc -l client/src/screens/RaceScreen/index.jsx`.
  - **One file imports it to USE it, and no test in the tree renders it.**
    `git grep -n "screens/RaceScreen/index.jsx"` over the whole tree returns exactly one real import
    — `client/src/App.jsx:13`. **The two test files that name it both name it in order to AVOID it**,
    and they are the finding rather than a footnote to it:
    `client/src/App.test.jsx:18` is `vi.mock('./screens/RaceScreen/index.jsx', () => ({ default: () => null }))`
    — the app's own test replaces the race screen with an empty component — and
    `client/src/modules/buildIdentitySource.test.js` opens it with `readFileSync` and asserts
    against its TEXT. Every remaining hit names a SIBLING module (`renderRaceFrame.js`,
    `racePhase.js`, `labelFormHold.js`, `endingSchedule.js`), which is the third shape of the same
    workaround: what needed testing was moved OUT, one file at a time.
  - **First paint returns a placeholder.** `index.jsx:1746` — `if (!raceData) return <Loading…>`.
    `raceData` is null on mount (`:175`) and is filled by an effect that reads
    `sessionStorage['activeRace']` and throws into an error state when the key is absent (`:381-389`).
    So a bare mount renders the loading card and nothing under test is ever constructed.
  - **The race is built inside a second effect that needs a canvas AND a geometry.**
    `:393` — `if (!raceData || !canvasRef.current) return;` — then `:416` `getTrack(...)`, which reads
    the geometry out of `localStorage` and returns null when it is not there, setting an error.
  - **The draw loop is rAF-driven** (`:1684`, `:1687`) and wants a 2D context.
  - **Six `useEffect`s**, of which the two above gate everything the screen does.

  **What it has already cost, named because it is the reason this entry exists.** CEREMONY-SKIP-2
  (`608ad5ba`) was ordered to prove three guards on the ceremony-skip handler by mounting the screen.
  **All three had to be written against a FIXTURE that reproduces the screen's DOM shape plus a
  TRANSCRIPTION of the handler**, because mounting the real component would have tested the
  scaffolding and every one of its failure modes would have landed on that file as a flake. The
  compromise was stated in the report rather than implied — and it forced two further source-reading
  tests to hold the transcription and the attachment to the real file
  (`ceremonySkip.test.jsx`, the two `readFileSync` tests). **A source-reading test is a lexical
  approximation of behaviour**; it catches a rename and a move, and it cannot catch a wrong value at
  runtime.

  **verify:** `git grep -n "render(<RaceScreen" -- '*.jsx'`. **STILL OPEN while it returns nothing
  and exits 1** — that is today's output. The day it returns a line, somebody has mounted the screen
  and the finding is answered. **The empty result is evidence because the pattern can match:**
  `git grep -ln "render(<" -- '*.test.jsx'` finds it in dozens of files, `App.test.jsx` among them.
  Size, separately: `git grep -c "" client/src/screens/RaceScreen/index.jsx`.

  **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** the finding holds — `git grep -n "render(<RaceScreen" -- '*.jsx'` still returns nothing where `render(<` matches in 34 test files. Waiting on nobody: D2 (2026-08-23) declined to act on it and RACESCREEN-SEAM-1 (`81904563`, 2026-09-02) priced the seam at **one line** — a default parameter for `canvas.getContext` — and concluded the file does not need it, because everything a mount would exercise already has a better driver.

</details>

## Instrument coverage residuals (2026-08-05, from FINISH-MOTION-1)

- [x] ~~**Garden Path does not finish** — **CANNOT ESTABLISH why, 2026-08-23.** That it does not
      finish is confirmed by three separate reports. *What would decide the WHY:* a driven race on
      garden-path with the finish accounting instrumented — a measurement, not a grep, so no
      `verify:` command can stand in for it. Within the shared driver's 200 s ceiling at n=40 / 60 s
      requested (`finishedCount` still 0 at frame 12000), so it is unmeasurable for any finish-phase
      harness — 9 of 10 tracks. Not a camera fault; worth asking why a 60-second race exceeds 200
      seconds of simulation.~~
      **CLOSED 2026-09-03 (GARDEN-PATH-CLOSE-1) — IT FINISHES, and the RE-VERDICT below is what
      closed it.** Moved here from PART ONE's *Instrument coverage residuals* **whole**: every verdict
      it collected is kept, INCLUDING the one that was wrong, because **how that one went wrong is the
      most useful thing on the entry** and deleting it would delete the lesson with it.

      **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE, and it cannot be established mechanically:** it needs a driven race with the finish accounting instrumented. The premise is confirmed as recently as today — `scripts/camera-fingerprint.mjs:327` documents its "at least one track" gate as existing **because** garden-path does not finish inside the harness's 200 s ceiling. Waiting on tonight's **piece 11**. *(Note for a later reader: the 2026-08-25 section above records garden-path completing 20/20 under the beetle; that is the sweep driver, and this is the fingerprint harness. Which of the two changed was not settled by this pass and no race was run for it.)*

      **★ RE-VERDICT 2026-09-03 (CAMERA-GATE-1) — FALSE. GARDEN-PATH FINISHES.** The race the verdict above asked for was run, on the very harness it cited: `node scripts/camera-fingerprint.mjs` reports **`garden-path … 4916 frames (300 after the last crossing)`** and **`10 of 10 tracks contributed FINISHED frames`**. It uses **4,916 of the 12,000 frames** the 200 s ceiling allows — **41%**, with 102 seconds of headroom. It became true on **2026-08-25**, when `d73ec6a9` gave the track the beetle and two laps.
      **THE VERDICT ABOVE IS THE ONE CONTAMINATED ENTRY IN ITS OWN PASS**, and how it went wrong is worth more than the fact: it said the question "cannot be established mechanically", and then established it anyway — from a COMMENT in `camera-fingerprint.mjs` that had itself been false since 2026-08-25. **Its own closing note named exactly the missing step** — *"no race was run for it"* — and the race, when finally run, took 26 seconds. Audited across all **99** of that pass's verdicts, **this is the only one whose evidence was a claim rather than the tree.** The false comment, and a second copy of it the instrument PRINTED on every run, are removed by CAMERA-GATE-1.

- [x] ~~**A FINGERPRINT EXPECTED TO MOVE STOPS GUARDING WHAT MOVED WITH IT** — proposed convention:
      any block that re-mints names one or two specific invariants that must NOT move, and measures
      them.~~ **ADOPTED 2026-08-23 — PART TWO D20.** It is now a standing rule with a home:
      [VERIFY-RULES.md R17](VERIFY-RULES.md). **The evidence it was built on is kept because it is
      the reason the rule exists:** FINISH-MOTION-1 caught a 108 px regression in the RESTING frame
      only by accident, while measuring something else — the camera fingerprint moved, as intended,
      so the regression would have been read as intended too.
      *(It was RE-SORTED out of "small and self-contained" on 2026-08-23 on the grounds that a
      standing obligation on every future block is his call rather than a night's tidying. That
      re-sort was right, and the decision came the same day.)*

- [x] ~~**THE RENDER FINGERPRINT CANNOT SEE THE FINISH PHASE.**~~ **CLOSED by `b9579f59`
      (FINISH-WINDOW-1 A) — confirmed at source 2026-08-23:** `render-fingerprint.mjs` now drives
      **5600** frames and samples **sixteen** points running past 5450, ten of them beyond the old
      ceiling, so the 3466–5218 finish window this item named is covered. **The rule it stated
      stands:** an instrument that cannot reach a phase did not clear that phase — it was silent
      about it, and silence is not a pass. The fix
      needs a DECISION, not a patch: a second sample set that runs past the finish, or one
      event-anchored sample ("the frame after FINISH_OVERVIEW begins") — which the harness's own
      header argues against on reproducibility grounds ("fixed indices, never events").

## Build-identity residuals (2026-08-05, from BUILD-UNKNOWN-1)

- [x] ★★ **`0xC0000142` — CLOSED 2026-10-08 (owner's decision, on the SOAK-1 part C evidence). Was: IT HAPPENED AGAIN. The watch this row set has FIRED, and the row is no
      longer an anecdote. — ESCALATED 2026-09-25.**
      ★ **Second occurrence: 2026-09-19**, six weeks after the first —
      `reports/night/BREAKAWAY-GROWTH-1.md:457`, a running dev server reporting `build unknown` with
      `git rev-parse --short HEAD: exit 3221225794`, so its badge named no commit and **every eye test
      taken on 5173 before the restart was taken on a build whose identity the badge could not
      state.** Written up as a lesson at `docs/LESSONS.md:3641`.
      ★ **The work is narrower than the row implies: the POLL half already exists.**
      `client/vite-plugin-ra-build.js` reads mtime at `:177` without spawning; what still spawns a git
      child per check is the watcher path at `:331-333`. That one path is the whole of it.
      ★ Not claimed: that the two occurrences share a cause. Two is not a pattern either — it is the
      end of the anecdote. The original text follows. A 15-hour dev server became permanently unable to spawn ANY child process
      (STATUS_DLL_INIT_FAILED) while the machine was otherwise healthy: 1485 handles, 485 MB, 9.7 GB
      free. Restarting the process cleared it. The plugin spawns three `git` children per watcher
      re-check, throttled to 400 ms, which over fifteen hours is a lot of process creation — the
      leading suspect is a session-level resource (desktop heap) rather than anything in this repo.
      **Not acted on:** one occurrence is an anecdote. If it happens again, the fix is to stop
      spawning per-event — read `.git/HEAD` and `.git/index` directly for the common case and shell
      out only when they change.
      **AND IT IS NOT THE OneDrive/ReparsePoint CONDITION — folded in here 2026-08-23, because it
      was a separate open item and is not a separate observation.** `.git` IS a reparse point on this
      machine and the worktree stubs already resist deletion for that reason, so it was the natural
      suspect and was TESTED: a fresh process on the same tree, with the failing server's exact
      104-variable environment, read the identity correctly. The exit code names a process-creation
      failure, not a filesystem one. **Two OneDrive findings, not three** — and this half exists to
      stop the third being invented every time somebody meets the first.
      **verify:** none — this is a WATCH, and it closes when a second occurrence happens or the
      machine is retired, neither of which a command can tell you. Said explicitly rather than
      carrying a check that cannot fail.

      **VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** it is a WATCH by construction and closes on a second occurrence or on the machine being retired. One occurrence still.

      **VERDICT 2026-09-25 (BACKLOG-TRUTH-1) — STILL OPEN, AND THIS ROW'S OWN WATCH CONDITION HAS FIRED.**
      The row says "one occurrence is an anecdote" and sets the trigger: watch for a second. **There
      was a second, and nobody came back to this row.**
      ★ **2026-09-19, six weeks after the first**
      (**`reports/night/BREAKAWAY-GROWTH-1.md:457`**): a running dev server reported `build unknown`
      with `git rev-parse --short HEAD: exit 3221225794` — the same `0xC0000142` — so its badge named
      no commit, and every eye test taken on 5173 before the restart was taken on a build whose
      identity the badge could not state. It is written up as a lesson at **`docs/LESSONS.md:3641`**.
      ★ **The named fix is still not done:** `client/vite-plugin-ra-build.js:79` still shells out to
      git per check rather than reading `.git/HEAD` and `.git/index` directly.
      ★ **What is NOT claimed here:** that the two share a cause. Two is not a pattern either; it is
      the end of the anecdote, and this row's own condition for looking again.

      **VERDICT 2026-09-25 (WORKBENCH-THREE) — NARROWED. The spawning path is closed; the Windows
      condition is not, and cannot be closed from here.**
      ★ **What was done:** the watcher no longer spawns. `client/vite-plugin-ra-build.js`'s
      change/add/unlink handlers used to call `recheck()` directly, so every source save past the
      400 ms throttle ran `readBuildInfo()` and **three git children**. They now consult the SAME
      `gitMoved()` mtime comparison the interval already owned — shared, not copied, so the two can
      never disagree about whether a git file moved.
      ★ **MEASURED, because a fix to a spawn-volume problem that does not measure spawn volume has
      not been demonstrated.** A burst of **20 source saves 120 ms apart**, no git file moving:
      **6 `readBuildInfo` calls = 18 git children BEFORE, 0 calls = 0 children AFTER.** Counted by
      driving the plugin's own exported `makeMtimePoll` and `recheck`'s real 400 ms throttle through
      both wirings; the x3 is the three `spawnSync` sites at `:124`, `:127`, `:135`.
      ★ **WHAT IS NOT CLAIMED:** that this fixes `0xC0000142`. That is a Windows session-resource
      failure under sustained process creation; what is removed is the sustained part. **If it
      happens a third time, this row is the wrong suspect** and the next place to look is elsewhere.
      ★ The badge's content, the poll interval and what gets reported are all unchanged.

      **VERDICT 2026-10-07 (SOAK-1 part C) — STILL OPEN, BY THIS ROW'S OWN RULE.** The rule:
      close only if no git child is spawned per source save, the badge stays correct all night,
      and no process-creation error occurs. A Vite dev server ran 9 hours in a clone with
      `GIT_TRACE2_EVENT` recording every git it started, through 16,093 source saves (one every 2 s)
      and 8 hourly commits.
      - **git children per save: 0.** 86 git calls in all: 5 at start-up, 27 from the badge reads,
        54 after the commits; none unexplained.
      - **Process-creation errors: none.**
      - **The badge: commit and branch right 10 times out of 10, but the dirty mark was wrong.** The
        tree was modified almost all night and the badge never said `+dirty`.

      The cause is the 2026-09-25 change itself: identity is re-read only when `.git/HEAD` or
      `.git/index` move (`gitMoved()`), and a source save moves neither.
      [reports/release/SOAK-1.md](../reports/release/SOAK-1.md), part C.
      **verify:** modify a tracked file under a running dev server; the badge shows `+dirty` (today it
      does not until the next git operation).

      **CLOSED 2026-10-08 — the owner's decision, on the SOAK-1 part C evidence.** A Vite dev server
      ran 9 hours with every git it started recorded: **0 git children over 16,093 source saves**, **no
      process-creation error**, and the badge's **commit and branch right 10 times out of 10**.
      ★ **Recorded as a known limitation, with no fix:** on the Windows dev server the badge's `+dirty`
      mark appears only after the next git operation, because the identity is re-read only when
      `.git/HEAD` or `.git/index` move. It does not exist on a production install, where the build
      identity comes from the build, and the test-aids switch hides the badge there.

- [x] **DONE — the build badge's failure path carries its reason.** `git()` captured stderr and the
      exit status instead of discarding both; every failure returns the unknown identity WITH a
      one-line cause; the dev server prints the identity it will serve at start-up and warns when the
      reason changes. Also fixed two things the tests found: a failing `status --porcelain` used to
      be reported as `dirty: false` (a clean tree it had never looked at), and the `|| 'detached'`
      fallback was dead because git prints the literal `HEAD`.

## Measurement and guard residuals (2026-08-05)

- [x] ~~**The juxtaposition rule for reports.**~~ **ADOPTED 2026-08-23 — PART TWO D19**, in the
      NARROW form the item argued for, and it now lives in [VERIFY-RULES.md R16](VERIFY-RULES.md).
      **The argument is kept because it is what makes the rule narrow:** not "every number carries
      its identity", which is ceremony — most figures sit under a shared header that already covers
      them. **The hazard lives in COMPARISON, not in isolation:** a number alone can be wrong, but it
      cannot mislead by comparison. In practice a table gets one identity line above it, and a table
      mixing arms gets an identity column. NIGHT-1 needed the second and did not have it, which is
      the instance this came from.
      *(RE-SORTED out of bucket (i) on 2026-08-23 — BACKLOG-HONEST-1 STEP E had called it "a
      convention, no code", which was wrong about the axis that matters. A rule is not small because
      it is short.)*

- [x] **DONE (ONE-DRIVER-1) — four measurement scripts now share one driver, and the race identity
      is printed.** `scripts/lib/raceDriver.mjs`; `corridor-truth`, `edge-crossing`, `tracking-lag`
      and `his-shot-truth` ported with all seven captured outputs reproducing exactly and all three
      fingerprints bit-identical. The deliverable turned out to be the IDENTITY, not the
      deduplication: the four were never meant to be identical (`his-shot-truth` runs the owner's
      n=65 context), and the defect was that nothing said so where the numbers are read.

- [x] **DONE — `check-index` now passes BOTH directions** (verified 2026-08-22 by
      OPEN-ITEMS-2026-08-22 against the source, not the report). `scripts/check-index.mjs:11-12` states
      it, and its run line reports dangling links as well as unindexed reports. The text below is
      kept because its REASONING — a partial guard is indistinguishable from a complete one while
      everything is clean — is the general rule, and it is why the fix was worth making.
      ~~It walks `reports/evolution/*.md` and asserts each is referenced from `INDEX.md`; an INDEX
      line naming a report that does not exist is invisible to it.~~ Same shape as the `check-tags` gap closed in TAG-GUARD-2/3, and the same corollary
      applies: **until it is closed, the guard should say inside itself which direction it does not
      check** — a partial guard is indistinguishable from a complete one while everything is clean
      (Lesson 201). Note `check-doc-links` already catches a _dangling link_, so the uncovered case is
      an INDEX entry that names a report in prose, or links a path that resolves to something else.

---

## Camera residuals after CAMERA-COMPANY-ONLY-3 (2026-08-05)

- [x] ~~**`MAX_CAM_ZOOM` is the real limiter at the tight end of the control.**~~ **CLOSED
      2026-08-23 — the fact is now written on the constant itself** (`camera/projection.js`), which
      is where anyone tuning the low end will meet it, rather than in a backlog nobody reads while
      editing. **The value is not restated here; read it there.**
      **AND THE ITEM'S OWN NUMBER DID NOT REPRODUCE.** It said "every track delivers 85.3 world px
      rather than the nominal 75". Re-measured, the answer is **track-dependent**: at 0.25 corridors
      the cap binds on searound, dirt-oval and city-circuit and does NOT bind on river-run or
      space-sprint. **That is a more useful fact than the one recorded** — the same setting means
      different things on different tracks at the tight end, which is the exact class of problem
      CAMERA-ZOOM-UNIT-1 raised this constant to remove, reappearing below the range that block
      checked. The 85.3 figure was not chased; what is written is what was re-measured.
      **verify:** `grep -c "BUT IT DOES BIND" client/src/modules/camera/projection.js` — **still
      closed while it returns 1.**

---

## Before the VPS migration

- [x] **CLOSED 2026-10-08.** **THE SHIPPED `docker-compose.yml` SETS NO LOG SIZE LIMIT.** It has no `logging:` options, so
      Docker's `json-file` log grows without a bound. The server wrote 94 bytes in 9 hours (nothing
      logs per request), so this is a limit missing, not a log growing. A burst of warnings would
      have no ceiling.
      **verify:** `docker compose config` shows no `logging:` under the service.
      ★★ **CLOSED 2026-10-08.** The shipped `docker-compose.yml` now rotates its service's log:
      `json-file`, `max-size: 10m`, `max-file: 5`, the same as `deploy/docker-compose.prod.yml` on
      `feat/vps-install`. Nothing else in the file changed. `docker compose config` shows the `logging:`
      block under the service.

- [x] **CLOSED 2026-10-08 (decided: every race is kept for ever, by design).** **THE RACE STORE KEEPS EVERY RACE FOR EVER — by design, and unbounded.** Rows are immutable
      by trigger (`server/src/races/raceStore.js:211`), and no retention exists. 10,125 bytes per
      race measured over 12,558 races; 54 MiB after 90 days at 60 races a day. Whether a retention
      rule is wanted is a decision, not a defect.
      **verify:** `races.sqlite` size against the race count.
      ★★ **CLOSED 2026-10-08 — decided: the race store keeps every race for ever, by design.** No
      retention is built. **Why the size is acceptable:** SOAK-1 measured **10,125 bytes per stored
      race**, over 12,558 races (reports/release/SOAK-1.md, part B). That is about 54 MiB after 90 days
      at a generous 60 races a day, and about 0.2 GiB a year: far inside any VPS disk.

- [x] **CLOSED 2026-10-08 (TRACK-BACKUP-RETENTION-1, merged).** **TRACK BACKUPS ARE NEVER REMOVED.** Every track create, edit and background change writes a
      full copy to `tracks-backups/YYYY-MM-DD/` (`server/src/routes/tracks.js:253`, called at `:525`,
      `:553`, `:589`, `:631`). `docs/TRACK_LIFECYCLE.md:158` states "No auto-cleanup". A 30 KB track
      saved 30,000 times is 1 GB. Not reached in practice; unbounded by construction.
      **verify:** `find <data>/tracks-backups -type f | wc -l` grows by one per track save and never
      shrinks.
      ★★ **CLOSED 2026-10-08 — TRACK-BACKUP-RETENTION-1, merged; decided that day: keep the newest
      20 per track.** `writeTrackBackup` (`server/src/routes/tracks.js`) calls `pruneTrackBackups`
      (`server/utils/trackBackupRetention.js`) right after each backup.
      - It keeps that track's newest 20 and removes its older ones, ordered by the day folder and the
        time in the name, never by mtime.
      - It never removes the backup just written, another track's backups, or the live track file.
      - It is non-fatal. An existing excess is pruned at the track's next save; there is no start-up
        sweep.
      - Six tests, sabotaged once (oldest-first instead of newest-first: red). Documented in
        DEPLOYMENT.md, TRACK_LIFECYCLE.md and ARCHITECTURE.md, whose "no auto-cleanup" lines are
        corrected.

- [x] **CLOSED 2026-10-08 (VERIFY-OFF-MAIN-1, merged).** ★★ **EIGHT REQUESTS FAILED WITH A CONNECTION ERROR, EVERY ONE DURING A VERIFY.** No HTTP status
      at all — the client's connection ended. 8 of 566,225, at 22:47, 23:52, 00:17 (×2), 04:12 (×3)
      and 06:47 UTC, each after 4.3–5.4 s, which is a verify's length. The cause is established by
      experiment in SOAK-1.md, *Causes*.
      **verify:** `reports/release/SOAK-1/keepalive.mjs` against a server on your own port —
      connection errors per arm.
      ★★ **CLOSED 2026-10-08 — by the verify fix (VERIFY-OFF-MAIN-1), merged.** The cause was established
      in SOAK-1 (*Causes*): keep-alive connections closed by the server's 5-second timer, which fires
      late after an event-loop block. A browser only waited (Chromium, 0 errors in 829 requests).
      - **A/B, 2 h per arm:** arm B (the fix) had **0 connection errors**, none of them inside a verify,
        in 130,336 requests.
      - Arm A (master) had 11 network errors in 112,546 requests, every one inside a verify, plus 10
        timeouts. The 10 timeouts are an artefact of the host being suspended for 11 minutes, and are
        not counted.
      - No keep-alive or timeout setting was changed: the errors did not reproduce after the fix.

- [x] **CLOSED 2026-10-08 (VERIFY-OFF-MAIN-1, merged).** ★★ **A VERIFY STOPS THE WHOLE SERVER FOR ITS LENGTH — 1.5 to 5.4 SECONDS.**
      `POST /api/races/:shortKey/verify` replays the race synchronously on the server's only thread
      (`server/src/routes/races.js:268`, `replayStoredRace`). Measured over 89 verifies:
      - 20 racers: median 1.7 s (1.5–2.3 s);
      - 40 racers: median 4.3 s (3.5–5.4 s).

      Every other request waits for it, and every route group had minutes with a p99 over one
      second, on the verify ticks. `reports/release/VERIFY-ON-DEMAND-1.md:150` records the blocking as
      known; the soak measures what it costs.
      **verify:** during a verify, `GET /api/health` answers; time it. Today: the verify's full
      length.
      ★★ **CLOSED 2026-10-08 — VERIFY-OFF-MAIN-1, merged.** The replay runs on a worker thread
      (`server/src/races/verifyOffMainThread.js`, `verifyReplay.worker.js`), one at a time per server; a
      second verify while one runs gets 429. The replay code is unchanged.
      - **The main thread's longest block during a verify:** 17–27 ms against 1,544–5,897 ms on master
        (n = 12 stored races of the soak's data, `compare-verify.mjs`). All 12 answers are identical.
      - **A/B, 2 h per arm, the same 15,215-race starting copy** (SOAK-1.md, *The verify fix — A/B*):
        - the longest wait of a request during a verify was 560 ms (master 11,543 ms);
        - minutes with a p99 over 1 s: 0 (master 18);
        - 0 5xx, all 19 verifies identical.

- [x] **CLOSED 2026-10-08 (BOUNDED-EVAL-1, merged).** ★ **THE PERIOD EVALUATION READS EVERY RACE OF THE PERIOD AT ONCE, IN FULL.**
      `listRacesInPeriod` (`server/src/races/raceStore.js:574-582`) loads and hydrates every race —
      roster, world configuration and all — though `evaluatePeriod` reads two fields of each.
      - Its median grows by **36 ms per 1,000 stored races**: 242 ms at 13,424, held synchronously
        on every call.
      - The server's memory high-water mark grows by **~30 MiB per 1,000 races**: 183 → 544 MiB.
      - The memory floor stays flat (92 → 96 MiB).
      - At 60 races a day: ~197 ms and ~250 MiB after 90 days.

      **verify:** the in-process probe in `reports/release/SOAK-1/inproc.mjs` — heap held by one
      evaluation, against the race count.
      ★★ **CLOSED 2026-10-08 — BOUNDED-EVAL-1, merged.** `raceResultsInPeriod` (`server/src/races/raceStore.js`)
      streams `race_source` and `results`, one row at a time, instead of hydrating the whole period.
      - **Byte-identical** answers: 9 of 9 on the soak's data (3 teams × full year, one hour, empty
        period) and the fixture test `periodEvaluation.test.js`.
      - Live heap for a 5,072-race evaluation: **37.79 → 0.02 MiB**.
      - **In-process heap check, 60 min of the soak's load on the 15,215-race starting copy** (SOAK-1.md,
        *The period-evaluation fix — heap check*):
        - retained heap after a GC over minutes 30–60 went 17.67 → 17.07 MiB (master 17.58 → 16.95);
        - the snapshot diff from minute 30 to 61 names nothing of the server that grows;
        - live heap max 74 MiB (master 423), RSS max 333 MiB (master 783);
        - the evaluation's median was 370 ms (master 2,552 ms);
        - 60,480 requests were served (master 15,998), with 0 5xx.

- [x] ~~**`server/` is audited by nothing.**~~ **CLOSED — confirmed at source 2026-08-23:**
      `ci.yml:212` runs `audit-gate.mjs --tree=server`, the `Server tests` job (`ci.yml:151`) runs
      the server suite, and the HIGH advisories below are closed (`ci.yml:205-207`, lockfile-only
      moves) with the gate now BLOCKING rather than reporting. **The historical text is kept
      unedited below** because it records what was true when it was written. ORIGINAL:
      **`server/` is audited by nothing.** `scripts/audit-gate.mjs` hard-codes `client/`, and no CI
      job covers the server at all — its own `vitest` suite runs nowhere either. It currently carries
      **2 highs**: `ip-address` (**runtime**, via `express-rate-limit`, SSRF / trust-boundary bypass
      in IP classification — and the production config enables trust-proxy, so the IP it classifies
      comes from a header) and `postcss` (dev-only, via `vite`). Both clear with a plain
      `npm audit fix` — no `--force`, no breaking change. Not urgent while nothing is reachable; a
      **blocker** before anything is.

- [x] ~~**The build cannot be read from OUTSIDE the browser.**~~ **CLOSED 2026-08-23
      (BUILD-FROM-OUTSIDE-1): `/api/health` now names the build.** `server/src/buildIdentity.js`
      reads `RA_BUILD_COMMIT` / `RA_BUILD_BRANCH` / `RA_BUILD_DIRTY` and the endpoint reports them.
      **IT NEVER GUESSES, and that rule is borrowed rather than invented** — with nothing supplied it
      answers `unknown` **and a reason naming the variable**, and `dirty` is OMITTED when it was not
      determined rather than defaulting to `false`. That is the correction
      `client/vite-plugin-ra-build.js` already paid for: its first version reported a clean tree it
      had not been able to look at. **Shelling out to `git` was deliberately NOT done** — it would
      work in development and quietly report the deploy host's checkout, or nothing, in production.
      **verify:** `curl -s localhost:4000/api/health` — **still closed while the payload carries a
      `build` object**; `grep -c "build: buildIdentity()" server/src/app.js` is the offline form.

      **THE ITEM WAS WRONG ABOUT ITS OWN OTHER HALF, and that is worth keeping.** As written it said
      the app ships no build identifier at all. **It does, and it always did on the client**: the
      build PILL is drawn into the shipped race picture — `renderRaceFrame.js:500` calls
      `formatBuildLabel(buildBadge)` from `modules/buildInfo.js`, fed by the `virtual:ra-build`
      module. **The real gap was never "no identifier", it was "no identifier reachable from
      outside the browser"**, which is the half now closed. `__APP_VERSION__` and `BUILD_ID` still
      do not exist and are not needed: the endpoint reports the identity directly.

      **The general rule this closes with:** an instrument that answers a question INSIDE the
      product does not answer it for anyone holding a URL, and the two are different requirements
      that read as one.

---

## Gap-reroll — SHIPPED DEFAULT ON (July 2026)

- ✅ **Gap-reroll is the shipped default: symmetric, G=0.5, strength=1.0** (`storage/defaults.js`
  `gapRerollEnabled: true`). Closes the "gap-reroll default ON" item.
  **FLIPPED 2026-07-26** to the confirmed candidate G=0.5/s=1.0 after the ten-track confirm gate (was
  0.75/0.5, retuned 2026-07-23 from the original ship values G=1.5/s=1.0). Confirm gate: pooled band-reach
  71.8%→72.7%, dead finales 14.1%→10.0%, runaway 10.1%→6.8%, every guardrail better, Holm unchanged 3/10 —
  see [reports/parity/GS-CONFIRM-GATE.md](../reports/parity/GS-CONFIRM-GATE.md).

- ✅ **Retune gate (2026-07-23): G 1.5→0.75, strength 1.0→0.5.** Cause: at s=1.0 the correction
  `frac = min(1, strength·(gap−G))` saturates above `G+1`, so **46% of leader corrections were full
  slams to the band floor** — the "escapes, then gets visibly braked" the owner reported. G alone
  cannot fix it (lowering G lowers the saturation point too; measured: corrections got _harder_).
  Gate: 400 races/arm, 4 tracks, paired seeds, 40 closed / 60 open fields —
  **pooled band-reach 71.6% vs 71.6% (fairness exactly neutral), Holm 2/4 in both arms**;
  **tiltSaturated 46.0%→18.7%**, tilt frac median 0.906→0.371, escapeDepth median 2.71→1.97 L and
  **worst case 12.07→7.29 L (−40%)**, front-group-at-line 3.86→4.05, runaway 9.5%→8.3%,
  parade 1.3%→0.8%, duo 6.3%→4.0%, dead finales 14.7%→14.5%.
  Duration sanity (30/120/300 s): candidate ≥ current on band-reach at every duration.
  _(At 30 s both arms sit at ~66% band-reach — a pre-existing short-race limitation, not caused by
  this change.)_ Evidence: `reports/greenfield/gate-retune/`, driver `scripts/exp-gate-retune.mjs`
  — both now on **master** (ported in the greenfield wrap, 2026-07-23). _(These retune-gate figures are
  PRE-UNIFICATION and retained only as the 2026-07-23 decision record; the current baseline is
  [reports/parity/REBASELINE.md](../reports/parity/REBASELINE.md) + GS-CONFIRM-GATE.md.)_

- ✅ **Owner browser eye-check PASSED**; shipped at `247b843`, tagged `backup/g-retune-shipped-247b843`.

## Measurement infrastructure — next up (from the independent reviews, 2026-07-23)

- ✅ **DONE (CAMERA-HYGIENE-1) — the engine-input module list, beside `WORLD_CONFIG_KEYS`.** Shipped as
  `ENGINE_INPUT_MODULES` in `raceConfigWorld.js` with `client/src/modules/engineInputs.test.js`, which
  reads `raceCore.js`'s own imports and fails when it names a module the list does not — so adding an
  engine input forces a decision instead of a silence. Original entry:

- ✅ **DONE — HUD config-fingerprint badge** (shipped `42500f4d`, "replay UX + rowCount unification",
  behaviour-neutral). `configFingerprintBadge()` in `client/src/modules/exportRaceConfig.js` is rendered in
  the race HUD (`client/src/screens/RaceScreen/index.jsx`, under the seed badge). It shows a short
  RACE-relevant world hash plus a SPLIT off-default count: `raceCount` — the number of off-default keys that
  actually break apples-to-apples with a default-config sim run, shown in the prominent **RED** state — and a
  never-red `cosmeticCount` for camera / frame-timing drift. This is exactly the "make config drift visible
  without anyone having to suspect it first" item: the owner-config parity audit
  (`reports/greenfield/owner-config/`) found a persisted setting silently cancelling a shipped benefit, caught
  only because someone diffed the world; the badge surfaces that class of drift live.

## Front Act / C1 — July 2026

- ✅ **Gap-reroll branch-priority fix** — when both `gapBehind > G` and `gapAhead > G` the LARGER
  imbalance now decides the tilt direction (ties keep the old gapBehind-first behaviour). The old
  unconditional `gapBehind` return braked racers that had broken from the pack while still behind the
  leader — the chase-suppression the small-G diagnostic measured at 6.6x. Regression tests pin both
  the fixed case and the unchanged ones. **Consequence:** the confirmed `G=1.5 s=1.0` gap-reroll
  numbers predate the fix and need re-measuring before they are quoted again.

- ✅ **`contestWindowStart`** — the front act's own config key, read by the front-battle observer.
  Initialised to the shipped `choreoResolveB2` so committed baselines stay comparable. **Kept**
  through the dead-mechanisms cleanup: the observer is live, so the key stays.

## Race-Action Arc (feat/race-action) — June 2026

- **Re-Gate on `9cfa953`** ✅ **CLOSED — SUPERSEDED (owner-approved 2026-07-31).** It would have re-run all four closed tracks under a `corridorEnd=1.0` / `bonusMult=2.0` browser-faithful config — but that configuration **predates the plan-grid unification AND the speed-150 re-baseline**, so the world it would have gated no longer exists. Four full gates have since run over the successor worlds: the speed-150 [REBASELINE](../reports/parity/REBASELINE.md), the gap-reroll ten-track confirm gate, the COMBO15 N=100 gate ([FAIR-ARRIVAL-GATE](../reports/evolution/FAIR-ARRIVAL-GATE.md)), and the definitive N=300 [HOLM-300-COMBINED](../reports/evolution/HOLM-300-COMBINED.md). **Superseded, not abandoned** — the fairness question it raised has been answered on the worlds that actually shipped, at higher power (N=300) than it asked for. (Historical: `9cfa953` is an ancestor of master; it discarded the provisional `8f57cba`-era sweeps.)

- **Master-merge** of `feat/race-action` → `master` — ✅ **DONE (confirmed 2026-07-14)** — merged to `master` by fast-forward at `e1d5a2b`, anchored by tags `race-action-complete` and `v1-race-action-merged`; `feat/race-action` deleted (local + remote); the repo is now master-only. Later cleanup (e2e retirement, doc refresh, planning-audit) continued on `master` past the merge point.

- **B4 — camera foresight (consume the authored cameraPlan)** ✅ **DONE (`b4-complete` = master `03e28cf`, 2026-07-15)** — the authored `cameraPlan` is now plumbed generator → `racePlanner` (`_cameraPlan` + `getCameraPlan`) → `RaceScreen` (`setCameraPlan`, delivered mid-race: heroes are cast mid-race, so the plan is null at init) → `CameraDirector` (`updateRacePlan(b1Indices, cameraPlan)` + storage). **First consumer:** in `_detectComebackRacer` the cast comebacker set (heroes with `role: 'comebacker'`) is the PRIMARY candidate; the `b1Indices` scan stays the FALLBACK when the plan names no comebacker (assigned winner already up front ⇒ cast `sovereign-lead`) or no plan exists. **Why:** the old scan searched ALL front-band finishers, which include the sovereign-leads — one that dips and recovers reads as a large gain and could win the scan, so the camera cut to a "comeback" that was noise. Only WHO is watched changed; the reality bar (window, min-gain, start-gap, current-rank, largest-real-gain tiebreak) is untouched. **Evidence:** comeback-reality sweep (200 races / 367 comebackers, seed=1) — the cast comebacker is the top climber in 94–100% of races and lands within ~0.45 ranks of its authored target. Tooling: `scripts/sim/observers/comeback-reality.mjs` + `--comeback-reality` (needs `--hero-map`), see docs/SIM.md; full numbers in `results/comeback-reality-sweep-2026-07-14/report.md` (gitignored). Owner eye-test PASS. **NOT shipped (tried, measured, removed):** a foresight PRE-ARM + `cameraForesight` flag + DevScreen toggle — the Owner eye-test (ON vs OFF, same seed) showed no visible difference, so it was trimmed out (branch history `7c50605`, `be71a26`, `bccc171`).

- **B2-attacker "Attack & Fall" heroes — front-action feature** ✅ **SHIPPED ON (`v-b2-heroes-complete` = master `8bf54ca`, 2026-07-20)** — extra choreographed heroes cast from FRONT-post-chaos B2-finishers (`heroCurveGenerator.js castHeroes` + `attackerTiming`, bypasses the 0.80 B2 resolve for role `attacker-b2`) that climb to ~rank 5 mid-race then fall back and free-reorder in B2 (**band-arrival** release: the servo frees them the moment they re-enter B2 on the way down — `racePlanner.js` `atkParams` branch). **Shipped ON: `b2AttackHeroes=3`, `b2AttackPeakRank=5`, `b2AttackFinalRank=7`, `b2AttackBandArrival=true`** — the sim-validated winner: **+21% top-5 OUTCOME action** vs the no-attacker floor, with **B1/B2 band-reach ≥70% on all four tracks** and **Holm at the pre-existing 2/4 baseline** (no regression). count=0 restores the pre-feature game byte-identical. **New shipped-default fingerprint `72c3360fb75225ef`** (count=3); count=0 is still `4ec8e64dd2641ad3`. **3-phase validation** (exploration N=50 → count-confirm N=100 → hybrid N=100): finalRank (release height) is the action knob, NOT peak depth; count scales super-additively (1→+7%, 2→+10%, 3→+21%); band-arrival ties fixed-final on fairness and is simpler (no finalRank pinning). Web: DevScreen B2-count slider (PULK card) + hero-highlight rings (Camera Advanced). Tooling: `scripts/exp-b2-attack.mjs` (`--phase 1a/1b/holm3/2/fr/ba/uba`); reports in `exp-b2-attack-results/PHASE{1A,1B,2}-REPORT.md`. Owner eye-test PASS. Tests 3203/3203. _(Cleanup 2026-07-20: the `exp-b2-attack.mjs` driver was removed from tracking — recoverable at commit `c441e7c~1` (git history) — and the result tables were archived to `reports/exp-archive/exp-b2-attack-results/`. Investigation CLOSED; findings preserved.)_

- **sim-fairness.mjs telemetry comment cleanup** — ✅ **DONE (2026-07-14 audit)** — the `passThroughCount` declaration comment now reads "sim-only telemetry" (scripts/sim-fairness.mjs:1395); the stale "NOT committed to the feature branch" clause is gone.

- **Dead scaffold + N-mismatch bundle** (sim-fairness.mjs) — ✅ **DONE (2026-07-14 audit)** — `trackClosedSsf` no longer exists in scripts/sim-fairness.mjs (removed); `trackNaturalBase` is now `isOpen ? … : undefined` (open-only, line ~2644); and the `expectedMinSF` derivation uses the per-combo `nRacers` (line ~566), not the global `N_RACERS`.

- **Browser `index.jsx` inert `??` fallback mismatches** — ✅ **DONE (2026-07-14 audit)** — the fallback now reads `bonusStrengthMultiplier: dynamicsConfig.racePlanBonusStrengthMultiplier ?? 2.0` (RaceScreen/index.jsx:697), matching the real shared default; an added comment mandates the fallbacks mirror `DEFAULT_RACE_DYNAMICS_CONFIG`. (Old line refs ~662-666 have drifted.)

- **Race-action direction decision** — ✅ **RESOLVED (SUPERSEDED twice)** — first resolved by the governor vision-pivot (race-action director, not Slipstream-vs-Hazard-Zones); that reactive director was then itself removed in THE GREAT PULK CLEANUP. The current shipped direction is choreo + PulkLeadRotation. Decision closed either way. See ROADMAP §R.7.

- **`results/` not gitignored** (hygiene, reported by Sim-1) — ✅ **DONE (2026-07-14 audit)** — `results/` IS gitignored (`.gitignore:37`).

- **Doc-sync (governor pivot)** ✅ — this task; core docs synced to HEAD `b930b1b` (ARCHITECTURE, FORCE-MAP — then named KRAEFTE-LANDKARTE, ROADMAP, BACKLOG, LESSONS, SIM, README).

---

## Hot — next PR

- ✅ **Bug A** (Garden Path P1): OVERVIEW pan is a no-op — **fixed** `overviewClosedTrackZoom=1.3` multiplier, schema v15, DevScreen slider. (2026-05-27, squash `749c2a4`)

- ✅ **Bug B** (River Run P2): zoom inversion on large open tracks — **fixed** action camera for open tracks with 1.5× base zoom. (2026-05-04, PR #73 `2d79678`)

- ✅ **Bug C** (River Run P3): `openTrackPanTarget` uses all racers instead of focus group — **fixed** top-3 focus group. (2026-05-04, PR #73 `80dcb8d`)

**Q-25 root cause identified and solution decided:**

- ✅ PR-A1: Q-25 fix (maxScale=10) + duration slider + finishT for open tracks (2026-05-03)

- ✅ PR-A2-Diagnose: read-only PR → `archive/SPEED_REFACTOR_ANALYSIS.md` (no code change) (2026-05-03)

- ✅ PR-A2: Speed pipeline architecture refactor — `computeRaceBaseSpeed`, speedScaleFactor removed, closed-track duration slider (Model D), SpeedScaleSection removed (2026-05-03). **Fix commit 2026-05-04:** speedMultiplier normalization + spreadMinFactor (E1+E2).

- ✅ PR-A2.5: Arc-length-uniform spline resampling + relative jitter (2026-05-04)

- ✅ PR-A2.6: Race dynamics — spreadFactor re-roll (±85%, 5s transition) + speedBonusMult separation (2026-05-04). draftingBoost unchanged 1.10.

- ✅ PR-A3: Dev panel reorganization (tier system, Race Tuning section, raceDynamicsConfig). (2026-05-04)

- ✅ **Phase 4 (Timing Tunables + Plan-B Pan):** 7 timing tunables, battleMaxDurationMs, OVERVIEW jitter, diagnosis HUD, `_computePanScale` removed, trivial pan formula. (2026-05-06) — Branch: `diagnosis/camera-tuning-effectiveness`

- ✅ PR-B: Camera bug fixes (Bug A+B+C) — PR #73 `feat/pr-b-camera-reform` + PR #74 `fix/pr-b-closed-track-regression` (2026-05-04)

- ✅ PR-C: RaceScreen split (Q-7 refactor, no behavior change) — `e180a6b` chore/hygiene (2026-05-25)

- ✅ PR-D: Camera state machine (OVERVIEW random jitter, tension-strength logic, findBattleCandidate) — OVERVIEW jitter `d6f4d20` Phase 4 (2026-05-06) + direction system/findBattleCandidate `07bea7b` Phase 3B (2026-05-22)

- ✅ PR-E: Sprite corridor [min+max] + tag visibility iter 1 (B-UX1) + dev panel sliders — `SpriteSizeRangeSection` + `NameTagVisibilitySection` in Phase 4 `d6f4d20` (2026-05-06). `tagVisibleMaxCount` tunable live.

- ✅ PR-F: Dev panel camera tunables + HUD overlay — Phase 4 `d6f4d20` (7 timing tunables + battleMaxDurationMs + OVERVIEW cooldown sliders) + 3 HUD components in Phase 3B `07bea7b`

- ✅ Server boot migration: 5 default tracks created as server records (idempotent via one-shot marker `.tlh1-defaults-migrated`)

- ✅ PUT `/api/tracks/:id`: `geometryId` taken from client if present in body; otherwise `existing.geometryId` kept

- ✅ DELETE + `removeCachedTrackData`: geometry is NEVER automatically deleted — only background cache

- ✅ Auto-backup: on every PUT/POST to `server/data/tracks-backups/YYYY-MM-DD/HH-MM-SS-mmm-<id>.json`

- ✅ atomicWriteJson OneDrive fallback: renameSync error → direct writeFileSync

- ✅ 10 new backend tests (geometryId ×3, backup ×3, default seed ×4), 1 new client unit test

**TLH-2 — UI Flow + Cleanup (Sub-PR 2) ✅**

- ✅ Edit modal: geometry dropdown replaced with status display ("Geometry: drawn (XX pts)" / "Geometry: not yet drawn" + "Draw/Edit Geometry" button)

- ✅ Track editor: two-mode — load mode (`?load=<id>`) shows "Editing: X" without name input, new mode shows "New Track" with name input

- ✅ Track editor load path: two-path load — (1) geometry cache, (2) direct server track state for `geometryId: null` tracks

- ✅ Track editor save path: load mode → PUT with geometryId generation on first draw; new mode → POST

- ✅ 17 new unit tests (12 TrackEditor.loadmode.test.jsx + 5 net TrackManager.test.jsx)

**TLH-2 Post-Merge Bug Fixes (branch extension after browser test)**

- ✅ F2: `hasGeo` read `innerPoints.length` (always 0 due to `toSummary` strip) → now `geometryId != null` + `pointCount` via extended `toSummary`

- ✅ F4: track editor opened scrolled to canvas (no scroll reset on navigation) → `window.scrollTo(0,0)` on mount + `scrollIntoView` on `serverError`

- ✅ F1-revised: save in load mode was blocked when no background → background only required in new mode; load mode always saveable

- ✅ Lesson 39 + 40 documented in LESSONS.md

- ✅ F2 follow-up: `autoMaxRacers` in `handleEdit` used `isServer ? track` as EditorShape input → crash (TypeError: `undefined.length`) because `toSummary` strips `innerPoints`. Fix: always use geometry cache instead of server summary. L39 extended with audit pattern.

**Track Delete Safeguards (PR #58) ✅**

- ✅ "Remove background" button in track editor (next to background upload, appears when image is loaded)

- ✅ `DELETE /api/tracks/:id/background` endpoint — removes only the image, leaves track record intact

- ✅ `DELETE /api/tracks/:id` returns 403 for default tracks (`isDefault: true`) — prevents accidental deletion

- ✅ `migrateDefaultTracks()` runs on every boot (idempotent) — restores missing default records

- ✅ React key=null fix in TrackManager geometry select

- ✅ Background image useEffect race condition fix (L43) — cancelled flag prevents stale onerror callbacks

**TLH-3 — Code Fallback + Status Banner + Export (Sub-PR 3) ⏳ deferred until after Camera Phase**

- ✅ Dirt Oval

- ✅ River Run

- ✅ Space Sprint

- ✅ Garden Path

- ✅ City Circuit

Additionally: Space (Custom Track) already present.

### 2 — Player Group Selection — ✅ SHIPPED 2026-09-03

**Moved here from PART ONE on 2026-09-04, verified at source.** The 2026-09-02 verdict below said
unbuilt and was true on the day it was written; the feature landed the next day and the verdict was
never revisited. What the tree holds today:

- **The picker exists and is mounted.** `client/src/screens/SetupScreen/PlayerGroupPicker.jsx`
  (198 lines, header dated 2026-09-03), rendered at `client/src/screens/SetupScreen/SetupScreen.jsx:803`.
- **Several groups, not one.** `addGroup` appends a group's players to the roster and `removeGroup`
  takes back exactly the ones it put there; which groups are on is DERIVED from the roster
  (`players.map(p => p.group)`), so any number can be in the field at once. The one-shot
  `KEYS.ACTIVE_GROUP` hand-off the verdict described is gone from `SetupScreen.jsx` — the key
  survives only on the Dev Screen's own Load-to-Setup path.
- **An oversized field is REFUSED, not truncated.** `addGroup` returns without adding when
  `players.length + incoming.length > maxPlayers`, and says how many over the cap it would be.
  That is REFUSE-OVERSIZED-1, the owner's decision of 2026-09-04.

Shipped by `aea89b22` *feat(PLAYER-GROUPS-1)* (2026-09-03), with `210697d1` (REFUSE-OVERSIZED-1),
`648fd223` (DROP-RACER-NUMBER-1) and `a4e38b54` (CHIP-CONTRAST-1) on the same day. All on master.

**One requirement of the original spec is NOT what shipped, and it is worth naming rather than
letting the tick mark cover it:** the entry asked for a filter — "*which* group races?" — and what
was built is ADDITIVE selection: picking a group fills the roster, it does not narrow a field. For
the use cases the entry lists (one group per tournament round; an ad-hoc mixed field) additive
selection does the same work and does more, which is presumably why it was built that way. If the
filter reading was the one you wanted, that is a fresh entry, not this one.

<details><summary>The original PART ONE entry, verbatim</summary>


The game master selects in setup which player group enters the race (e.g. "Group A", "All", "Selection").
Currently all configured players are always shown — there is no mechanism for subgroups.

**Use cases:**

- Tournament with multiple groups: only Group A races in round 1, Group B in round 2

- Ad-hoc race with participants from the full roster

- Quick selection without manually deselecting all inactive players

**Requirements (spec still pending):**

- Player groups definable in `PlayerGroupsManager` (group name + player assignment)

- Setup screen: selection filter "Which group races?" before race start

- No change to the race engine — only which players end up in `sessionStorage.activeRace`

- UI principle 1: everything configurable (group names, sizes, assignments) without code changes

**Priority:** First priority after the camera phase is complete. Before D8 (full racer editor) and Surface Zones.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — STILL TRUE:** unbuilt. `SetupScreen.jsx` consumes an ACTIVE_GROUP handed to it by the Dev Panel (`:139-146`) and has no "which group races?" filter. Waiting on the spec the entry says is still pending.
</details>

## Ready — spec exists, concept decided

- ✅ **Random-seed draw for Quick-Test** — done 2026-07-22. Empty field = random-but-replayable; the
  drawn seed is shown in the HUD and can be typed back to reproduce the race exactly.

## Planned — needs spec

- ✅ **D7a** — Proportional sprite scaling + min-size floor + zoom ratios + label scaling (PR #33, master `a49baa0`)

- ✅ **D7a-Plus** — Per-type minTargetScreenPx with live preview (PR #35, master `27cba65`)

- ✅ **D7b** — Lane-free: physicalY replaces lane system (PR #37)

- ✅ **D7c** — Row start + speed bonus + track capacity (PR #39)

- **B-UX1** — ~~Name tag readability (iteration 1, to be implemented in PR-E of the camera
  phase)~~ **SUPERSEDED by the LABEL arc** — `nameTagLayout.js` ships with an occlusion test, and
  `reports/evolution/INDEX.md` carries LABEL-OVERLAP-3, LABEL-NAMES-2 and LABEL-OVERLAP-FIX-1 among
  others. **The SUBJECT is live and its defects are real; this line's framing is not** — the PR-E of
  a camera phase it names has long since closed. Follow the arc, not this line.
  - Spec in `docs/CAMERA_DIRECTOR.md §6.3`
  - Top-N tags visible (N = `tagVisibleCount`, default = lead group = clamp(round(N×0.1), 3, 10))
  - `tagVisibleCount` as dev panel slider
  - No "own player" (project principle 3) — all racers treated equally
  - All other racers without tag

- **B-UX1-Iter2** — ~~Name tags state-dependent strategy (iteration 2, after iteration 1)~~
  **SUPERSEDED by the same arc.** `labelNamesWhenRoom` and the PHOTO_FINISH `exemptAll` path are
  exactly a state-dependent strategy, and both carry measured numbers in the CORRECTIONS block of
  `reports/evolution/INDEX.md`.
  - Spec in `docs/CAMERA_DIRECTOR.md §6.4`
  - OVERVIEW: top-3 only or no tags; LEADER_ZOOM: lead group prominent;
    BATTLE_ZOOM: involved racers prominent; zoom out: anti-overlap when space permits
  - User explicitly wants to implement this once iteration 1 is stable
  - Priority: after PR-E (camera phase)

- **B-4** ✅ ~~Apply branding profiles to race/result screen (UI exists, wiring missing)~~ —
  **DONE, confirmed at source 2026-08-23:** `RaceScreen/index.jsx` and `ResultScreen/index.jsx` both
  resolve the active brand via `resolveActiveBrandProfile`, and the race screen additionally draws
  `BrandLogoOverlay.jsx` and `CeremonyBrandCard.jsx`. **See V-4 below**, which recorded the opposite
  and was wrong.

- ✅ **RaceScreen/index.jsx split** (Q-7) — Done (chore/hygiene-i18n-audit → master squash `e180a6b`, 2026-05-25). Extracted `drawing/` modules: `overlayRendering.js`, `particleRendering.js`, `racerRendering.js`, `priorityModeOverlay.js`, `battleDiagRendering.js`. Camera modules: `CameraDirectorDiag.js`, `cameraTimingComputation.js`.

- ✅ **TrackEditor.jsx split** (Q-6) — Done (chore/hygiene-i18n-audit → master squash `e180a6b`, 2026-05-25). Extracted: `TrackEditorToolbar.jsx` (224 lines), `TrackEditorSaveBar.jsx` (116 lines), `useViewport.js` (138 lines), `useTrackIO.js` (206 lines).

- ✅ **Q-6** — TrackEditor.jsx split refactor. Done 2026-05-25 (chore/hygiene-i18n-audit, squash `e180a6b`).

- ✅ **Q-7** — RaceScreen/index.jsx split refactor. Done 2026-05-25 (chore/hygiene-i18n-audit, squash `e180a6b`).

- **Q-26** ✅ ~~Default tracks without backgrounds (fresh install)~~ — **DONE, confirmed at
  source 2026-08-23:** all ten seed geometries carry `backgroundImageFile` and all ten image files
  exist in `server/seeds/backgrounds/`.
  **verify:** compare `ls server/seeds/backgrounds/*.jpg | wc -l` against
  `ls server/seeds/tracks/*.json | wc -l` — **still closed while they are equal.**

  Code defaults in `defaults.js` have no `backgroundImage` field. With a running server they are
  automatically migrated to the backend (`migrateDefaultTracks()` runs idempotently on every boot) and
  user-edited server versions fully replace them (`getInitialTracks()` filters out code defaults
  when the server delivers the same ID).

  **Problem only occurs when:** fresh install or deleted server state. Then the user sees
  code defaults without backgrounds. In normal operation (server started at least once) the user
  sees exclusively server tracks with backgrounds. Verified in PR-A2.8 diagnosis.

  **Newly understood as a special case:** The more general problem is background caching for offline play
  (all tracks, not just defaults). Separate planning and solution alternatives there — see
  **"Background cache for offline play"** below.

- **Q-11** ✅ ~~`reader.onerror` missing in `handleBgUpload` (TrackEditor.jsx)~~ — **DONE
  2026-08-23, and this line was STRUCK WRONGLY EARLIER THE SAME NIGHT — the correction is kept
  because it is the more useful record.** BACKLOG-HONEST-1 struck it as already done on the evidence
  that `TrackEditor.jsx` held one `new FileReader` and **two** `onerror` handlers. **It did: both
  were on `img`, neither on the reader.** Counting `onerror` without checking WHOSE it was is the
  whole mistake, and a grep that answers the wrong question answers it confidently.
  **Actually closed by the same block's later piece**, which wired `reader.onerror` in all three
  sites — this one, `SystemSettings.jsx` and `BrandingProfiles.jsx` — each reporting through the
  error channel its own file already had, with `client/src/screens/DevScreen/sections/fileReadFailure.test.jsx`
  guarding them.
  **verify:** for each of those three files, `grep -c "new FileReader"` and `grep -c "reader\.onerror"`
  — **still closed while they are EQUAL.** Comparing against a bare `onerror` count is what went
  wrong the first time.
  FileReader errors are silently swallowed; only `img.onerror` catches load errors.
  Defensive hygiene, low priority.

- **Q-16** ✅ ~~CORS wildcard on all backend endpoints~~ — **NEVER TRUE as written today,
  established at source 2026-08-23.** `server/src/auth/csrf.js` builds `corsOptions` from an
  explicit allow-list and **denies** when the list is empty; `server/src/app.js` then stacks
  `csrfOriginGuard`, `requireAuth` and `requireAdmin` above every route. No `origin: '*'` and no
  bare `cors()` exist in the tree.
  **verify:** `git grep -n "origin: '\*'\|cors()" -- 'server/src/**'` — **still closed while it
  returns nothing**; the pattern can match, it is ordinary Express.
  `app.use(cors())` without origin restriction — any browser tab can access all API write endpoints
  (POST/PUT/DELETE tracks + surface classes). Deliberately accepted for local operation.
  Fix: `cors({ origin: 'http://localhost:5173' })` for dev, env var for VPS.
  **Priority: VPS phase / Phase 5.** Not an acute blocker for single-user local operation.
  _(Deep audit 2026-05-01, Severity: HIGH — accepted for local-only)_

- **Q-17** ✅ ~~Missing `reader.onerror` handlers in SystemSettings.jsx and TrackEditor.jsx~~ —
  **DONE 2026-08-23. It was worse than it said and is now closed in full.** Not two sites but
  **THREE**: `SystemSettings.jsx`, `TrackEditor.jsx`, and **`BrandingProfiles.jsx`, which this item
  never named**. All three created a `FileReader`, wired `onload`, and wired no `onerror` — so a
  failed read settled nothing at all: no message, no state change, indistinguishable from a broken
  button.
  **The general rule this closes with, and it is why the line is kept:** an upload has TWO failure
  modes, and they are not the same failure. A file that cannot be READ never reaches the decoder; a
  file that reads and cannot be DECODED is a different message. TrackEditor reported only the second
  for as long as this item was open. See **Q-11** above for the mis-strike that happened on the way.
  `FileReader.onload` handlers are without `onerror` counterpart. Errors when reading (corrupt file,
  permission problem) are silently ignored. Q-11 is specific to TrackEditor background images;
  Q-17 extends to SystemSettings JSON import. Low priority — no data loss, just poor
  UX (no error message on import error).
  _(Deep audit 2026-05-01, Severity: LOW)_

- ✅ **Q-19** — TrackEditor.effects.test.jsx flaky — **fixed PR #55 (2026-05-01)**
  Root cause: `fetch` stub from `trackLoader.test.js` leaked into TrackEditor worker via missing
  `vi.unstubAllGlobals()` in `beforeEach`. Fix: `vi.unstubAllGlobals()` added in `beforeEach`.
  _(Discovered PR #50, fixed PR #55)_

- ✅ **Q-25** — Open track too fast / race duration too short (PR-A1)
  Root cause (canvas hypothesis empirically disproved): `DEFAULT_SPEED_SCALE_CONFIG.maxScale=4.0` in
  `defaults.js` capped Space Sprint at 4.0 instead of the physically correct ssf=9.886. Space Sprint
  ran at 323 px/s instead of ~131 px/s and lasted ~58s instead of ~144s.
  Fix: `maxScale=10.0` + duration slider for open tracks + `openTrackFinishT` integration in RaceScreen.
  Canvas coordinate system hypothesis disproved — Space Sprint geometry uses world coordinates 256..5707,
  not canvas-bound. _(Fixed in PR-A1, 2026-05-03)_

- ✅ **Q-15** — Visual system architectural debt — structurally addressed by D7a (PR #33).
  4 multiplicative scaling factors reduced to one pipeline (computeRenderDisplayScale).
  cameraZoomFactor + REFERENCE_CAMERA_ZOOM eliminated. Closed/open track math pipelines unified
  through consistent effZoom-based calculation.

- **Q-28** ✅ ~~Shared HTTP helper for API services~~ — **DONE, established at source
  2026-08-23:** `client/src/services/apiClient.js` exports `apiCall` and **all seven** API services
  import it. **The general rule this closes with:** a negative from the wrong NAME is not a
  negative — the first search for this looked for `apiFetch`/`httpClient` and found nothing while
  the helper sat there under a third name.
  **verify:** `git grep -c "fetch(" -- 'client/src/services/*.js'` — **still closed while exactly
  one file answers** (`apiClient.js`); a second file means a service has gone around it. _(Post-Phase-4 audit 2026-05-06, Severity: MEDIUM)_
  `client/src/services/surfaceClassApi.js` and `client/src/services/trackApi.js` share 48 lines of
  identical `apiCall`/`withTimeout` infrastructure — both services copied the same HTTP wrapper.
  Fix: extract shared helper (e.g. `services/apiUtils.js`), update both callers.
  Estimated effort: ~1h.

- **Q-30** — ~~React 18 → 19 **+ react-router-dom 6 → 7**~~ **HALF DONE: the ROUTER migration
  shipped.** `client/package.json` already declares react-router-dom 7 (read the version there, not
  here). React and react-dom are still on 18, so **this item survives as the React half only**.
  **verify:** `grep -n '"react"' client/package.json` — **still open while it reads `^18`.** _(Post-Phase-4 audit 2026-05-06, Severity: MEDIUM)_
  Current: `react@18.3.1`, `react-dom@18.3.1`, `react-router-dom@6.30.3`. Latest: `react@19.2.6`,
  `react-router-dom@7.15.0`. Both have breaking API changes — no npm-audit vulnerability, but the
  version gap grows with each feature phase. Recommended: migrate before Phase 6 (Pan-Refactor) to
  avoid accumulating migration debt. Estimated effort: 1–2 days (route definitions + React API).

- **Q-31** — Long files — updated watch list after chore/hygiene-i18n-audit (2026-05-25, squash `e180a6b`). Q-6 and Q-7 resolved ✅.
  - ✅ `TrackEditor/TrackEditor.jsx`: split → `TrackEditorToolbar.jsx` (224), `TrackEditorSaveBar.jsx` (116), `useViewport.js` (138), `useTrackIO.js` (206) (Q-6 done)
  - ✅ `RaceScreen/index.jsx`: drawing modules extracted to `drawing/` (5 modules) + `camera/` (2 modules) (Q-7 done)
  - ✅ `DevScreen/sections/RaceTuningSection.jsx`: 1269 → **44 lines** (thin coordinator); logic split into `BehaviorTuningSection.jsx` (610), `DynamicsTuningSection.jsx` (607), `SubCard.jsx` (41)
  - `SetupScreen/SetupScreen.jsx`: **~809 lines** — watch list (no split yet)
  - `DevScreen/sections/TrackManager.jsx`: **~727 lines** — watch list, Q-8

### Phase V (Verification Sprint)

Systematic testing of still-unverified areas.

**FOUR OF THESE ARE NOT INDEPENDENT WORK** (marked below): V-1, V-2, V-4 and V-5 are the
VERIFICATION of B-1, B-2, B-4 and B-5, and listing both as open counts one task twice. V-3 was
answered by the config. **V-6 to V-9 are genuinely independent** — they verify areas no B- item
covers.

- **V-4** ✅ ~~Branding profiles B-4 (per old ROADMAP done, reality check says open)~~ —
  **CLOSED WITH B-4 above, and the parenthetical is the interesting part: the old ROADMAP was RIGHT
  and the reality check was WRONG.** Confirmed at source 2026-08-23 — both `RaceScreen/index.jsx`
  and `ResultScreen/index.jsx` resolve the active brand. **The general rule:** a "reality check" that
  contradicts a record is a claim like any other and needs its own evidence; this one was carried as
  fact for months.

## Phase history — moved whole from ROADMAP (2026-08-23)

**AND THE TABLE ITSELF, folded in 2026-08-27 by ROADMAP-FOLD-2.** ROADMAP-FOLD-1 moved every section
here and left the file as a 74-line phase-status table — 90% of the merge, and the last 10% is what
kept two documents alive. `docs/ROADMAP.md` is now a redirect and owns nothing; the table below is the
one it held, moved whole and unedited, same as everything else in this section.

### The phase-status table — the last thing ROADMAP held

| phase | status | where its detail lives now |
| --- | --- | --- |
| Phase 1 — Setup Screen  100% complete | **DONE** | BACKLOG PART TWO — *Phase history* |
| Phase 2 — Race Engine  Complete | **DONE** | BACKLOG PART TWO — *Phase history* |
| Phase 2.5 — Track Editor  Complete | **DONE** | BACKLOG PART TWO — *Phase history* |
| Phase L — Local Backend for Track Storage  Complete (PR #43, #44) | **DONE** | BACKLOG PART TWO — *Phase history* |
| Issue D — Racer Redesign  Parts 1–3 merged, Parts 4–5 pending | **DONE** | BACKLOG PART TWO — *Phase history* |
| Phase B — Bug Fixes & Wiring  B-Wave done (PR #25) | **DONE** | BACKLOG PART TWO — *Phase history* |
| D9 — Race Engine Speed Refactor  Done (PR #19, master `dad3300`) | **DONE** | BACKLOG PART TWO — *Phase history* |
| D3.5.5 — Per-Type-Tuning-UI  Done (PR #21, master `2d76bc3`) | **DONE** | BACKLOG PART TWO — *Phase history* |
| D10 — Track Size Variability + Auto-Sprite-Scaling  Done (PR #23, master `13a2dd2`) | **DONE** | BACKLOG PART TWO — *Phase history* |
| fix/camera-polish + Q-14  Done (PR #28, master `750d826`) | **DONE** | BACKLOG PART TWO — *Phase history* |
| D11 — Racer Behavior: Soft Avoidance + Drafting  Done (PR #30, master `d46cab2`) | **DONE** | BACKLOG PART TWO — *Phase history* |
| D7a — Proportional Sprite Scaling + Zoom-Ratios + Label-Scaling  Done (PR #33, master `a49baa0`) | **DONE** | BACKLOG PART TWO — *Phase history* |
| W3 — Race-Type Override  Done (PR #17) | **DONE** | BACKLOG PART TWO — *Phase history* |
| PR-A1 — Open-Track Duration UX + Q-25 Fix  Done (2026-05-03) | **DONE** | BACKLOG PART TWO — *Phase history* |
| PR-A2-Diagnose — Speed-Pipeline Scope Analysis  Done (2026-05-03) | **DONE** | BACKLOG PART TWO — *Phase history* |
| PR-A2.6 — Race Dynamics  Done (2026-05-04) | **DONE** | BACKLOG PART TWO — *Phase history* |
| PR-A2.5 — Visual Race Naturalness  Done (2026-05-04) | **DONE** | BACKLOG PART TWO — *Phase history* |
| PR-A2 — Duration-Driven Speed Architecture  Done (2026-05-03) + fix (2026-05-04) | **DONE** | BACKLOG PART TWO — *Phase history* |
| Racer Editor — Phase 1+2  Done (feature/racer-editor → master squash, 2026-05-28) | **DONE** | BACKLOG PART TWO — *Phase history* |
| QA Pipeline  Complete | **DONE** | BACKLOG PART TWO — *Phase history* |
| D7c — Row Start with Speed Bonus + Track Capacity  Done (PR #39) | **DONE** | BACKLOG PART TWO — *Phase history* |
| Phase D — Server-Side Storage Migration (groups / brands / racers)  Complete (2026-06-14/15) | **DONE** | BACKLOG PART TWO — *Phase history* |
| Phase R — Lateral Physics Redesign & Race-Action Controller  Complete — shipped to master (July 2026) | **DONE** | BACKLOG PART TWO — *Phase history* |
| Phase Q — Quality Hygiene | MIXED | BACKLOG PART TWO — *Phase history*; open `Q-` items are in PART ONE |
| Phase V — Verification Sprint (planned) | PLANNED | BACKLOG PART ONE — `V-1`–`V-9` / `T-1`–`T-4` |
| Phase T — Tooltip Retrofit (planned) | PLANNED | BACKLOG PART ONE — `V-1`–`V-9` / `T-1`–`T-4` |
| Phase 5 — Race-Integrity Server & Leaderboard (planned) | PLANNED | BACKLOG PART ONE — *Phases 5–7* |
| Phase 6 — Public Deployment (planned) | PLANNED | BACKLOG PART ONE — *Phases 5–7* |
| Phase 7 — Multi-Tenant | **NOT BUILT** — decision of 2026-10-01 | BACKLOG PART TWO — the *TENANCY* row |
| Session Log | HISTORY | BACKLOG PART TWO — *Phase history* |
| Planned Phase Order (as of 2026-05-06) | HISTORY | BACKLOG PART TWO — *Phase history* |
| 2026-07-10 — status update (INFRA: sim-trust) | HISTORY | BACKLOG PART TWO — *Phase history* |
| 2026-07-20 — status update (B2-Heroes shipped: OUTCOME front-action) | HISTORY | BACKLOG PART TWO — *Phase history* |
| 2026-07-26 — status update (Evolution Act 1: assignment-follows-field CLOSED — reverted after negative SCREEN) | HISTORY | BACKLOG PART TWO — *Phase history* |
| 2026-07-26 — status update (Evolution Act 2: finale front-compression CLOSED — all three builds reverted) | HISTORY | BACKLOG PART TWO — *Phase history* |

---


**MOVED WHOLE from `docs/ROADMAP.md` by ROADMAP-FOLD-1 (NIGHT-2026-08-23 piece 3), under his decision
D24: BACKLOG owns both, ROADMAP is reduced to a phase-status table.**

**This is a MOVE, not an audit.** Every section below is the roadmap's own text, unedited: no verdict
was re-checked, no `[x]` was re-tested, no completion claim was confirmed or withdrawn. **Where a
record here disagrees with PART ONE, PART ONE is the live one** — this is the phase narrative, kept
because it carries PR numbers and master hashes nothing else records.

**Two ROADMAP sections are NOT reproduced here because they were pure pointers into this file**
(*Phase V — Verification Sprint* said "see BACKLOG.md V-1 through V-9"; *Phase T — Tooltip Retrofit*
said "see BACKLOG.md T-1 through T-4"). **Reproducing them would have created the second home the
merge exists to remove.**

### Phase 1 — Setup Screen ✅ 100% complete


- [x] Vite + React project scaffold (migrated from CRA)
- [x] Global dark theme CSS variables
- [x] SetupScreen with Players / Track / Settings tabs
- [x] PlayerSetup — name entry, racer badge assignment, reshuffle
- [x] TrackSelector — card grid, color identities
- [x] RaceSettings — duration, winner count, optional event name
- [x] RandomHelper — Fisher-Yates shuffle, assignRacers, randomInt
- [x] App routing (React Router v6) — `/` → `/setup`
- [x] Start Race button guard (requires ≥1 player + track selected)

### Phase 2 — Race Engine ✅ Complete


- [x] Client-side physics tick (race-engine module)
- [x] Canvas track renderer
- [x] Live race screen with racer positions and collision avoidance
- [x] Countdown and finish detection
- [x] Multi-lap closed tracks (lapsFromDuration 1–4)
- [x] Scrolling camera for open tracks (2.5× virtual canvas)
- [x] TV camera director (OVERVIEW / LEADER_ZOOM / BATTLE_ZOOM / COMEBACK_ZOOM)
- [x] Fullscreen toggle (⛶)
- [x] Fade-to-black screen transitions (TransitionContext)
- [x] Result screen + race history

### Phase 2.5 — Track Editor ✅ Complete


- [x] Track data structure and localStorage CRUD (`trackStorage.js`)
- [x] Catmull-Rom spline math module
- [x] `EditorShape` adapter implementing the race-engine shape API
- [x] Editor canvas: background image + point clicks, drag, delete, segment insert
- [x] Center Mode and Boundary Mode with full edit operations
- [x] Closed/Open toggle, Reverse button, track naming, image dropdown
- [x] Undo / Redo (50-entry cap, Ctrl+Z / Ctrl+Shift+Z)
- [x] Integration: custom tracks appear in Setup Screen (geometry → preset link)
- [x] Environment → track-effects refactor (old environment module removed)
- [x] Six built-in effects: rain, stars, bubbles, fireflies, dust, mud, wave
- [x] Multi-effect array: up to 3 simultaneous effects per geometry
- [x] Live effect preview on editor canvas
- [x] EffectConfig UI component (add/remove/configure effects, duplicate prevention)
- [x] Picture-in-picture minimap with leader indicator
- [x] Preset thumbnail cards in SetupScreen
- [x] Audit fixes: auth scaffold disabled, CORS scoped, dead code removed, server scaffold deleted

See `docs/TRACK_EDITOR.md` for the full specification, architectural decisions, and future extensions.

### Phase L — Local Backend for Track Storage ✅ Complete (PR #43, #44)


A local Docker-based backend that persists custom tracks and background images server-side, allowing the Track Editor to save to a real server instead of only localStorage.

- [x] L.1 — Express + Docker skeleton with `/api/health` (PR #43)
- [x] L.2 — Track read API: `GET /api/tracks`, `/:id`, `/:id/background` with seed data
- [x] L.3 — Frontend loads server tracks; geometry cached so offline races work unchanged
- [x] L.4 — Background images cached as data-URLs (3 MB LRU); offline fallback
- [x] L.5 — Write-path: TrackEditor saves to server (POST/PUT + background upload); TrackManager Delete via API; one-time localStorage→server migration on first connect; stale-cache cleanup on fetch

⚠️ **Auth required before VPS deployment** — currently any browser visitor has full write access to all tracks. See Phase 5 / BACKLOG.md.

### Issue D — Racer Redesign ✅ Parts 1–3 merged, Parts 4–5 pending


Replaces emoji racers with sprite-based renderable types.

- [x] D1 — Extended racer manifest (render, animation, trail, style fields)
- [x] D2 — drawRacer wiring + trail integration for horse
- [x] D2.3 — Sprite-based horse render (4-frame trot animation, 128×128 tile sheet)
- [x] D2.4 — 11 horse coats with hash-based per-player assignment
- [x] D3.5.1 — SpriteRacerType config-driven base class; tintSpriteWithMask for mask-restricted tinting
- [x] D3.5.2 — Horse/Duck/Snail → SpriteRacerType; `_createTrail` system removed
- [x] D3.5.3 — 9 new racer types (Elephant, Dragon, Snake, Giraffe, Buggy, Motorbike, Plane, F1, Rocket)
- [x] **Visual Racer Effects** ✅ — Surface-Class-driven trail system. Static per-type trails replaced by a data-driven Racer + Track → Surface Class → Generator pipeline. Four Sub-PRs merged to master:
  - [x] VRE-1 — Foundation: generator modules (`particle`, `cloud`, `splash`, `line`), Surface-Class data model, `/api/surface-classes` backend API, storage. (PR #46)
  - [x] VRE-2 — Surface-Class Editor in Dev-Screen with animated live-preview modal. (PR #47)
  - [x] VRE-3 — Racer/Track class selectors + Setup-Screen compatibility filter (only racers with ≥1 matching class shown). (PR #48)
  - [x] VRE-4 — Race-Integration: `trailResolver.js`, per-racer emitter at race start, home-trail fallback, `trackSurfaceClasses` in raceData. Phase complete. (PR #49)
- [x] D3.5.5 — Per-Type-Tuning-UI in Dev-Screen: 6 fields live-tuneable via Edit-Modal, InfoTooltip component, CONFIG_SNAPSHOT, normalizeOverrideMap. 678 unit + 36 e2e tests. PR #21, master `2d76bc3`.
- [ ] D3.6 — File reorganization: `racer-types/` → `racer-configs/` (39 files)
- [ ] D4 — Performance pass for 100 racers @ 60 FPS
- [ ] **Surface Zones** (follow-on to Visual Racer Effects) — local surface-class overrides within a track (e.g. mud patch on an asphalt circuit, puddle on earth). Track-Editor zone-drawing tool, `EditorShape.getZonesAtPosition(t, offset) → Zone[]`. Planned after Visual Racer Effects is complete.
- [x] D7a — Proportional Sprite Scaling + Min-Size-Floor + relative Zoom-Ratios + Label-Scaling. computeRenderDisplayScale as single-source render pipeline. cameraZoomFactor removed. 808 unit + 183 e2e tests. PR #33, master `a49baa0`.
- [x] D7a-Plus — Per-Type minTargetScreenPx override with live preview (D3.5.5 pattern). Animated canvas preview, global-default hint, modified badge, reset. Scroll indicator in modal. PR #35, master `27cba65`.
- [x] D7b — Lane-free: physicalY system replaces currentLaneY/targetLaneY. Home force, anisotropic avoidance, cone drafting, soft repulsion, hard clamp. 13 tunable params in Dev Screen. PR #37.
- [x] D7c — Row Start: multi-row layout, speed-bonus for rear rows, track-capacity system. PR #39, master `ca2efcd`.
- [ ] D7d — 100-Racer-Performance: spatial grid O(N) avoidance, smart camera for packs
- [ ] D8 — Full Racer Config Editor in Dev-Screen (coats, all fields, sprite switching)

### Phase B — Bug Fixes & Wiring ✅ B-Wave done (PR #25)


- [x] B-6 — speedMultiplier-Bug — subsumed by D9
- [x] B-7 — Dev-Screen UI-Drift: Code-Registry as Single Source of Truth (PR #17)
- [x] B-8 — SetupScreen Footer/Pills Emoji-Mapping fixed (PR #17)
- [x] B-9 — Override Selector filters inactive types (PR #17 cleanup)
- [x] B-1 — PlayerSetup: loading saved groups — useEffect fix for React StrictMode (PR #25)
- [ ] B-2 — TrackSelector: custom-track behavior on missing geometry
- [x] B-3 — Winners max raised 5 → 20 in RaceDefaults + RaceSettings (PR #25)
- [ ] B-4 — Branding profile applied to race/result screens (UI exists, wiring missing)
- [ ] B-5 — System Backup/Restore/Reset end-to-end verified (UI-only so far)
- [x] B-10 — InfoTooltip auto-boundary detection (getBoundingClientRect flip) (PR #25)
- [x] B-11 — Display-size tooltip simplified in RacerEditModal (PR #25)
- [x] B-12 — maxPlayers configurable in RaceDefaults; wired to PlayerSetup + PlayerGroupsManager (PR #25)
- [x] B-13 — Language selector removed from RaceDefaults (PR #25)
- [x] **B-14** — TrackManager: hint text + link to Track Editor when no geometry selected (PR #25)
- [x] **B-15** — i18n leak fixed: all German strings in TrackEditor + TrackManager → English (PR #25)
- [x] **B-16** — Camera-Director adaptive zoom on large tracks (PR #28)
- [x] **B-17** — Race speed scaling for large tracks via pathLengthPx (PR #26)

### D9 — Race Engine Speed Refactor ✅ Done (PR #19, master `dad3300`)


Makes `speedMultiplier` effective on race speed. Replaces `lapsFromDuration` auto-calculation
with explicit operator choice (lap count for closed tracks, race duration for open tracks).
Adds dynamic finish-line positioning for open tracks, run-out behavior, 2-second result delay,
and estimated-duration display in SetupScreen. New Playwright e2e infrastructure with 22
smoke tests. 628 unit tests + 22 e2e tests.

### D3.5.5 — Per-Type-Tuning-UI ✅ Done (PR #21, master `2d76bc3`)


Edit-Modal in RacerManager for all 20 racer types. 6 live-tuneable fields: speedMultiplier,
displaySize, basePeriodMs, leaderRingColor, leaderEllipseRx, leaderEllipseRy. Live-apply on
each valid change, per-field reset, reset-all-defaults (preserves isActive). InfoTooltip as
reusable component. Override-API extended generically (setRacerTypeOverride 3-arg,
resetRacerTypeOverride with optional fieldName, CONFIG_SNAPSHOT, normalizeOverrideMap).
678 unit tests + 36 e2e + 21 UX-verification tests.

### D10 — Track Size Variability + Auto-Sprite-Scaling ✅ Done (PR #23, master `13a2dd2`)


worldWidth/worldHeight automatically derived from uploaded background image (naturalWidth/naturalHeight).
Hard limit 8000×4096 enforced at upload. Image required to save; save button disabled until image
uploaded. Dimension mismatch on swap: confirm dialog, path reset on accept; same-dimensions swap
silent. TrackEditor: zoom+pan (pinch/wheel zoom-to-cursor, fit-to-screen, pan via viewTransformRef
for stale-closure safety). trackWidth truly variable from track config. Auto-sprite-scaling:
factor = clamp(trackWidth / racerCount / referenceValue, minScale, maxScale). D3.5.5 operator
overrides win over auto-factor. AutoScaleSection in Dev-Screen. Image-First replaces all pre-set
buttons (WORLD_SIZES/WIDTHS/HEIGHTS removed). Backward-compat for path-based backgroundImage.
694 unit tests + 75 e2e tests. Hotfix `13a2dd2`: default icon 🏁 in TrackManager Add-Track form.

**Post-D10 User-Test:** B-16 (Camera still on large tracks) + B-17 (race speed perceived too fast)
uncovered — both HIGH-PRIORITY, addressed as priority fix before D11.

### fix/camera-polish + Q-14 ✅ Done (PR #28, master `750d826`)


CameraDirector adaptive zoom: `zoom = clamp(worldW² / (VIEW_W × worldW), MIN_ZOOM, MAX_ZOOM)`.
clampOffset 2-anchor formula handles zoom < 1 and zoom > 1 without -0 bug. Top-3 focus
(`_focusRacers` returns top-N by t descending). cameraZoomFactor invariant
(REFERENCE_CAMERA_ZOOM / cam.zoom, closed tracks only) keeps sprite scale constant relative
to camera movement. BaseSpeedSection in Dev-Screen: tunable min/max baseSpeed with spread
preview (±% from mean, 2-lap gap estimate) and live-apply pattern. Q-14 lapUtils
single-source-of-truth: DEFAULT_BASE_SPEED_CONFIG from defaults.js, private constants,
optional params on openTrackFinishT and estimatedSecondsPerLap. 759 unit + 157 e2e tests.
UX-verification spec (31 tests, V1-V12) permanent.

### D11 — Racer Behavior: Soft Avoidance + Drafting ✅ Done (PR #30, master `d46cab2`)


Asymmetric soft avoidance: trailer (lower t, tie-break by index) yields fully, leader holds
lane — prevents symmetric force cancellation in evenly-spaced packs. Proximity-scaled lateral
force, configurable avoidanceDistance/lateralForce/maxLateral/returnSpeed. Speed brake for
both racers in proximity. Drafting boost for close followers in same lane
(`draftingBoostFactor`). All params tunable in Dev-Screen RaceBehaviorSection (D3.5.5
live-apply pattern). Camera world-edge clamp fixes black-strip bug at high zoom. Open-track
camera-zoom-aware sprite scaling: `computeOpenTrackCameraZoomFactor()` produces identical
on-screen sprite size to closed-track reference at any zoom. Pixel-floor logic:
`minVisiblePixels` (default 32) ensures sprites never vanish on wide tracks.
809 unit tests + 183 e2e tests. 4 browser bugs found and fixed before merge.

### D7a — Proportional Sprite Scaling + Zoom-Ratios + Label-Scaling ✅ Done (PR #33, master `a49baa0`)


Visual-system architectural cleanup. Replaces 4 multiplicative scaling factors with a single
proportional pipeline plus floor. `cameraZoomFactor` and `REFERENCE_CAMERA_ZOOM` removed —
the constant-size mechanism is obsolete. `computeRenderDisplayScale` is the new single-source
sprite-sizing function: `screenPx = max(displaySize × displaySizeScale × effZoom, minTargetScreenPx)`.

CameraDirector relative zoom ratios: `overviewZoom × ratio` per state (LEADER:1.4, BATTLE:1.6,
COMEBACK:1.3). 1280-track behavior identical to previous. Large tracks (e.g. 6000px) now show
clearly distinct camera states.

Label scaling: hardcoded 11px font replaced with effZoom-based scaling for consistent ~11
screen-pixel labels regardless of track size. Trail-dot scaling consistent.

`minVisiblePixels` renamed to `minTargetScreenPx` (config key + UI label). Browser-test-driven
correction in same PR: initial constant-size implementation felt wrong → diagnosed as
sprite/track-background ratio perception → user decided proportional + floor → simpler architecture.
808 unit tests + 183 e2e tests. Q-15 structurally addressed.

### W3 — Race-Type Override ✅ Done (PR #17)


Session-only racer-type override selector in the Setup Track tab. Filters disabled types.
Resets on track change. Not persisted.

### PR-A1 — Open-Track Duration UX + Q-25 Fix ✅ Done (2026-05-03)


`DEFAULT_SPEED_SCALE_CONFIG.maxScale` raised 4.0 → 10.0, resolving Q-25: Space Sprint now runs
at ~131 px/s traversal rate (consistent with other tracks) and ~144s natural race duration.
Open-track Duration Slider in Setup Track tab: range derived from track physics
(`openTrackDurationRange`), default 65% of max, "Estimated duration: {X}s" display.
`openTrackFinishT` now wired into RaceScreen finishT calculation (was previously unused —
duration had no effect on open-track finish line). Closed-track label "Laps & Duration" +
"Estimated duration: {X}s" format (A2.5 audit). +3 new tests, +35 test cases (1299 total).

### PR-A2-Diagnose — Speed-Pipeline Scope Analysis ✅ Done (2026-05-03)


Read-only diagnosis sprint: identified Architectural Gap in `openTrackFinishT` (missing
`/ speedScaleFactor`), designed `computeRaceBaseSpeed` formula, categorized 9 test files,
assessed MEDIUM risk. Output: `archive/SPEED_REFACTOR_ANALYSIS.md` (499 lines, 8 sections).

### PR-A2.6 — Race Dynamics ✅ Done (2026-05-04)


Three combined changes addressing the Phase 1 diagnosis finding: racers maintained relative
positions almost 1:1 from race start to end (4.3 lead-changes per 30s race in baseline
diagnostic, 3% of races with zero changes).

1. **SpeedBonus refactor:** `spreadFactor` and `speedBonusMult` extracted as separate racer
   fields. Re-rolls only touch `spreadFactor`; `speedBonusMult` (back-row positional
   compensation) is constant over the whole race.

2. **Per-racer spreadFactor re-roll:** `rollCount = max(2, floor(duration/15))` rolls over 0–80%
   of the race, ~12s apart for all standard durations. Variant B: draw centered on current value,
   ±85% of SPREAD_RANGE, clamped to [SPREAD_MIN, SPREAD_MAX]. easeInOutCubic transition over
   5000ms keeps large speed swings visually smooth. ±20% jitter per racer prevents simultaneous rolls.
   `draftingBoost` unchanged at 1.10 (pre-PR-A2.6 value — empirical browser tests showed slipstream
   was not the peloton driver).

Race-Duration guarantee clarified in docs: median-racer calibrated to ±0% of target;
race-end (last finisher) is ±6–8% (1σ) — was implicit before, now explicit.
+33 tests (1326 → 1359 total). Cone-geometry limitation noted in raceBehavior.js comment.
**Next: PR-B** — Camera Bug Fixes (Bug A+B+C).

### PR-A2.5 — Visual Race Naturalness ✅ Done (2026-05-04)


Arc-length-uniform spline resampling: `catmullRomSpline` now defaults to `parameterization:'arclength'`.
T-uniform max/min pixel-distance ratios were 1.36–7.72× across representative tracks; after fix all tracks
≤1.01×. Jitter amplitude changed from hardcoded `0.00012` to `race_baseSpeed * 0.05` (±5% relative).
EditorShape.getBoundingBox extended to include raw control points. +28 tests (1326 total).

### PR-A2 — Duration-Driven Speed Architecture ✅ Done (2026-05-03) + fix (2026-05-04)


`computeRaceBaseSpeed(finishT, T)` = `finishT / (REFERENCE_FPS × T)` where
`T = targetDuration × spreadMinFactor × speedMultiplier`.
Race-end-time semantics: "Race Duration X" means the last finisher crosses at Xs; median ~87% earlier.
Closes Q-25 architecturally: open-track Duration Slider now has real effect on any track.
Removed: `speedScaleFactor`, `SpeedScaleSection`, `DEFAULT_SPEED_SCALE_CONFIG`, `openTrackFinishT`.
Added: Closed-Track Duration Slider (Model D sync — lap change resets duration to auto).
Fix (2026-05-04): speedMultiplier not normalized (rockets finished 20% early); spreadMinFactor
missing (last finisher was at targetDuration × spreadMinFactor, not targetDuration). 3 new
pipeline-contract tests added. Browser verification pending.
**Next: PR-B** — Camera Bug Fixes (Bug A+B+C).

### Racer Editor — Phase 1+2 ✅ Done (feature/racer-editor → master squash, 2026-05-28)


Full-screen UI for creating and managing custom racer types with user-supplied PNG sprite sheets.

### Phase 1 — Storage, Trail Styles, Registry Merging

- [x] `racerTypeStorage.js` — localStorage CRUD for user-created types (`racearena:racerTypes`)
- [x] `trailStyles.js` — 6 named trail-factory presets (dust, spark, bubble, leaf, snow, fire)
- [x] `standardCoats.js` — 20-color STANDARD_COAT_PALETTE shared across all user-created types
- [x] Registry merging: `loadStoredRacerTypes()` called at app init; user types registered alongside built-ins
- [x] RacerManager: edit link + delete button for user-created types; default dropdown includes user types
- [x] RacerEditModal: loads user-created type configs without crash

### Phase 2 — Sprite Generator + Full Editor Screen

- [x] `RacerEditor.jsx` — route `/racer-editor`; two-column layout; edit mode via `?id=`
- [x] `SpriteGeneratorPanel.jsx` — PNG upload, background removal, checkerboard preview, animation preview canvas, tint swatches
- [x] `backgroundRemoval.js` — flood-fill tolerance removal + `computeSpriteBoundingBox` with edge-strip filter (4 tests, commit `c9faaa4`)
- [x] `canvasUtils.js` — checkerboard pattern, image-to-canvas helpers
- [x] `spriteAnimations.js` — pure animation math: 7 primary types (wobble, bounce, breathing, spin, pulse, drift, rumble) + tail-wiggle/shadow-pulse add-ons; `computeFrameTransforms` (35 unit tests)
- [x] `spritesheetBuilder.js` — renders animation frames to offscreen canvas, exports data URL
- [x] `AnimationControls.jsx` — primary type pills + per-type amplitude sliders + add-on toggles
- [x] `RacerMetadataPanel.jsx` — name, emoji, speed multiplier, display size, trail style, surface classes, primary color
- [x] `spriteTinter.detectTintMode` — luminance-based auto mode selection (multiply vs screen); tintMode='auto' cache key fix; lazy-tint resolution fix in `_drawBody`
- [x] Auto-center sprite on bounding box; "Remove Background" button separate from centering
- [x] `registerRacerType` warm-up uses instance tintMode (not hardcoded); 5 new SpriteRacerType tests for detectTintMode caching
- [x] 2293 unit tests passing on merge

### Open Points (see BACKLOG.md)

- [ ] Extended coat palette: 20+ colors + pattern overlays
- [ ] Frame-sequence animation mode: import individual frames instead of a spritesheet
- [ ] Racer speed equalization option: normalize speedMultiplier across all custom types
- [ ] D3.6 migration refactor: all existing built-in types migrated from class files to SpriteRacerType configs

---

### QA Pipeline ✅ Complete


- [x] ESLint v9 flat config (React + hooks + Prettier compat)
- [x] Prettier (single quotes, 2-space, printWidth 100)
- [x] Vitest + React Testing Library (2134 unit tests as of 2026-05-25 hygiene sprint; 183 Playwright e2e tests: 22 D9 + 14 D3.5.5 + 21 UX-verification + 18 D10-smoke + 17 D10-UX-verification + 13 B-Wave-smoke + 12 B-16/17 + 3 fix-list-tracks + 8 camera-polish-smoke + 31 camera-polish-UX-verification + 14 D11-smoke + 12 D11-UX-verification)
- [x] GitHub Actions CI — push + PR to main: lint → format-check → test → audit
- [x] Tracked pre-commit hook (`.githooks/`) → lint-staged (ESLint fix + Prettier on staged files) plus the fast guards. One home: [VERIFY-RULES.md](VERIFY-RULES.md) R12. Was husky until HOOK-TRACKED-1, 2026-08-15.
- [x] docs/AUDIT.md with OWASP Top 10 checklist

### D7c — Row Start with Speed Bonus + Track Capacity ✅ Done (PR #39)


Multi-row start layout for races with more players than fit in one row across the track width.
`computeRowLayout` shuffles players and assigns them to rows; `computeRowPhysicalY` distributes
each row evenly across the full track width (including partial last rows). Rear rows start at
a negative t-position (physically behind the start line; closed-track `tPos` wraps correctly,
open-track EditorShape clamps to position 0). Speed bonus per row (`computeSpeedBonus`) compensates
the physical distance disadvantage — factor 1.0 = pole position neutral by default.

Track capacity (`maxRacers` on each track preset) auto-computed from `pathLengthPx × maxCapacityFactor
/ pixelsPerRacer × racersPerRow` when geometry is selected in TrackManager; user-overridable with
"modified" badge. SetupScreen shows a row-count hint (ℹ️) and a capacity warning (⚠️) inline
above the start bar.

Dev Screen Row Start section: 4 tunable parameters (`pixelsPerRacer`, `rowGapMultiplier`,
`speedBonusFactor`, `maxCapacityFactor`) with extended tooltips. All persisted via
`racearena:rowLayoutConfig`. 21 new unit tests, 6 new e2e tests (Playwright).

---

### Phase D — Server-Side Storage Migration (groups / brands / racers) ✅ Complete (2026-06-14/15)


Concept `b51c064` (2026-06-14). Moves player-groups, branding, and user racers from localStorage
to the server with one-time client migration. All hashes verified against git log.

- **D1** — Player-Groups server-side store + CRUD (operator+) + default seed + promote/export — `999f45e` (2026-06-14)
- **D2** — Player-Groups client reads/writes from server + one-time localStorage migration + reset-path fix — `c263106` (2026-06-14)
- **D3** — Brands server-side store + CRUD + logo-as-file + default seed + promote/export — `6f4deb3` (2026-06-15)
- **D4** — Brands client reads/writes from server + synced KEYS.BRANDING mirror — `ee3735d` (2026-06-15)
- **D5** — Racers server-side store + CRUD + sprite-as-file + built-in id collision guard — `6aa8bc1` (2026-06-15)
- **D6a** — Racers loaded from server (async) + ready loading-gate + unknown-id diagnostic — `5d75d12` (2026-06-15)
- **D6b** — Racers server-side create/update/delete via racerApi + sprite upload + registry-clear-on-reload — `d22ecee` (2026-06-15)

### Phase R — Lateral Physics Redesign & Race-Action Controller ✅ Complete — shipped to master (July 2026)


The `feat/race-action` arc. Stable anchor: `stable/pre-overlap-closed-20jun` (= `712f334`).
Every entry below verified against `git log` / `git tag` (hash + date + scope). HEAD at time of
writing: `9cfa953` (2026-06-30). **Update 2026-07-14: this arc has since shipped to master — see the Status note below.**

**R.0 — Sim/browser fairness parity + overlap-escape experiments (2026-06-19/20)**

- B0 — sim rename `bereichsBonusMult → areaBonusMult` for browser parity — `1683716` (2026-06-19)
- B0b — wire Priority System + `DT=16` for avoidance/timebase parity — `b7a0453` (2026-06-19)
- OVL-A — deterministic tie-break side for near-coincident same-lane pairs — `7e2c6b5` (2026-06-19)
- OVL-B — persistent-overlap clearance path (added `d118000`, reverted `1a08242`) (2026-06-20)
- OVL-C — symmetric sustained-overlap escape (`e1a745d`), activated at strength 0.25 (`ca578a2`) (2026-06-20) — later removed in Commit B
- B1 — band-steering blend with `bandStrictness` (default 1.0 = no-op) — `3202d92` (2026-06-20)
- B2 — single-source band edges (behaviour-identical) — `14f2840` (2026-06-20)
- BS-1 — fairness metrics (top-3, per-band ordinal, track-strat, Holm) + synthetic validation — `bfe5f08` (2026-06-20)

**R.1 — Controller on closed tracks (2026-06-21/22)**

- C0 — enable controller on closed tracks via **leader-progress phase clock** — `14f3c6f` (2026-06-21)
- C0-fix — anchor areaBonus fade at trigger moment + rename `progressClock → raceProgress` — `712f334` (2026-06-22)
- Overlap de-stacking on closed tracks + re-scoped isolation tests — `5451172` (2026-06-23)
- "Weg 1" controller over-drive cap (added `f7c295f` 2026-06-23, reverted `b59152b` 2026-06-24)

**R.2 — Lateral physics redesign: Layer 1 Soft Steering + Layer 2 Hard Separation (2026-06-25/28)**

- Layer 2 Hard Separation behind flag — `82c1806`; warmup ramp + tolerance + soft stop — `f535fc2`; pure backstop keeping L4/L5 — `0815aac` (all 2026-06-25)
- Enable hard separation + `corridorEnd=1.0` by default — `07bf2f1`; DevScreen corridorEnd fallback aligned to 1.0 — `ba70bb5`; merge (verified fair + effective) — `bf44a8b` (all 2026-06-26)
- Layer 1 Soft Steering force (flag-gated, no-op default) — `35b6b29` (2026-06-26); activated as default — `8ad6a62` (2026-06-27)
- **Cleanup Commit A** — remove legacy L1-L5 / L9 / sqrt(N) lateral forces — `bc68c37` (2026-06-27)
- **Cleanup Commit B** — remove L6 OVL-C + 4-mode priority system — `f311622` (2026-06-28)

**R.3 — Closed-track geometry expansion to 3072px world (2026-06-28/30)**

- garden-path (width 198) — `8f73dc7` (2026-06-28); dirt-oval (width 178) — `72da109` (2026-06-29); city-circuit (width 197) — `1b3260e` (2026-06-30); ice-track (width 211) — `b06d946` (2026-06-30)
- Cumulative-t shortest-arc gate fix (closed tracks) — `9a4148e` (2026-06-29)

**R.4 — §4a soft-steering asymmetric fix (2026-06-30)**

- §4a always asymmetric (trailer-only target, independent of `softSteeringSymmetric`) — `aef203a` (2026-06-30)
- Stale §4a comment cleanup + asymmetry regression test — `0b33f3c` (2026-06-30)

**R.5 — Sim browser-parity hardening (2026-06-30)**

- `passThroughCount` event detector telemetry — `f7b6100` (2026-06-30)
- Closed-track `finishT`/speed match browser (`lapsFromDuration` + `computeRaceBaseSpeed`) — `8f57cba` (2026-06-30)
- Read Race-Plan/rubber-band CLI defaults from shared DevScreen config (corridorEnd, bonusMult, race-plan default) — `9cfa953` (2026-06-30)

**R.6 — Reviewed, confirmed correct, no fix needed (2026-06-30)**

- Controller-on-closed phase timing — design-reviewed and confirmed correct: phases run on the leader-progress clock (`raceProgress = leaderT/finishT`), so they are independent of `targetDuration`/`closedSsf`. The mechanism dates to C0 (`14f3c6f`); no new fix required.
- Sim determinism — verified empirically (2026-06-30) as no longer an issue; likely a side-effect of Commit A (`bc68c37`) removing the legacy force layers. No specific fix commit to cite.

**Status (2026-07-14): race-action phase complete and shipped.** The `feat/race-action` arc merged to
`master` (fast-forward `e1d5a2b`, tag `v1-race-action-merged`); master is now at `361a8cd` (e2e
DEAD_IN_SPIRIT retirement + cohesion observer preserved). Choreography + PulkLeadRotation are live.
Stable anchors: `stable/pre-overlap-closed-20jun` (`712f334`, pre-race-action state),
`race-action-complete` (`e1d5a2b`, phase endpoint), `v1-race-action-merged` (`e1d5a2b`, master merge).

**Still open:** Re-Gate all four closed tracks on `9cfa953` (clean browser-faithful config).

**R.7 — Governor vision-pivot: the race-action director (July 2026)** — ⚠️ **SUPERSEDED / HISTORICAL.**
This "reactive governor/director" direction was replaced by the **choreo hero-choreography + PulkLeadRotation**
rebuild, and the classic reactive director (tail-lift + contest-injector, `governorDirectorEnabled`,
`DIRECTOR_SEED_XOR`, `applyGovernor`) was **removed entirely** in THE GREAT PULK CLEANUP (Stages 1–6).
The commits below are kept as history; none of the governor/director knobs, streams, or the
governor-value Action-sweep survive. For the current world see [RACE-ACTION.md](RACE-ACTION.md)
(conceptual reference), ARCHITECTURE.md, and PHASE-CONTRACT.md.

The pivot: the pre-OUTCOME governor is **no longer a field-order limiter**. It is a **RACE DIRECTOR** staging an exciting, _unpredictable-but-fair_ front — lead changes you cannot read the result from — while the true finishing order is still imposed **after** the fade by the OUTCOME controller. Core realisation: **a limiter can only bound a gap; it cannot create a contest** (see LESSONS 160). The eventual winner stays **decorrelated** from early front-running. Anchor: `d9c9cd3` = tag `stable/pre-governor-04jul` (surge + rubber-band intact, no governor). All default **OFF**.

_Done (with commits):_

- Governor core — `governorMult` (dead-zoned median cohesion + bounded shuffle), phase-gated + faded to 1.0 at OUTCOME, single "Action" knob, Governor Diag HUD — `307d6dc`; progressive barrier + racer-length bound + sim metrics — `294550a`; dead-zoned edge-limiter (middle runs free) — `0da9048`; dead-zone tightened — `24c99b6`; **bound in TRUE racer-lengths**, retire the `finishT` divisor — `9947892`.
- **Stage C — leader-brake RETIRED** (`a0105ed`): the ahead-median cohesion/brake is gone; the governor is now **pure tail-lift** (behind-median only, dead-zoned) and **never brakes the leader**. This is the pivot from "bound the field" to "stage a contest".
- **Stage A1 — contest-injector "director"** (`a7e4a64`): rank-blind seeded round-robin spotlight (own master `governorDirectorEnabled`, own `DIRECTOR_SEED_XOR` stream) pulls a rotating cast mean-reverting toward a front anchor = median + offset. Distinct from the CameraDirector. Default OFF.
- **Sim-1 — front-action metric + telemetry propagation fix** (`b930b1b`, read-only, no gameplay change): `--front-action` (leadChanges, distinctP1, leadChangeRate, podiumShuffleRate, front-reach gaps, targetRank-vs-front unpredictability correlation) + `results[].stats.governorShape` + rawData; makes the target experience **measurable** before any tuning.

_Pending (ABANDONED — the direction changed):_ the never-built governor/director follow-ups (front
spread-cap, anchor-to-front, the governor-value Action sweep, governor barrier-internal knob-reduction)
were dropped when the mechanism moved to choreo + PulkLeadRotation. The knob-reduction intent WAS
realised, but on the new world: the DevScreen collapsed to one **PULK Phase** card with 5 owner-facing
controls + pinned internals (Stage 5b), not on the removed governor knobs.

- **OUTCOME decompression**: after the front contest, ensure the OUTCOME controller can still resolve the assigned order cleanly (decompress the field the director clustered).

### Phase Q — Quality Hygiene


- [x] Q-1 through Q-5 — Dead exports, unused imports, TODO tags, JSON.parse hygiene, file
      headers (PR #17 cleanup commit)
- [x] Q-6 — TrackEditor.jsx split-refactor ✅ Done (chore/hygiene-i18n-audit → master squash `e180a6b`, 2026-05-25). Extracted: `TrackEditorToolbar.jsx` (224 lines), `TrackEditorSaveBar.jsx` (116 lines), `useViewport.js` (138 lines), `useTrackIO.js` (206 lines).
- [x] Q-7 — RaceScreen/index.jsx split-refactor ✅ Done (chore/hygiene-i18n-audit → master squash `e180a6b`, 2026-05-25). Extracted `drawing/` modules: `overlayRendering.js`, `particleRendering.js`, `racerRendering.js`, `priorityModeOverlay.js`, `battleDiagRendering.js`. Camera modules extracted: `CameraDirectorDiag.js`, `cameraTimingComputation.js` → `camera/`.
- [ ] Q-8 — Watch-list: TrackManager.jsx (727 LOC), BrandingProfiles.jsx (330 LOC)

### Session Log


| Date       | Entry                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-04-19 | Setup Screen built, Dev Screen with 7 sections built, full QA pipeline installed (ESLint, Prettier, Vitest 29 tests, GitHub Actions, Husky pre-commit hooks), AUDIT.md created.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2026-04-22 | Race Engine phase complete: SVG-path track system (5 shapes), 5 environments, racer types, race loop with collision avoidance, multi-lap closed tracks (lapsFromDuration 1–4), scrolling camera for open tracks (2.5× virtual canvas), TV camera director (OVERVIEW/LEADER_ZOOM/BATTLE_ZOOM/COMEBACK_ZOOM), fullscreen toggle (⛶), fade-to-black screen transitions (TransitionContext), result screen + race history. 228 Vitest tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 2026-04-23 | CI restored (vite 5→8 upgrade via PR #1), environments refactored to consume background image paths from track config via module-level image cache (PR #2), project hygiene pass for line endings, coverage ignore, and SETUP.md stack correction (PR #3). 232 Vitest tests still green.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 2026-04-24 | Phase 2.5 Track Editor complete on branch `feat/track-editor`. Track geometry CRUD, EditorShape, Center/Boundary mode, full edit ops, undo/redo, 6 track effects with multi-effect array (up to 3 per geometry), live editor preview, minimap, camera director, preset thumbnails. Pre-merge audit (AUDIT.md) identified critical auth issue in scaffolded server code. F15–F18 audit fixes applied including server scaffold deletion. PR #6 squash-merged. 307 Vitest tests across 25 files.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2026-04-25 | Pre-D cleanup: removed empty module dirs left behind by F10/F18, ARCHITECTURE.md folder structure aligned with reality, ROADMAP.md test count corrected (365→307 / 28→25), .gitignore tightened. CI workflow fixed (server job removed).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 2026-04-25 | Issue D horse track complete. Three procedural Canvas-primitives attempts failed — pivoted to sprite-based render with PNG trot sheet. Added spriteLoader, spriteTinter (offscreen canvas multiply), coatAssignment (djb2 hash). 11 horse coats. 350 tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2026-04-26 | D3.5.1 complete: SpriteRacerType config-driven base class (52 tests); tintSpriteWithMask two-canvas algorithm added to spriteTinter (5 new tests); SpriteRacerType re-exported from index.js. PR #13 squash-merged to master (cf256d8). 453 tests, 31 test files. DOC-SPRINT: PROJECT-PRINCIPLES.md, BACKLOG.md, HANDOFF.md created; ROADMAP.md, ARCHITECTURE.md, RACER_DATA_MODEL.md, AUDIT.md updated.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 2026-04-26 | D3.5.2 complete: Horse/Duck/Snail migrated to SpriteRacerType config objects; dead `_createTrail` system removed. 603 tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2026-04-26 | D3.5.3 complete: 9 new racer types (Elephant, Dragon, Snake, Giraffe, Buggy, Motorbike, Plane, F1, Rocket) using SpriteRacerType. Mask-tinting for Buggy/Motorbike/Plane. 603 tests, PR #16.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2026-04-26 | B-7+B-8+W3 complete (PR #17): code registry as Single Source of Truth for racer types; racerTypeOverrides override map; emoji from registry; session-only race-type override selector; filter for inactive types (Test-3.1 fix). Quality-gate cleanup: dead RACER_TYPE_EMOJIS export removed, 11 unused imports removed, JSON.parse defensive hygiene, 13 file headers added. 618 tests, 3 ESLint warnings (down from 13).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2026-04-26 | D9 Race-Engine-Speed-Refactor complete (PR #19, master `dad3300`): speedMultiplier wired to baseSpeed; explicit lap/time selection with live duration estimates; dynamic finish-line for open tracks; run-out behavior; 2s result delay; sessionStorage extended with raceMode/targetLaps/targetDuration. New Playwright e2e infrastructure (playwright.config.js + 22 smoke tests). Quality-gate cleanup: vitest excludes e2e/, BASE_SPEED constants imported in RaceScreen, getRacerType cached, file headers added. 628 unit tests + 22 e2e tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 2026-04-26 | D3.5.5 Per-Type-Tuning-UI complete (PR #21, master `2d76bc3`): Edit-Modal for all 12 racer types with 6 live-tuneable fields; InfoTooltip reusable component; CONFIG_SNAPSHOT + normalizeOverrideMap (legacy migration); override-API extended to 3-arg form. UX-verification spec (21 tests, permanent). Quality-gate: 0 show-stoppers, duplicate import fix before merge. 678 unit tests + 57 e2e tests. Doc sprint: BACKLOG (D10/D11 concepts), RACER_DATA_MODEL (single-type-per-race clarification, updated API), LESSONS 11+12, AUDIT, ROADMAP, PROJECT-PRINCIPLES (UX-verification convention).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2026-04-27 | D10 Track Size Variability + Auto-Sprite-Scaling + Image-First workflow complete (PR #23, squash `c700ef4`, hotfix `13a2dd2`): worldWidth/worldHeight from image naturalWidth/naturalHeight; hard limit 8000×4096; image required to save; mismatch dialog + path reset; zoom+pan (viewTransformRef); trackWidth variable; autoSpriteScale formula; AutoScaleSection; Image-First replaces WORLD_SIZES presets; backward-compat for path-based BG. Quality-gate: 0 show-stoppers, all warnings fixed before merge. 694 unit + 75 e2e tests. User browser-test exposed B-16 (camera still on large tracks) + B-17 (speed too fast on large tracks) as priority post-D10 bugs. Doc sprint: BACKLOG (D10 ✅, B-14..B-17, Q-11/Q-12, ordering), LESSONS 13+14, AUDIT, ROADMAP (D10 ✅, B-Wave 🔜), PROJECT-PRINCIPLES (English-only UI).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2026-04-27 | B-Wave UX-Polish sweep complete (PR #25, master `697e081`): B-1 player-group load fix (StrictMode useEffect), B-3 winners max 5→20, B-10 InfoTooltip auto-boundary detection, B-11 display-size tooltip simplified, B-12 maxPlayers configurable in Dev Panel, B-13 language selector removed, B-14 TrackManager hint to Track Editor, B-15 all German UI strings → English (TrackEditor + TrackManager) + d10-smoke/d10-ux-verification updated. 694 unit + 88 e2e tests (13 new b-wave-smoke).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 2026-04-27 | fix/camera-polish + Q-14 complete (PR #28, master `750d826`): CameraDirector adaptive zoom + clampOffset 2-anchor + top-3 focus; cameraZoomFactor invariant (closed tracks). BaseSpeedSection in Dev-Screen (tunable min/max, spread preview, 2-lap gap). Q-14 lapUtils SoT (DEFAULT_BASE_SPEED_CONFIG from defaults.js, private consts, optional params). camera-polish-ux-verification.spec.js (31 tests, V1-V12, permanent). d10-ux-verification V8 stale assertion fixed. 759 unit + 157 e2e tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 2026-04-27 | D11 Racer Behavior + Visual-Fixes complete (PR #30, master `d46cab2`): asymmetric avoidance (trailer yields/leader holds), proximity-scaled force, speed brake, drafting boost, RaceBehaviorSection in Dev-Screen. Camera world-edge clamp (Finding 2). Open-track camera-zoom-aware sprite scaling: `computeOpenTrackCameraZoomFactor()` + pixel-floor `minVisiblePixels`. 4 browser bugs found during review and fixed before merge. 809 unit + 183 e2e tests. Decision: accumulated complexity in 4-factor scaling pipeline → D7 (Visual Experience Architecture) as next phase with Vision Discussion first; Q-15 tracks the architectural debt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2026-04-28 | D7-Vision-Phase: 6 D11-Browser-Test findings → Vision Discussion with three sparring partners (User + strat. Claude + Claude Code). 5 architecture concepts decided: proportional+Floor-Sprites, relative Zoom-Ratios, Label-Scaling, Lane-free (D7b), Row-Start+Speed-Bonus (D7c), 100-Racer-Performance (D7d). D7a complete (PR #33, master `a49baa0`): computeRenderDisplayScale Single-Source, cameraZoomFactor removed, CameraDirector overviewZoom×ratio, Label-Scaling with effZoom. Browser-test-driven correction in same PR: constant sprites → proportional+Floor → cleaner architecture. Q-15 structurally addressed. 808 unit + 183 e2e tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2026-04-29 | D7a-Plus (PR #35), D7b (PR #37), D7c (PR #39): Per-type minTargetScreenPx override; lane-free physicalY + home force + anisotropic avoidance + cone drafting (13 tunable params); multi-row start + speed-bonus + track-capacity. Q-Cleanup PRs #40–#42: security (SEC-1..5), data hygiene, source & test hygiene.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 2026-04-29 | Phase L complete (PR #43 + #44): L.1 Docker/Express skeleton; L.2 track read API + seed data; L.3 frontend loads from backend with geometry caching; L.4 offline background cache (3 MB LRU); L.5 write-path — TrackEditor saves to server (POST/PUT + background upload), TrackManager Delete via API, one-time localStorage→server migration, stale-cache cleanup. 984 unit + 183 e2e tests. L.6: Track-Editor visibility improvements (60% overlay, magenta lines, white outlines), background upload no longer resets drawn track (BgBug fix). ⚠️ Auth required before VPS deployment.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2026-05-01 | Race Track Lights (feat/race-track-lights): Solid boundary lines + lane fill removed from Race Screen. Replaced by glowing track-light dots (~400 per frame, cached at init). `trackLights` field added to track data model (color, style, speed). Four animation styles: steady, sequence (wave), sync_pulse, random_flash. Track Editor gains Track Lights section (color picker, style dropdown, speed slider). Server startup migration sets themed defaults per track ID. `trackLights.js` module: `sampleBoundaryAtInterval`, `getLightAlpha`, `drawTrackLights`. Server-side validation in POST/PUT.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2026-05-01 | Error Boundary (PR #51): `ErrorBoundary.jsx` wraps entire app in `main.jsx` — catches all render-time throws, shows "Something went wrong" fallback, prevents blank-screen crashes. +8 unit tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 2026-05-01 | Race Track Lights + Cache-Bug-Fix (PR #52): Feature complete (see entry above). Post-PR browser test uncovered: (1) `trackLights` was not persisted across cache reload — Root Cause: `cacheTrackGeometry` had an explicit whitelist and `trackLights` was missing. Structural fix: Spread+Exclusion pattern (L37). +23 round-trip tests. (2) Track-Lights-Controls too wide — CSS fix (width:100% + flex:1 removed). PR #52 squash-merged to master (dc62557).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2026-05-01 | Doc-Sprint (docs/post-vre-sync): Phase status post-VRE + Track-Lights synchronized. Planned phase order updated (Camera Phase as next main priority).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 2026-05-01 | Concept-Doc-Sprint (docs/track-lifecycle-hybrid-concept): Track Lifecycle Hybrid phase documented before implementation. UI-Flow bug (Draw-Geometry opens blank editor without preset context), backend PUT ignores client geometryId, Track-Delete deletes geometry automatically, default tracks have no server records. Hybrid concept: Default-Tracks → server records on boot (idempotent), code bundle as fallback layer, server PUT respects client geometryId, Track-Delete NEVER automatically deletes geometry, auto-backup on every PUT/POST, status banner in fallback mode. Three sub-PRs: TLH-1 (backend fixes + migration), TLH-2 (UI flow + cleanup), TLH-3 (code fallback + banner + export).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2026-05-01 | TLH-1 — Backend-Fixes + Migration (PR #55, squash-merged): Default tracks seeded as server records, PUT geometryId client-authoritative, DELETE preserves geometry cache, auto-backup on every PUT/POST, atomicWriteJson OneDrive-fallback, vi.unstubAllGlobals() fix (Q-19). +11 tests (10 backend + 1 frontend). 1235 unit + 183 e2e + 107 backend tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2026-05-02 | TLH-2 — UI-Flow + Cleanup (PR #56 + Post-Merge Bug-Fixes PR #57): Edit-Modal Geometry-Status-Display (replaces dropdown), Track-Editor Two-Mode (Load/New), Two-Path-Load (geometry cache + direct server), geometryId-First-Draw. Bug fixes: hasGeo→geometryId+pointCount, scroll-reset on mount, Load-Mode background optional, autoMaxRacers crash fix (Lessons 39/40). +19 tests. 1256 unit + 183 e2e + 109 backend tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2026-05-02 | Track-Delete-Safeguards + Background-Race-Condition-Fix (PR #58, squash-merged `fc5690f`): "Remove background" button in Track-Editor, `DELETE /api/tracks/:id/background` endpoint, isDefault-403-guard for `DELETE /api/tracks/:id`, migrateDefaultTracks from one-shot→idempotent, React key=null fix, background-image useEffect cancelled-flag (Lessons 41/42/43). +9 tests. 1265 unit + 183 e2e + 114 backend tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2026-05-02 | Drawing default tracks: All 5 geometries drawn and saved in the Track Editor — Dirt Oval, River Run, Space Sprint, Garden Path, City Circuit. Weltall (custom track) also present. Phase TLH-1+2+Safeguards fully completed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2026-05-04 | PR-A3 Dev-Panel-Reorganization: Tier system ("All \| Operator" toggle) introduced. Race Defaults at position 1 (most frequent operation) with subtitle, 7 tooltips, reset button. New consolidated section "Race Tuning" with 9 blocks in storyline order (Speed Range → Start Layout → Row Start → Speed Re-Roll → Drafting → Comfort Zone → Soft Avoidance → Speed Brake → Home Force). Re-roll values from PR-A2.6 (±85%, 5s, divisor 15) extracted from RaceScreen hardcodes into tunable `raceDynamicsConfig`. BaseSpeedSection + RaceBehaviorSection deleted (merged into Race Tuning). SectionContainer wrapper component extracted. Tier separator "Advanced" in sidebar. Storage remains fragmented (racearena:baseSpeedConfig + raceBehaviorConfig + raceDynamicsConfig [NEW]), UI consolidated. +37 new unit tests (raceDynamicsConfig ×12, RaceTuningSection ×15, DevScreen-tier-toggle ×10). 79 test files, 1396 tests green.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2026-05-06 | **Phase 4 — Camera Timing Tunables + Plan-B Pan + Diagnosis-HUD** (branch `diagnosis/camera-tuning-effectiveness`): 7 timing tunables in CameraDirector constructor (battleGapThreshold, battleGapHysteresis, battleMaxDurationMs, overviewCooldownMin/Max, overviewDuration, lerpFactor). BATTLE_ZOOM hysteresis + max-duration cap. Periodic OVERVIEW jitter (random cooldown from [Min, Max]). Config schema v2→v3 (Ms suffix for battleMaxDurationMs). Diagnosis-HUD as Tier-2 toggle in Dev-Panel. **Plan-B Pan-Fix:** `_computePanScale` removed (was a double bsX factor); trivial pan formula `hw − r.x × zoom` in all 3 states. 4 pan-centering tests replaced (canvas-space coordinate proof). Diagnosis lessons L54–L69 in LESSONS.md. 1619 unit tests green (91 test files). Open issues: DIAG-OpenTrackPan, Pan-Target-Identification.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 2026-05-12 | **Phase 1 Foundation — Per-State Camera + EditorShape Interpolation** (branch `feat/per-state-camera-phase-1-foundation`): **EditorShape linear interpolation** — `Math.round()` replaced by `Math.floor()`+blend; eliminates ~20 px staircase jumps at zoom 4× (Stage 26). **Pack Battle Trigger** — `battlePulkThresholdPx` (200 px) + `battleMinDurationMs` (3000 ms) replace fraction-based `battleGapThreshold`; `_isPulk()` checks top-10 racers for clustering. **Schema v5** — `leadInDuration`/`leadOutDuration` (seconds) replace pixel-based `leadInDistance`/`followDuration`/`leadOutDistance`; v4→v5 migration in `cameraConfig.js`. **Observer-Phase** — lead-in → follow → lead-out phases per state entry. **HUD Tier-2 extension** — `transitionCount60f`, `entryElapsedMs`, `entryDeltaZoom/X/Y`, BATTLE-DIAG + LEADER-DIAG frozen-snapshot panels. **Cleanup** — `_display*` and `_drawX/_drawY` workaround fields removed; Stage-23-trace removed; dead modules deleted (utils/index.js, SectionContainer). 1717 unit tests green (93 test files, +98 new tests). Pre-merge audit: 0 CRITICAL.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 2026-05-17 | **Phase 2B.1 — avoidanceWarmupMs + Track-Type maxPlayers + ESLint Cluster B + Fairness Sim Fix** (feat/fairness-simulation → master): speedBrake ramp (easeInOutCubic 0→1 over `avoidanceWarmupMs=3000ms`), `computeSpeedBonus` finishT-calibrated + finite-checks; `maxPlayersOpen/Closed` split; ESLint 72→57 warnings. Closed tracks 71/72 fair, open tracks structurally unfair (avoidance problem, not a formula problem). 1932 unit tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 2026-05-19 | **Phase 3A — Race Plan + area bonus mechanic** (feat/phase-3a, 32 commits, 1987 tests): `racePlanner.js` — area assignment (B1–B5), P-controller (trajectoryMult ∈ [0.85, 1.10]), seeded PRNG. `areaBonusMult` in physics loop (fade after OUTCOME). Symmetric start rows (bottom-up, Row 0 centered). Natural speed + dynamic finish line open tracks (ssf-based). 5 HUD overlays (RP DIAG + B1 list + speed monitor + minimap badges + start rows). `racePlanBonusStrengthMultiplier` DevPanel slider + sim CLI arg. `computeAutoScaleFactor` sim-parity fix. Validated defaults: `avoidanceDistance=0.15`, `racePlanBonusStrengthMultiplier=2.0`. Sim-Smoke dragon×70×SpaceSprint×120s: Baseline χ²=10.5 (p<0.01 ❌) → Race Plan χ²=0.3–0.6 (p>0.75 ✅). User visual check confirmed: "3a done is good as-is".                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2026-05-23 | **Phase 3B — BATTLE_ZOOM + COMEBACK_ZOOM + LEAD_CHANGE + Director-Phase + Fixes** (feat/phase-3b-battle, squash `07bea7b`): BATTLE_ZOOM with isolation+greedy-expansion+centroid-pan; COMEBACK_ZOOM with green highlight ring (globalAlpha instead of ctx.filter); LEAD_CHANGE_ZOOM for lead-change moments. Director system: weighted candidate pool, OVERVIEW scheduler (configurable cooldown window). Fixes: OVERVIEW zoom fix (_overviewStateZoom=overviewZoom on open tracks, L83); OVERVIEW pan jump (entry phase uses shape.getPosition(_camT), L84); ctx.filter→globalAlpha GPU fix (L86); overlay-sets-clear on race reset. 3 new HUD components (BattleDiagHUD, ComebackDiagHUD, LeadChangeDiagHUD). +54 unit tests. 2041/2041 ✅.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 2026-05-24 | **Phase 3C — spriteScale migration** (chore/sprite-scale-relative → master, squash `6a9dcfc`): `spritePx` → `spriteScale` (relative zoom factor, schema v14). `spriteScale=1.0` = natural density-scaled size; racer-count-independent (L82). Defaults: OVERVIEW 1.00, LEADER 1.81, BATTLE 2.81, COMEBACK 1.39, LEAD_CHANGE 1.81. `FALLBACK_REFERENCE_SPRITE_SIZE = 36 px` as anchor point. Side fix: LEAD_CHANGE entry added to `CameraStateHUD.STATE_CONFIG` — missing entry caused fallback `?? OVERVIEW` to show the wrong badge (L87). CameraZoomTuningSection.test.jsx updated to v14 defaults. 2048/2048 tests ✅.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 2026-05-25 | **chore: full hygiene — i18n, refactor, dead code, RaceScreen/TrackEditor split** (chore/hygiene-i18n-audit → master squash `e180a6b`). Q-6 ✅ TrackEditor.jsx split: `TrackEditorToolbar.jsx` (224 lines), `TrackEditorSaveBar.jsx` (116 lines), `useViewport.js` (138 lines), `useTrackIO.js` (206 lines). Q-7 ✅ RaceScreen split: `drawing/overlayRendering.js` (150 lines), `drawing/particleRendering.js` (63 lines), `drawing/racerRendering.js` (143 lines), `drawing/priorityModeOverlay.js` (133 lines), `drawing/battleDiagRendering.js` (82 lines); `camera/CameraDirectorDiag.js`, `camera/cameraTimingComputation.js`. DevScreen: `RaceTuningSection.jsx` (1269→44 lines, thin coordinator), `BehaviorTuningSection.jsx` (610 lines), `DynamicsTuningSection.jsx` (607 lines), `SubCard.jsx` (41 lines), `CameraAdvancedSection.jsx`. i18n audit: 2 German InfoTooltip strings fixed. 2134/2134 ✅.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2026-05-25 | **Phase 3D — FINISH_OVERVIEW + BATTLE/COMEBACK fixes** (master, squash `bcdedb8`): FINISH_OVERVIEW: new finishMode on OVERVIEW state — smooth zoom-out + pan to lookback point in world pixels (`finishOverviewLookbackPx: 300`, L88); leader visible at screen edge; waits for last finisher. Smooth-Pan-Fix: `_camT` stays at winner.t, `_transitionTargetT = lookbackT`; own `else if` branch for T-lerp parallel to zoom-out (L89). BATTLE: P2-drift-exit, rank-span-limit (max 5), top-10 requirement, isolation default 0→300px. COMEBACK: `outcomePhaseThreshold` 0.75→0.65, `comebackMinStartGap` 0.40→0.25, `comebackMaxCurrentRankPct` 0.10→0.20; DIAG with gainOk/startGapOk/currentRankOk, phase gate + leaderProgress/isOutcomePhaseActive visible. Endgame threshold 85%→90%. Same-state-repeat immediately interruptible. LEAD_CHANGE: pan-snap fix on entry. DevScreen: CameraZoomTuningSection + CameraStateHudSection → CameraAdvancedSection (consolidated). OVERVIEW spriteScale effective on open tracks. 2091/2091 tests ✅.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 2026-05-28 | **StrictMode rAF guard + CAMERA_DIRECTOR.md rewrite** (`c0380a5`): React StrictMode double-mount can start two concurrent rAF loops — `cancelled` flag added to `useEffect` cleanup in `RaceScreen/index.jsx` prevents stale callbacks. `docs/CAMERA_DIRECTOR.md` fully rewritten to reflect the current Phase 3A–3D implementation (prior version described the obsolete pre-Phase-4 system). 2315/2315 tests unchanged.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 2026-05-28 | **Luger Hill open track added** (`5f4c37a`): 13-segment open luge track (pathLengthPx≈10347 px, world 4096×2728, defaultRacerTypeId=lugger) committed to `server/data/`. .gitignore extended with session screenshot patterns. Diagnoses 3+4: physicalY confirmed 0.000000 throughout (live HUD measurement); root cause of visual centerline wander identified as EditorShape double re-sampling arc-length mismatch — getPosition(T, 0) zigzags up to 73.7 px at U-turns because inner and outer are each parameterized by their own arc length (Lesson 97). Backup tag: `backup/pre-centerline-fix`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 2026-05-28 | **Luge racer type** (feature/luge-type → master, squash `151aea4`, 2315 tests): 13th built-in default racer type. PNG sprite exported 1536×1024; dead rows identified (content at y=369–601), cropped to 1536×232 via PIL flood-fill from all 4 corners (background → transparent). `frameHeight: 232`, `frameCount: 12`, `tintMode: 'multiply'` (hardcoded — dark outline sprite; `detectTintMode` incorrectly returns `'screen'`), `baseRotationOffset: 0`, `displaySize: 40`, `speedMultiplier: 1.1`, `surfaceClasses: ['ice', 'snow']`, blue-tinted ice trail. Lessons L95 (spritesheet dead space) + L96 (tintMode multiply for dark outline sprites).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2026-05-26 | **Camera centering architecture refactor** (master, 2134 tests): Root cause fix for COMEBACK_ZOOM / LEADER_ZOOM / BATTLE_ZOOM / LEAD_CHANGE camera centering off track centerline. `_setTargets` made sole owner of `targetOffsetX/Y`; during follow phase targets racer world position instead of `shape.getPosition(_camT, 0)`. `_computePhasedPanTarget` converted to state-controller only (44 lines removed). `_prevFocusT` split-ownership documented inline. New `archive/camera-target-architecture.md` architecture document. Full codebase shared-variable ownership audit: no High findings, one Medium (`_prevFocusT`) addressed. Lesson 37 added to LESSONS.md. Backup tag: `backup/camera-centering-architecture`. 2134/2134 tests ✅.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2026-05-29 | **Luge sprite fixes** (master, 5 commits, 2328 tests): Replaced `luge-slide.png` with a new user-authored 2000×238 spritesheet — 16 frames of 125×238, seamless sine-curve squash/stretch loop, RGBA background. Config updated: `frameCount: 16`, `frameWidth: 125`, `frameHeight: 238`, `baseRotationOffset: Math.PI/2` (kept from original fix), `tintMode: 'multiply'`. Intermediate fixes applied to the prior 12-frame sheet before replacement: (1) vertical flip (top↔bottom) to make sled lead at `Math.PI/2` rotation; (2) X-center correction for frames 0+11 (61 px seam jump, ~10.5 px screen oscillation); (3) X-center correction for frames 4+6 (6 px residual). Root causes documented: Vite HMR does not invalidate `_variantCache` / `_cache` for `public/` PNG changes (hard reload required — Lesson 101); sprite frame X-center variation maps to perpendicular oscillation via `displaySize/frameHeight` scale (Lesson 102); loop seam (frame N−1 → frame 0) discontinuity fires at animation frequency and is highly visible (Lesson 103). Tests updated: `luge.test.js` (frameCount/frameWidth/frameHeight), `racer-types.integration.test.js` (dragon + luge both frameCount=16). Backup tag: `backup/pre-luge-spritesheet-2026-05-29`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2026-05-29 | **fix/centerline-perpendicular — EditorShape center-path geometry** (squash → master, 2328 tests): Three layered fixes to `EditorShape`. **(1) `track.width` as `_centerWidth`** — center branch reads `track.width` from JSON for perpendicular displacement magnitude (not `getActualTrackWidth()`, which is correct for row-layout capacity but not for center-path offsetting — Lesson 98). **(2) Perpendicular sign** — `angle + π/2` was CCW (toward inner side in canvas y-down); corrected to `angle − π/2` (CW = toward outer side), matching the fallback inner/outer path convention — Lesson 99. **(3) `_precomputeAngles` from center curve** — when `_center` is available, angles are computed from `_center[i]` central differences instead of the inner+outer average; eliminates up to 25.6° tangent error at tight U-turn apexes caused by inner/outer arc-length phase misalignment (Luger Hill: inner ≈ 600 px vs outer ≈ 1400 px through the tightest bend — at the same arc-length fraction index, inner has already rounded the apex while outer has not) — Lesson 100. `sim-fairness.mjs`: Luger Hill (`90d3020197da`) added to tracked track set. Backup tag: `backup/pre-centerline-fix2`. Lessons 98–100. +3 new tests (43 total in `EditorShape.test.js`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 2026-05-31 | **feat/lateral-velocity — physicalYVelocity system + 8-param sim sweep** (squash → master, 2352 tests): `physicalYVelocity` state in `applyRacerBehavior` — lateral inertia via `lateralDamping=0.25`; `lateralForce=0.012`; `yFreeLaneDeltas` normalized by `sqrt(overlapNeighborCount)`. 8-parameter LHS sweep (1000 Phase 1 combos + Phase 2 × 100 races): −37% lateralSpeedScore, −44% zigzagScore vs. baseline. New `computeZoneSuccessRate` sim export. DevScreen amber warning extended to all 8 interdependent params. Zone comparison: +0.3pp overall (motion quality win). +3 tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2026-05-31 | **feat/adaptive-zoom-rubberband** (squash → master `b5947b2`, 2382 tests): **(1) Adaptive zoom floor** — `CameraDirector` per-frame visibility ratchet: counts racers visible in the current viewport each frame; zooms out by a slow step when visible count < `minRacersVisible=8`; `leaderMinZoom=0.4` clamp; phase-locked (active only during LEADER_ZOOM / COMEBACK_ZOOM). Fixes phase-locked floor computed from frontrunner bounding box (tight box = floor never fires — Lesson L109). **(2) Rubber-band catch-up** — flat boost `flatBoost=0.10` applied to all non-leaders when gap to leader > `gapThreshold=0.003`; deactivates at OUTCOME phase (not Race Plan active). Replaces gap-proportional formula normalized over full track length, which was invisible against natural speed variance (Lesson L110). DevScreen: CameraZoomTuningSection, RubberBandSection. Backup tag: `backup/pre-adaptive-zoom-rubberband`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 2026-06-01 | **Race Plan timing sweep** (squash → master `9f6c0d9`, 2399 tests): Two-phase sim sweep (Phase 1: 41 combos step 0.10 grid, 10 races/track; Phase 2: top 3 × 100 races/track; seed=42; tracks: Dirt Oval 40r / Luger Hill 60r / Space Sprint 90r; all 60s). Winner: BTE=0.75, CS=0.55, CE=0.95 (corridorEnd unchanged). Zone success 52.4% → 64.5% (+12pp across all B1–B5 zones), stableOvt 9.95 → 13.20 (+33%). Key: decoupling `corridorStart` (0.55) from `bonusTransitionEnd` (0.75) activates the P-controller 12s earlier, creating a simultaneous bonus+correction window. 4 timing sliders exposed in Dev Screen (bonusTransitionEnd, bonusFadeDuration, corridorStart, corridorEnd) with amber warning banner and live timeline hint. `scripts/sim-sweep.mjs` added as reusable sweep tool. Lesson L111. Backup: `backup/pre-race-plan-timing` at `fad8bfa`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2026-05-31 | **STUCK mode suppression** (master `50c9740`, 2352 tests): when bilateral avoidance forces cancel (`totalPressure > 0.008`, `imbalance < 25%`, `                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | physicalYVelocity | < 0.0015`), `delta`is set to 0 — racer holds position and waits for pack geometry to resolve instead of jittering.`stuckModeSuppress: true`default. Diagnostic infrastructure:`diagOut`param +`frameHook`in sim. DevScreen: Stuck Mode Suppression SubCard (checkbox). Sim: −18% zigzag / −10% overlap / −25% lateralSpeedScore (Space Sprint); ±0% / ±0% / −29% (Dirt Oval). Lesson L108. Backup tag:`backup/pre-stuck-mode-fix`. |
| 2026-06-03 | **feat/server-robustness** (squash → master `d615ab7`, 115 server tests): **Server crash fix:** `createReadStream(bgPath).pipe(res)` now has `.on('error', ...)` before `.pipe()` with `!res.headersSent` guard. Prevents unhandled stream errors (ENOENT, EISDIR, Windows/Docker bind-mount races) from becoming uncaught exceptions that kill the Node.js process. EISDIR test added (`tracks.test.js`): create a directory at the expected file path — `existsSync` passes, `createReadStream` fails with EISDIR, error handler sends 500, server stays alive. Lesson L119.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2026-06-03 | **feat/sprite-crop** (squash → master `11093ff`, 2559 client + 115 server = 2674 tests): **Sprite tight-crop audit:** All 20 racer types measured for bounding-box fill ratio. 12 types flagged (fill < 50%). Union bounding box computed across all frames; +15 px padding; squared; centered; Lanczos3 resize to target size (128–256 px). Mask files cropped with identical parameters (motorbike ×1, koi ×4, turtle ×2, dolphin ×1). Frame dimension changes: horse 128→150, giraffe 128→129, snake 128→155, rocket 128→151, motorbike 128→150, luge 64→128, koi 565→256, snowmobile 192→148 (beetle/boarder/turtle/dolphin unchanged, body upscaled in-place). 5 types had bodies already filling the frame vertically — crop pushed `cropSize > frameHeight`, shrinking the rendered body; fixed by increasing `displaySize` proportionally (horse 40→47, snake 36→44, rocket 40→47, motorbike 36→42, luge 40→80) plus proportional `leaderEllipseRx/Ry`. Scripts: `audit-sprite-crops.mjs`, `crop-sprite-sheets.mjs`. Lessons L119–L120.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2026-06-03 | **feat/closed-track-speed** (squash → master `066a0ed`, 2559 tests): **Closed track speed normalization:** `closedSsf = pathLengthPx / REFERENCE_CLOSED_PATH_PX (3200)` applied to `race_baseSpeed` denominator, mirroring open-track ssf. Searound (5147 px, closedSsf=1.61) now races at comparable visual speed to standard closed tracks; race duration scales proportionally (~97s actual for 60s target, 2 laps). **New default tracks (8th + 9th):** Seatrack (open, dolphin, worldW=6144) and Searound (closed, manta, worldW=3072) promoted; v5 localStorage migration removes stale user-created duplicates. Old hash-ID source files deleted to prevent duplicate Setup Screen entries. **Sim updated:** 7 new racer types (beetle, boarder, koi, turtle, manta, dolphin, snowmobile) + 4 new tracks (ice-track, mountainstreet, seatrack, searound) added to `RACER_CONFIGS` and `trackFiles`; retired mogcvuipw2y5. **UI fix:** `MinSpriteSizePreview` falls back to `getCachedSprite` for mask-mode types (buggy, motorbike, plane, koi, turtle, manta, dolphin) — animated sprite now shown instead of solid circle. **Cleanup:** `black-sea.json` custom surface class deleted. Lesson L118.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2026-06-03 | **feat/luge-new-sprite** (squash → master `d33c28d`, 2543 tests): **New racer types (7):** Beetle (steering-wobble animation, multiply tint, 17 coats), Boarder (push+carve 12-frame cycle, 17 coats), Koi (organic spot masks per coat variant — Kohaku/Ogon/Sanke/Showa — 16 coats), Turtle (dual-mask shell: plate centers + seams, 18 coats), Manta (body+shoulder-patch mask, 9 coats), Dolphin (tight-cropped 4096×256 spritesheet, belly mask, 18 coats), Snowmobile (multiply tint, 16-coat palette). Registry: 13 → 20 built-in types. **Default tracks:** Mountainstreet (6th, steep alpine descent), Ice Track (7th, open frozen lake), River Run geometry replaced from Track Editor. Retired mogcvuipw2y5. Track ID cleanup: raw ID strings replaced with derived references (Lesson L113). localStorage migrations v2 (stale promoted-default removal) and v3 (case-insensitive name match, Lessons L113–L114). **Camera fixes:** OVERVIEW sprite-size normalization via `referenceSpriteSize` — consistent ~18 px sprite screen size across all racer counts (Lesson L116). Adaptive ratchet stops at `min(minRacersVisible, activeCount)` — no longer zooms to hard floor with small fields (Lesson L117). Missing Dev Screen camera sliders added to `CameraAdvancedSection`. **Sprite fixes:** Motorbike stray pixel clusters removed from frame 7 spritesheet (Lesson L115). Luge: new 16-frame 125×238 breathing/wobble spritesheet. Snowboarder (side-view) reverted — rotates with track direction and appears upside down on curves (Lesson L112). Lessons L112–L117.                                                                                                                                                                                                                                                                                                                                                                               |
| 2026-05-30 | **feat/coat-patterns — Extended Coat Palette + Pattern Infrastructure** (squash → master, 2349 tests): **(1) Extended palette** — `STANDARD_COAT_PALETTE` expanded from 11 to 20 colors for all vehicle types (Buggy/F1/Luge/Motorbike/Plane/Rocket); animal types keep own 11-color palettes. `racer-types.integration.test.js` updated. `standardCoats.test.js` (6 tests). **(2) Luge tintMode fix** — `tintMode: 'multiply' → 'screen'`; red base suit caused red cast with multiply (Lesson 104). **(3) Pattern infrastructure** — `spriteTinter.js`: PATTERN_IDS, tile builders, `_patternedVariantCache`, `getPatternedVariant` (lazy-baked), `tintSprite` extended with patternId. `coatAssignment.js`: `assignPattern` (Fibonacci-salt XOR for decorrelation from color). `SpriteRacerType._drawBody` reads `racer.patternId`. `RaceScreen` wires `assignPattern`. **(4) Patterns disabled** — `assignPattern` always returns `'solid'`; stripes/dots too visually dominant at 40 px display size (Lesson 105). Infrastructure preserved. **(5) Luge spritesheet darkened** — helmet (top ~58 px) near-black; runners darkened to max brightness 130, so screen blending does not color them. Backup tags: `backup/pre-extended-palette`, `backup/pre-coat-patterns`. Lessons 104–105. +21 new tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 2026-06-03 | **fix/camera: MAX_INVERSE_ZOOM raised from 5.0 to 10.0** (squash → master `ee9b664`, 2560 tests): `MAX_INVERSE_ZOOM` in `CameraDirector.js` raised from 5.0 to 10.0. The old cap would clip `cam.zoom` on any future closed track with `worldW > ~3500 px` — at `worldW = 6144` the required zoom is 8.70, capped to 5.0 would produce sprites at 57.5% of correct size. New cap provides headroom to `worldW ≈ 12800`. Diagnosis also clarified that Mountainstreet (`"closed": false`) is an open track and is unaffected by this constant; the fix protects future large closed tracks. Test added: `_computeZoomForSpriteScale(1.81)` on closed `worldW=6144` returns ~8.69 unclamped. Lesson L121.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 2026-06-04 | **feat/body-dimensions** (squash → master `7ea8048`, 2564 tests): **bodyFillX/bodyFillY for all 20 racer types** — adds body fill fraction fields to every built-in `*RacerType.js` (measured from spritesheet pixel content). Used by `sim-fairness.mjs` for accurate overlap-threshold computation (`overlapThreshold_t = bodyDiameterY / pathLengthPx * 0.10`, `overlapThreshold_y = bodyDiameterX / trackWidth * 0.10`). Tests: `racer-types.integration.test.js` (bodyFillX/bodyFillY coverage), `sim-fairness.test.js` (sim parity check).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 2026-06-04 | **feat/dynamic-speed-brake** (squash → master, 2559 tests): **(1) Dynamic speedBrakeTMultiplier:** Replaced fixed absolute `speedBrakeTThreshold` with dimensionless `speedBrakeTMultiplier` (default 1.5). Dynamic threshold computed per pair as `(spriteWorldSizePx / pathLengthPx) × multiplier`, firing at a consistent 1.5 sprite-widths before contact on every track and racer type. Fixes Ice Track (luge, large sprite: brake fired 13.1 px after overlap) and Space Sprint (long path: brake fired 231 px too early). DevScreen slider updated to range 0.5–3.0. Migration drops stale stored absolute values. localStorage migration: stored `speedBrakeTThreshold` dropped and replaced with `speedBrakeTMultiplier` default. Sim validation: 700 races (5 multipliers × 7 tracks × 20 races) — all 5 multipliers passed all cutoffs with p=1.000 everywhere; multiplier 1.5 produced lowest mean zigzag (0.000080) and lateral scores across all tracks. **(2) Phase 5 physics values applied as permanent defaults:** `lateralForce: 0.011400`, `lateralDamping: 0.160000`, `homeForceStrength: 0.030000`, `homeForceReductionOnOverlap: 0.300000`, `avoidanceDistance: 0.180000`, `speedBrakeFactor: 0.945000`, `speedBrakeTMultiplier: 1.500000`, `speedBrakeYThreshold: 0.180000`. **(3) 8 physics sliders removed from Dev Screen:** `lateralForce`, `lateralDamping`, `homeForceStrength`, `homeForceReductionOnOverlap`, `avoidanceDistance`, `speedBrakeFactor`, `speedBrakeTMultiplier`, `speedBrakeYThreshold` removed from `BehaviorTuningSection`. Home Force SubCard removed entirely. Parameters remain in defaults.js, config schema, serialization, and sim tooling. **(4) Physics parameters documented in defaults.js and ARCHITECTURE.md:** Full block comment in `DEFAULT_RACE_BEHAVIOR_CONFIG` with sweep methodology, current values, and re-run instructions. New "Physics Parameters" section in ARCHITECTURE.md. Lessons L122–L123. |

| 2026-06-05 | **feat/closed-track-overview-normalization** (squash → master, 2592 tests): **(1) Body-sizing rebuild:** `SpriteRacerType._drawBody` normalizes on `bodyFillNarrow = min(bodyFillX, bodyFillY)` — the lateral axis for all 20 racer types (bfX ≤ bfY always). `computeBodyNarrowRef(W_REF=285, N, ds, bfN, cfg)` computes the render body-narrow world-px reference independent of track width; camera calibrated to this so OVERVIEW narrow-body = 28 px on screen for all N. `RaceScreen/index.jsx`: `displaySizeScale_physical` (frame-based, real width — drives rowGapPx/rowCount/spriteWorldSizePx physics, unchanged) split from `displaySizeScale` (body-narrow reference, drives render + camera). W_REF cap = `min(285, effectiveWidth)` prevents visible-body overflow on narrow tracks. Physics determinism confirmed: fingerprint (dirt-oval + space-sprint, seed=42, dur=30) byte-identical. **(2) Quick Test racer selector:** Surface-compatible racer type selector added to Quick Test UI in SetupScreen (data-testid="quick-test-racer-select"). Resets on track switch when selected type is incompatible. **(3) 7-report overlap investigation** (`reports/closed-track-overview/09-15`): Axis mapping confirmed: bodyFillX=LATERAL, bodyFillY=LONGITUDINAL (baseRotationOffset=π/2 CW rotation). Physics uses square footprint (single spriteWorldSizePx). Rebuild normalized LATERAL axis correctly — sims valid, no re-run needed. **Open overlap bug found + backlogged:** speedBrakeYThreshold coupled to avoidanceDistance (both 0.18); rubber-band (+10%) overcomes speed brake (−5.5%); dT→0 at crossing moment; ~31.7px longitudinal body overlap per pair on screen. Pre-existing (master worse: 35.1 px), NOT caused by rebuild. liteOverlapRate metric blind to it (fires at ~3.5px only). BACKLOG P-1, P-2. Lesson L126. 2592/2592 tests ✅. |
| 2026-06-04 | **chore/clean-state-2026-06-04** (branch, not merged; 2564 tests unchanged): **Clean-State Audit + Total Sim Check.** Phase 1: source hygiene — no TODO/FIXME, Prettier clean, 45 ESLint warnings (0 errors); latent E2E test failure found (d11-ux-verification stale physics assertions, Lesson L124); 2 moderate npm vulns (react-router open-redirect). Phase 2: 100-race sim on all 10 tracks (seed=1, race-plan=true, dur=60) — 5 ATTENTION findings: elephant×Dirt Oval (p=0.017, too-few-laps), dragon×Garden Path (p=0.049, borderline), plane×Luger Hill (p=0.005, Rear-Bias speed-bonus), horse×Ice Track (p=0.001, track-geometry bias), dragon×Garden Path borderline; all other 60+ combos pass. Motion quality excellent: zigzag ~0.0002, hard overlap 0%, outcomeReached 100%. Phase 3: physics optimal. Phase 4: stale docs fixed (13→20 racer types in ARCHITECTURE/RACER_DATA_MODEL, Luger Hill as user-created in physics comment, ROADMAP body-dims session, README completeness, AUDIT LOC findings). Lesson L124. |
| 2026-06-05 | **feat/phase1-metrics** (merged → master `f5ab89f`, 2592 tests): **Path B — measurement only, no physics changes.** Added to `sim-fairness.mjs` (all additive): **(1) honestOverlapRate** — full body-extent collision check (`effectiveDisplaySize × bodyFillX/Y`), all active pairs every frame after 4 s warmup, open + closed tracks. Closed-track wrapping fixed from `finishT` modulus to `tPos mod 1` (Lesson 127). Gate: Space Sprint × rocket old=0.0%, new=1.2% — metric non-blind confirmed. **(2) Fair-chance placement metrics** — `fairChanceExactRate` (~18%), `fairChanceTop5Rate` (~61%), and `fairChanceByRow` (per-starting-row breakdown). Row-blind lottery confirmed: no back-row penalty at N=50. **(3) Lapping instrumentation** — `maxRealSpread`, `honestSameLapFraction`, `honestCrossLapFraction` for closed tracks. **(4) --openRacers/--closedRacers** CLI flags. **Phase-1 matrix result:** 66 combos (all 10 tracks × eligible racers, 60s, N=50–60, 10 races each, seed=1) — all 66 fair (p ≥ 0.05). N=50 confirmation: all 9 flagged combos resolved — p=0.037 (Dirt Oval×buggy) → p=0.472 (noise), p=0.059 (River Run×dolphin) → p=0.774 (noise), all 1.5×-gate failures cleared. Dragon open-track honest overlap (3.2–4.2%) confirmed stable. **Lapping falsified:** closed-track overlap (5–8%) is same-lap pack crowding, not lapping — maxRealSpread 0.2–0.55 laps, crossLap=0% in all 200 tested races (Lesson 128). New CLI: `--openRacers`, `--closedRacers`. Reports: `reports/phase1-metrics/01–03`. |

---

### Planned Phase Order (as of 2026-05-06)


| #   | Phase                                  | Status                                  | Note                                                                                                                                                                                                                                                                                                                                                           |
| --- | -------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Camera Phase + RaceScreen-Refactor** | 🔄 In Progress — Bug A + Bug 1 fixed ✅ | PR-A1/A2/A2.5/A2.6/A3 ✅. Phase 4 ✅. Bug A (OVERVIEW closed-track pan) ✅ 2026-05-27. Bug 1 (LEAD_CHANGE spriteScale dead config — _leadChangeZoom) ✅ 2026-05-27. Open: Bug B (zoom inversion large open tracks), Bug C (openTrackPanTarget focus group), PR-C (RaceScreen-Split), PR-D (State-Machine), PR-E (Sprite-Corridor), PR-F (HUD), PR-G (UI-Bugs). |
| —   | **Track Lifecycle Hybrid (TLH)**       | ✅ TLH-1+2+Safeguards complete          | TLH-1 (PR #55): backend fixes, default track migration, auto-backup. TLH-2 (PR #56/57): UI flow, two-mode editor. Track-Delete-Safeguards (PR #58): remove-background button, 403 guard, idempotent migration. TLH-3 (code fallback + export) ⏳ deferred. See `docs/TRACK_LIFECYCLE.md`.                                                                      |
| —   | **Drawing Default Tracks**             | ✅ Completed 2026-05-02                 | All 5 geometries drawn: Dirt Oval, River Run, Space Sprint, Garden Path, City Circuit.                                                                                                                                                                                                                                                                         |
| 3   | **Surface Zones**                      | planned                                 | Local surface-class overrides within a track (puddles, mud patches). Follow-up phase after VRE. Track-Editor zone-drawing tool, `EditorShape.getZonesAtPosition()`.                                                                                                                                                                                            |
| 4   | **B-UX-Phase** (Dev-Screen Cleanup)    | planned                                 | Dev-Screen grown to 30+ parameters — structural reorganization, help modal per section (B-UX2/B-UX3). Before D8 (full racer editor).                                                                                                                                                                                                                           |
| 5   | **Backup/Export Feature** (B-5)        | planned                                 | System Backup/Restore/Reset end-to-end verified (UI present, wiring missing).                                                                                                                                                                                                                                                                                  |
| 6   | **Docker `node --watch` follow-up PR** | planned                                 | Dev ergonomics: hot-reload in Docker container without rebuild.                                                                                                                                                                                                                                                                                                |
| 7   | **Phase 5 — VPS Deployment**           | planned ⚠️ Auth first                   | Auth (JWT) must be implemented before go-live. CORS wildcard + SEC-2 to address.                                                                                                                                                                                                                                                                               |

**Deliberately deferred (backlog, no active date):**

- **D7d** — 100-Racer-Performance (spatial grid, LOD): no acute blocker for current use cases
- **D8** — Full Racer Config Editor: after B-UX-Phase
- **Dual-Particle-System** — `dustParticles` (home trail) + `surfaceParticles` (VRE) as separate pools: consolidation after Surface Zones makes more sense
- **D3.6** — File reorganization `racer-types/` → `racer-configs/` (39 files): low priority
- ✅ **chore/sprite-scale-relative** — Done (squash `6a9dcfc`, 2026-05-24, schema v14). `spritePx` → `spriteScale`, FALLBACK_REFERENCE_SPRITE_SIZE = 36 px. LEAD_CHANGE badge fix (L87). 2048 tests.

---

### 2026-07-10 — status update (INFRA: sim-trust)


- **Done:** the sim untangle (~3522 lines, observers in `scripts/sim/observers/`, physics imported not
  re-implemented); race zones removed; the shared per-frame t-update (`raceStep.js`); areaBonus
  browser↔sim parity (`racePlanner.js`); the world hash / `ASSUMED-DEFAULTS` stamping
  (`raceConfigWorld.js`); **gap-space metrics in racer lengths** (`raceLengths.js`,
  `scripts/sim/observers/gap-metrics.mjs`) with the bunched-vs-strung golden test.
- **Paused:** the v4 casting rework — no hero is ever steered to rank 1 (`b1Cluster = 2`,
  `heroCurveGenerator.js:378-382`); heroes are cast already at the front (from the B1 pool, final rank
  ≤ 5, `:407-408`). These are known casting defects, not constraints.
- **Next:** field cohesion (`docs/CONCEPT-COHESION.md`) → then the casting rework → then the traffic
  malus. Cohesion is documentation-only today; nothing is implemented.

### 2026-07-20 — status update (B2-Heroes shipped: OUTCOME front-action)


- **Done — B2-attacker "Attack & Fall" heroes SHIPPED ON** (`v-b2-heroes-complete` = master `8bf54ca`,
  pushed to origin). Extra choreographed heroes cast from front-post-chaos B2-finishers that climb to
  ~rank 5 mid-race then fall back and free-reorder in B2 (**band-arrival** release). Shipped
  the swept winner (2026-07-20) — **+21% top-5 OUTCOME action** vs the no-attacker
  floor, B1/B2 band-reach cleared the gate on all four tracks, Holm at the pre-existing 2/4 baseline. `count=0` is
  byte-identical (`4ec8e64…`); the new count=3 default fingerprint is `72c3360fb75225ef`. 3-phase
  validation + owner eye-test PASS; tests 3203/3203. Detail in BACKLOG.md and ARCHITECTURE.md §(a.1);
  reports under `exp-b2-attack-results/`. _(Annotation 2026-07-20: those reports were archived to
  `reports/exp-archive/exp-b2-attack-results/` and the `exp-b2-attack.mjs` driver removed from tracking
  in cleanup step 2 — recoverable at commit `c441e7c~1` (git history). Historical entry left as written.)_
- **Principle proven — action lives in ORCHESTRATION, not liberation.** Steering racers along authored
  curves CREATES top-5 churn; freeing them (strictness 0 inside band) SETTLES the field and reduces
  action. Validated 3 ways: B2-attackers +21% (scripted); the pack strictness release breaks B2
  band-reach via an endgame edge-leak (free); universal band-arrival −6% action (free). Both losing
  mechanisms were removed on 2026-07-23 (dead-mechanisms cleanup); the evidence stands.
  **Future front-action features should AUTHOR scenarios (curves/casting), not liberate constraints
  (release the servo).** (This also resolves the older "Paused: no hero steered to rank 1" note above —
  B2-attackers author front-of-field drama by casting toward rank ~5, still no steered rank-1 winner.)
- **Still open, deferred — E3 (deep-band OUTCOME climb-capacity / servo authority).** No longer blocked
  by the B2-Heroes work, but deferred pending an owner decision on drama-at-leader vs. deep-band reach
  (they want opposite servo tuning). The B2 per-hero intensity budget, the Re-Gate on `9cfa953`, and the
  `--jobs` sweep parallelism all remain open as before.

### 2026-07-26 — status update (Evolution Act 1: assignment-follows-field CLOSED — reverted after negative SCREEN)


- **Act 1 CLOSED, mechanism REVERTED.** The flag-gated assignment-follows-field build (cd520e0, default
  OFF, verified byte-identical: ON 7c70b1eae7d31e22 / OFF f8f7d9c2fd3283e9) SCREENed NEGATIVE — pooled
  band-reach 71.1%→66.8% (below the floor), dead finales + runaway up, lead changes down. Diagnosis
  (code-verified): a live-following target drives rankError→0, REMOVING the servo's within-band restoring
  force instead of adding contest — the same "liberation settles the field / breaks band-reach" family as
  the retired B2 pack-release + universal band-arrival. Reverted for source hygiene (git revert cd520e0);
  the living code reads as if AFF was never built; the build is recoverable @cd520e0.
- **Lab journal kept:** reports/evolution/AFF-DESIGN-CC.md, AFF-SCREEN.md, AFF-NEXT-CC.md. Scaffolding
  tags pre/aff-build (86e0d6d) + pre/aff-remove (0fed3ee). **Successor candidate** (future act, not
  scheduled): a finale-window / front-band contest that ADDS a bounded chase term while KEEPING the static
  endpoint pin (see AFF-NEXT-CC.md).

### 2026-07-26 — status update (Evolution Act 2: finale front-compression CLOSED — all three builds reverted)


- **Act 2 CLOSED, all three finale builds REVERTED.** The fixed dice overlay (8d5e9fd), the DevScreen
  toggle (7404bd9), and the adaptive spread-scaled gates (197763d) were all flag-gated DEFAULT OFF /
  byte-identical (ON 7c70b1eae7d31e22 / OFF f8f7d9c2fd3283e9) and all reverted for source hygiene after the
  decisive adaptive SCREEN failed its pre-registered bar. One track-agnostic law could not lift BOTH
  topologies: the adaptive gates held the floor and cured the closed over-churn but STILL couldn't restore
  the open over-calm (luger-hill lead-changes 3.00→2.32); the realized gates barely separated (open G_c
  1.01 / closed 1.47), so front spread is NOT the distinguishing variable. Root cause is structural physics
  — open's long [0.90,1.0] run-out re-expands any [0.80,0.90] compression, closed's bunched laps churn — so
  no scheduled-dice finale overlay serves both topologies.
- **Living code reads as if Act 2 was never built** (grep tally 0 in client/ + scripts/). Lab journal kept:
  reports/evolution/FINALE-DESIGN-CC.md, FINALE-SCREEN.md, FINALE-ADAPTIVE-CC.md, FINALE-ADAPTIVE-SCREEN.md.
  Recoverable @8d5e9fd/@7404bd9/@197763d; scaffolding tags pre/finale-compression, pre/finale-devscreen,
  pre/finale-adaptive, pre/finale-remove. Lesson: the finale-window front-band contest that Act 1 named as
  a successor was tried (fixed + adaptive) and does not work as a single track-agnostic dice law.

## Parking Lot — Future / Unclear Scope

- Phase 7: custom sprite upload ✅ delivered as standalone Racer Editor Phase 1+2 (2026-05-28)

---

## CLOSED 2026-09-02 BY BACKLOG-VERDICTS-1 — eighteen entries, each checked against the tree

**Moved, not rewritten.** Every entry below is verbatim from where it stood in PART ONE. Each carries
ONE verdict line above it — **ALREADY DONE** with the commit and the date it actually landed, or
**MOOT** with what dissolved it. Nothing was deleted, per D4: an entry that vanishes looks like a
question nobody asked. **The checkboxes below are left exactly as they stood** — an unticked
`- [ ]` here is the entry as it was, not a claim that it is open; the verdict line above it is the
closure mark.

**How they were checked:** at source in the working tree at `e4b2b075`, or by running the entry's own
`verify:` command, or by `git log -S` on the symbol the entry names — never from recollection. Where a
search returned nothing, a control that returns something was run first.

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE:** both branches are in master as he asked — `f01ff8ea` merge(AIM-LEVERS-1) and `73053d25` merge(AIM-ROOM-SHIP-1), both 2026-09-02 — and the floor shipped (`leaderAimRoomFloorPx` in `defaults.js`, tag `v-ship-aim-room`) with candidate A removed. **The carried-forward river-run item was re-measured on a tree that ships the floor:** AIM-ROOM-COMBINED-1 measured the combined arm before the merge (9 → 7 events) and AIM-ROOM-PAN-ANATOMY-1 (`d4b09759`, 2026-09-02) established they are **not pans but a zoom of up to ×1.94 in one frame**, that the shot STAYS, and that neither candidate is the author. The superseded-figure warnings are kept verbatim because they state a general rule.

### ~~⚠ TWO UNMERGED BRANCHES CARRY FIGURES MEASURED AGAINST A DEFECTIVE BASELINE~~ — ✅ BOTH SHIPPED 2026-09-02 (heading marked 2026-09-02 by BACKLOG-DEDUPE-1; the verdict above already established it, but the heading still read as live)

**`ship/aim-room-floor-1` and `feat/aim-levers-1` were both measured before COMPANY-HEADCOUNT-1, so
every cost they publish was measured against a camera whose company guarantee was under-asking by one
racer on every frame.** Their numbers are not wrong about the trees they were taken on; they are no
longer the costs of those changes against master.

**The clearest case is the one that mattered most to the decision.** Candidate B (the aim room floor)
was charged with showing *about one racer fewer in shot on average* — that figure is in
`reports/evolution/AIM-ROOM-REPAIR-1.md`, which lives on `ship/aim-room-floor-1` and is deliberately
not linked here because it is not on master. **That charge was mostly this defect, not the lever.** The company shortfall those pieces attributed
to the floor was dominated by a guarantee that asked for four where five was promised, on the floor
arm and the baseline arm alike — and the repair alone lifts promise-kept on the affected tracks by
1.6 to 2.9 points without any lever at all. **The lever has never been priced against a correct
baseline.**

Superseded specifically, and these should not be quoted as current:

- **AIM-ROOM-REPAIR-1's three-column company-shortfall tables** (today / as judged / repaired), on the
  unmerged branch — all three columns come from trees with the under-asking guarantee.
- **AIM-ROOM-LOST-1's price for the corrected headcount, a median 1.33× and p90 2.26× widening.**
  Already withdrawn in [COMPANY-HEADCOUNT-1](../reports/evolution/COMPANY-HEADCOUNT-1.md): it was a
  frame-subset figure, and measured across all frames the shot is untouched on 82.5–98.7% and widens
  by a median 1.02–1.07×.
- **AIM-ROOM-CEILING-1's 61/39 `state`/`company` split** on broken-promise frames. The measurement
  stands for the tree it was taken on; the population it describes is much smaller now.

**What is NOT superseded:** everything about lever A's removal (proven by four byte-identical
fingerprints at floor 0), the wiring repair's own sabotage proof, the ten-track engagement table for
the floor, and the river-run finding below.

**STILL OPEN AND CARRIED FORWARD:** `ship/aim-room-floor-1` introduced **nine whole-screen
single-frame pans on river-run in 479,587 adjacent steps** where master has none, when the lateral
guarantee engages without an ease. That was recorded and deliberately not fixed. It must be
re-measured on any tree that ships the floor.

**THE OWNER'S DECISION, 2026-09-02:** he has decided **against** re-measuring candidate B on the
corrected baseline, and wants both in master. Neither branch is to be rebased or deleted on anyone
else's initiative. **verify:** the superseded figures are identified by which tree they were taken
on; no command re-derives them, which is why they are listed rather than recomputed.

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE:** built and merged `77be7904` (2026-08-27), confirmed on the merged tree by GATE-CLIENT-BOUNDED-1 (`d7a860f5`, 2026-08-27), and the three bullets it labelled as hypotheses were settled on 2026-09-01 by CROWDING-INFERENCES-1 (`1c5763ab`): **CPU confirmed and measured** (13 workers pin CPU at 85–87%, 4 workers sit at 47%), **"the 15 extended-timeout tests are the load" REFUTED as stated** (removing the seven heavy files buys −9% / −17% where the bound buys −65% / −77%, and the count is 12 not 15), and **the bound deliberately NOT retuned**. Its own NEEDS line already read *nothing*.

### ~~THE CLIENT SUITE STARVES ITSELF~~ — ✅ BOUNDED 2026-08-27, and the gate is honest again

**BUILT.** `client/vitest.config.js` carries `maxWorkers: 4`, in the file that already owns how this
suite runs. `scripts/verify.mjs` already marked `client-suite` exclusive, which is the other half of
the server-suite remedy and needed no change. **The owner accepted the trade on 2026-08-27.**

**CONFIRMED ON THE MERGED TREE, not only on the branch** — the failure was intermittent, so one green
run proves less than the margin does. Margin against the unchanged 5,000 ms default, on the worst
test with no timeout of its own (GATE-SERIAL-BCRYPT-1's unit; the 15 tests that pass beyond 5 s carry
their own timeouts and are excluded by that property, not by a list of names):

| arm | runs | failures | p99 | worst | **margin** |
| --- | --- | --- | --- | --- | --- |
| unbounded | 3 | **14** | 1,918 ms | 10,457 ms | **−5,457 ms** |
| unbounded | 3 | **6** | 1,733 ms | 8,511 ms | **−3,511 ms** |
| bounded, branch | 3 | 0 | 744 ms | 4,402 ms | +598 ms |
| **bounded, MERGED TREE** | 3 | **0** | **524 ms** | **1,899 ms** | **+3,101 ms** |

**The margin is now better than the server suite's** (+1,894 ms after its own repair).

**AND THE COST DID NOT MATERIALISE.** The projection was 313 s → 403 s, about 29%. **The real merged
wall clock is 296.2 s mean** (299.2 / 273.1 / 316.2) against 313.8 s and 312.2 s unbounded — **not
slower at all**. The 403 s figure came from an arm measured while three other measurements were
competing for the machine, which is exactly the confound this item is about. On a quiet machine
bounding costs nothing here, the same as it cost nothing on the server.

**WHAT IS NOW MEASURED, not guessed:**

- **Concurrency causes it.** The only thing changed between the arms is worker count, and the failure
  count goes 20-in-6-runs to 0-in-6-runs.
- **The affected tests are STARVED, not slow.** The worst default-timeout test falls **10,457 ms →
  1,899 ms**, a factor of 5.5, without a line of test code changing.
- **The heavy tests are slowed too**, which is what distinguishes oversubscription from a slow test:
  the golden real-arm comparison runs 113,789 ms unbounded and **25,812 ms** on the merged bounded
  tree.

**WHAT REMAINS A HYPOTHESIS, and stays labelled as one:**

- **That the 15 extended-timeout tests are specifically the load.** It is consistent with everything
  above and nothing contradicts it, but the suite was never run WITHOUT those files, so their role is
  inferred from correlation rather than isolated.
- **That CPU is the exhausted resource.** Memory was ruled out by measurement (free RAM held
  7.4–7.9 GB of 33.8, nothing accumulated). CPU is what is left and it fits, but no counter was read.
- **That 4 is the right number.** It is what was measured and what he agreed to, not a tuned optimum.
  The sweep the server repair ran — 1 / 3 / 6 / unbounded — has not been run here. **Deliberately
  not tuned**: a bound found by search rather than by measurement is the same class of thing as
  raising a timeout.

**NEEDS: nothing.** It is built and confirmed. The open question is only whether the bound should
later be tuned, and there is no reason to touch it while the margin is 3.1 s.

**verify:** `node scripts/diag/suite-timing.mjs --suite=client --runs=3 --label=x` — margin and
failures in one table. Any run whose failure count is non-zero reopens this.

---

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — MOOT:** dissolved by the seed arc of 2026-08-31. SEED-SNAPSHOT-1 (`d93fcfdf`) made his runtime records the shipped seeds — `server/seeds/tracks/garden-path.json` now carries all four of his `surfaceClasses`, read at source today — and SEED-REDELIVERY-1 (`b9dc8102`, merge `22e6eadf`) answered the delivery question without needing a per-field rule at all: the **whole unit** is redelivered when a version in `server/seeds/versions.json` is raised BY HAND, and the operator is warned by a banner he must dismiss. There is no field-by-field line left to draw.

### WHICH FIELDS OF A SHIPPED TRACK BELONG TO THE PROJECT, AND WHICH TO WHOEVER RUNS IT

**Sharpened 2026-08-27 by [TRACK-RUNTIME-AUDIT-1](../reports/evolution/TRACK-RUNTIME-AUDIT-1.md),
which audited all ten runtime track records against their seeds.** The open question is NOT the one
the garden-path icon suggested.

**The icon case made the seeding rule look purely harmful:** `seedRuntime.js` copies a record only
`if (!existsSync(dest))`, so a shipped correction can never reach an existing install, and his
garden-path showed a snail for three weeks after the repo said beetle.

**The audit found the other half.** `server/data/tracks/garden-path.json` carries
`surfaceClasses: ["grass","earth","mud","sand"]`; the seed carries two, and **has carried exactly two
in every commit of its history back to 2026-06-17**. The live record's `updatedAt` is six days newer.
Those two classes were added in the app by him on 2026-07-04 and **exist nowhere else — not in the
seed, not in git.** A mechanism that overwrote existing records to deliver the icon would have
deleted them without a word.

**So the decision is narrower and harder than "should seed edits reach existing installs":**
**which fields may a shipped record correct, and which belong to the person running it?** The icon and
description are plainly the project's. The surface classes are plainly his. **Nothing in the record
distinguishes them**, and no rule based on comparing values or timestamps gets it right — his edit is
newer, larger, and exactly as plausible as a shipped change would be.

**NEEDS: HIS WORD**, and it is not urgent: the audit repaired the nine records whose drift was
behaviourally null, and left his edit intact, so the install is correct today either way.

**verify:** the audit in the report is thirty lines and re-runnable; drift shows up as a field list.

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE:** closed 2026-08-26 by GATE-SERIAL-BCRYPT-1 (`9089c479`), the same commit that closed the item above it — the backlog simply never heard. Verified at source: `scripts/verify.mjs:310-337` carries the corrected comment and schedules on `exclusive: !shape.singleWorker` derived from `server/test/suiteShape.mjs`, and `.github/workflows/ci.yml:184-193` says the flag was removed and that CI schedules nothing. Neither file asserts `--no-file-parallelism` any more.

- [x] ~~**TWO FILES STILL DOCUMENT THE FLAG THAT COMMIT REMOVED, AND ONE OF THEM SCHEDULES ON IT.**~~ — **CLOSED 2026-09-03 (BACKLOG-CHECKBOXES-1): closed 2026-08-26 by GATE-SERIAL-BCRYPT-1 (`9089c479`). Re-checked at source 2026-09-03: `server/package.json`'s `test` is `vitest run` with no `--no-file-parallelism`, and both `scripts/verify.mjs` and `.github/workflows/ci.yml` carry corrected comments describing the removal.** *(The verdict below said ALREADY DONE on 2026-09-02 and the box never moved; closing it is mechanical, not a new judgement.)* 
      `scripts/verify.mjs:337` and `.github/workflows/ci.yml:184` both assert
      `--no-file-parallelism` is in the server package's `npm test`. It is not. `verify.mjs` then
      runs the server suite **non-exclusively, beside the fingerprint jobs**, on the ground that the
      suite is single-worker — which is why the GATE rather than the suite is where the red appears.
      Establishes it: [GATE-RED-1](../reports/evolution/GATE-RED-1.md), the second finding.
      **NEEDS: BUILDING** (a comment fix and a scheduling flag), but it is entangled with the item
      above and should be decided with it.

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE:** the remaining ⏳ half closed 2026-09-01 by REACH-ADVISORY-1 (`585899be`). Verified at source: `scripts/engine-reach.mjs:41` imports `dataReach` and `:257` computes `dataPrefixes` from it, so the advisory a human reads now agrees with the routing. The report also found and fixed a second defect on the way — an UNCHANGED seed record was being called reaching — and adds a third verdict, *"DATA read by the engine but unchanged against base"*.

- [ ] **THE ARBITER THAT DECIDES WHETHER A CHANGE CAN REACH THE ENGINE CANNOT SEE ANYTHING THAT
      SHIPS AS DATA.** `engine-reach --check` returns *"cannot reach the engine at all"* for
      `server/seeds/tracks/*.json`, for `client/src/modules/racerNames.js` — whose names are hashed
      into the physics — and for `client/src/modules/racer-types/*.js`, whose speed multipliers set
      the race length. **Two of those three verdicts are wrong.** It is a wrong QUESTION asked of a
      correct answer: the closure answers *"what does the engine import"* exactly.
      Establishes it: [ENGINE-REACH-DATA-1](../reports/evolution/ENGINE-REACH-DATA-1.md).
      **HALF OF THIS IS NOW CLOSED, AND THE HALF THAT REMAINS IS THE SMALLER ONE. Established at
      source 2026-08-27, not taken from a report.**
      **✅ THE ROUTING HOLE IS CLOSED** by ENGINE-REACH-DATA-FIX-1: `scripts/lib/routing.mjs` now
      decides which guards run through `scripts/lib/dataReach.mjs`, which follows NAMED paths and not
      only import edges. Replayed on the real commit with `scripts/diag/routing-replay.mjs`: a change
      to `server/seeds/tracks/garden-path.json` selected **5 guards before and 12 after** — all four
      fingerprints, both suites, both frame checks. **That was the half that could let a red master
      report green, and it cannot any more.**
      **⏳ THE ADVISORY IS STILL WRONG, and it is the line a human reads at commit time.**
      `engine-reach --check server/seeds/tracks/garden-path.json` still answers *"1 outside the hull
      (cannot reach the engine at all)"* — for a file whose two-line edit moved **all four**
      fingerprints in GARDEN-PATH-DEFAULTS-1. It cannot answer otherwise as written: `entryPoints()`
      walks static `from '...'` specifiers, and **a JSON data file is never an import edge**, so no
      data path can ever enter that hull.
      **NEEDS: BUILDING, and it is now a smaller job than the report costed** — the mechanism that
      answers it correctly already exists and is shipped; `engine-reach`'s hull is the last caller
      that does not use `dataReach`. The measured cost in the report (3.4% of commits) was for the
      whole thing and overstates what is left.

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE:** closed 2026-08-31 by SEED-REDELIVERY-1 (`b9dc8102`, merge `22e6eadf`). A shipped record now redelivers to an existing installation when its version in `server/seeds/versions.json` is raised by hand — whole unit, `server/src/seedDelivery.js` — and the operator is warned by server-side state (`GET /api/seed-notices`, a SetupScreen banner, dismissed by an authenticated POST). `seedRuntime.js:36` still never overwrites, deliberately: delivery moved rather than being bolted onto the first-boot copy.

- [x] ~~**A SHIPPED TRACK CHANGE STILL REACHES NOBODY, CONFIRMED AGAIN TONIGHT.**~~ — **CLOSED 2026-09-03 (BACKLOG-CHECKBOXES-1): closed by SEED-REDELIVERY-1 — a shipped change now reaches an existing installation on a hand-raised version.** *(The verdict below said ALREADY DONE on 2026-09-02 and the box never moved; closing it is mechanical, not a new judgement.)*  garden-path icon and
      description now match its beetle in the artefact the product ships, **and his own installation
      will never see it** — `seedRuntime.js:36` copies a seed only where no file exists. **The live
      record was deliberately NOT hand-edited this time**, so the evidence stays intact.
      One home for this subject: **the section immediately below**, which owns it.
      Also establishes it: [GARDEN-PATH-BEETLE-SKIN-1](../reports/evolution/GARDEN-PATH-BEETLE-SKIN-1.md).
      **NEEDS: ONLY HIS WORD** — should a shipped-data change be deliverable to an existing
      installation at all, or is "new installs only" the intended behaviour?

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE (both entries in this section):** the first closes with SEED-REDELIVERY-1 above — a shipped change now reaches an existing installation on a hand-raised version. The second, **garden-path still wears the snail**, closed 2026-08-26 by GARDEN-PATH-BEETLE-SKIN-1 (`ba4a4442`): read at source today, the seed's icon is 🪲 and its description reads *"A leisurely (yet surprisingly competitive) scuttle through the roses."*

---

### A shipped track change never reaches an existing installation (2026-08-25, from GARDEN-PATH-DEFAULTS-1 and TRACK-DEFAULTS-REACH-1)

**verify (section-wide):** none — nothing here is a change. **Both entries are FINDINGS, not
proposals.** No work is proposed for either, no key is added, and nothing is designed.

- [ ] **EDITING A SHIPPED TRACK SEED CHANGES NOTHING THAT ANY EXISTING INSTALLATION CAN SEE, and no
      mechanism ever delivers it.** Three facts, each read at source: `seedRuntime.js` copies a seed
      into the data directory **only when the destination does not exist** — *"Existing destination
      files are never overwritten"*; `server/src/routes/tracks.js` builds its track map **once, at
      process start** (`const tracksMap = loadAllTracks()` at module scope) and serves every read
      from that map; and **there is no migration** — `.tlh1-defaults-migrated` is written and never
      read, its own comment saying *"Legacy marker — no behavior gating; kept for operational
      reference only."* **So a shipped default reaches fresh installs and nobody else.**
      **THE EVIDENCE IS THIS BLOCK ITSELF.** garden-path's defaults moved on the owner's machine only
      because the gitignored live record under `server/data/tracks` was **hand-edited** — a step no
      user and no CI run performs — and even then only after the API process was restarted. **He
      watched the old track for thirty hours**, and nothing in the repository could have told him:
      the commit was correct, the seed was correct, and the picture was not.
      **IT IS THE SAME ROOT CAUSE AS `verify`'s ROUTING NOT SEEING A TRACK CHANGE.** Routing and the
      mint tripwire both compute their reach from the **transitive import closure** of the engine,
      and a track record is never imported — it is read from disk at runtime. Measured here:
      `verify` skipped all four fingerprint guards for a change that moved all four, and
      `node scripts/engine-reach.mjs --check server/seeds/tracks/garden-path.json` exits **1**,
      *"cannot reach the engine at all"*, for that same change. **A data file can move the world
      without being reachable, and every instrument that decides by import closure is blind to it.**
      **AND THE DRIFT WAS ALREADY REAL.** The owner's live record still carried the legacy
      `defaultDuration` while the shipped seed had long since moved to `defaultLaps` — both resolving
      to the same lap count, so nothing showed — **with nothing anywhere comparing the two.**

- [x] ~~**garden-path still wears the snail.**~~ — **CLOSED 2026-09-03 (BACKLOG-CHECKBOXES-1): closed 2026-08-26 by GARDEN-PATH-BEETLE-SKIN-1 (`ba4a4442`). Re-checked at source 2026-09-03: the seed's icon is 🪲 and its description reads *"A leisurely (yet surprisingly competitive) scuttle through the roses."*** *(The verdict below said ALREADY DONE on 2026-09-02 and the box never moved; closing it is mechanical, not a new judgement.)*  Its icon is 🐌 and its description reads *"A leisurely
      (yet surprisingly competitive) crawl through the roses"*, while the track's default racer is
      now the **beetle**. The owner named two changes on 2026-08-25 and neither was the icon or the
      description, so neither was touched; `scripts/track-defaults.test.mjs` pins both so that a
      later block cannot quietly tidy them without saying so. **Small, visible, and recorded only so
      that it reads as a decision rather than an oversight.**

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE:** the section's only item is the ROADMAP merge and it is finished. `git grep -c "" docs/ROADMAP.md` returns **31** today — the redirect ROADMAP-FOLD-2 left on 2026-08-27. Nothing in this section is open.

---

### Documentation (2026-08-07, from DOC-ORDER-1)

**verify (section-wide):** `git grep -c "" docs/ROADMAP.md` — **the merge is FINISHED. ROADMAP-FOLD-1 (2026-08-23) took it from 627 lines to a 74-line phase-status table; ROADMAP-FOLD-2 (2026-08-27) folded that table in here and left a 31-line REDIRECT that owns nothing.** Every section it ever held is in this file.

- [x] ~~**Merge ROADMAP into BACKLOG**~~ — ✅ **DONE 2026-08-23 by ROADMAP-FOLD-1**
      (NIGHT-2026-08-23 piece 3), under D24. **All 35 ROADMAP sections are accounted for:** 3 to PART
      ONE (*Phases 5–7*), 30 to PART TWO (*Phase history*), 2 subsumed because they were only
      pointers back into this file (Phase V, Phase T). **A move, not an audit — no verdict was
      re-checked and no completion claim confirmed or withdrawn.** ROADMAP survives as a phase-status
      table so every existing link to it stays valid. *(The reasoning that follows is kept because it
      states the general rule, and because it is the record of why the merge was a separate order.)*
      **The original entry read:** *(The approval changes nothing about the reasoning below; what it
      settles is that the merge WILL happen and gets its own piece. It was deliberately not done
      inside the 2026-08-23 documents piece, which was already rewriting a dozen entries in this
      file — a dropped item and an edited item would have been indistinguishable in that diff.)* The two documents
      half-own "what is done and what is next": this file owns the open work with its evidence,
      [ROADMAP.md](ROADMAP.md) owns the phases and their completion status. DOC-ORDER-1 documented
      that boundary in both files' `**Owns:**` lines rather than merging them, **on the owner's
      instruction that the merge is a separate order.** The reason it is separate: ROADMAP is 618
      lines and this file is over 1300, a real merge is a careful pass with a high chance of silently
      dropping an item, and a half-finished merge leaves two documents half-owning a subject — which
      is worse than the boundary that exists today. When it happens, the intended landing is that
      **BACKLOG owns both**, with ROADMAP reduced to a phase-status table.

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — MOOT:** the owner decision this item exists to ask was answered **NO** on 2026-08-23 (PART TWO D5, which records both halves), and the silent failure it guarded against was removed by BUILD-FROM-OUTSIDE-1 (`a24f47e2`, merge `c10c6b12`): verified at source, `server/src/app.js:59` answers `/api/health` with `build: buildIdentity()`, which reports `unknown` **and the reason** rather than failing quietly. There is nothing left for a watcher to watch that a URL cannot answer.

- [ ] **THE BADGE STILL HAS NO WATCHER — both of its failures were found by the owner's eye.**
      It lied confidently (BUILD-TRUTH-1), then failed silently (BUILD-UNKNOWN-1), and in both cases
      the alarm was a human noticing something on screen. The start-up line helps only if somebody
      reads the terminal. **Owner decision:** should `npm run dev` REFUSE to start when the identity
      is unreadable? Cheap to build, and it converts "a colour fifteen hours later" into "it did not
      start". The argument against is that it blocks work on a machine with a transient git fault —
      which is exactly the fault we just had. See BUILD-UNKNOWN-1 §P1.

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — MOOT:** declined by the owner on 2026-08-22 and again on 2026-08-23 — PART TWO **D5**, *A Dev Screen change reaching a RUNNING race is NOT wanted*, closed as a decision precisely so it stops being re-proposed as "one line, the highest-leverage line in the file". The source is unchanged on purpose (`client/src/screens/RaceScreen/index.jsx:221`, `useState(() => loadCameraConfig())`, no setter).

- [ ] **A Dev Screen change does not reach a running race.** *(**verify:**
      `git grep -n "loadCameraConfig()" -- client/src/screens/RaceScreen/index.jsx` — **still open
      while the line is a `useState` with no setter**; re-confirmed at `:220` on 2026-08-23.)* `RaceScreen` reads the camera config
      once at mount (`useState(() => loadCameraConfig())`, no setter), although the director fully
      supports live-apply via `updateConfig`. **Every A/B the owner has ever run has been two races
      when it could have been one race and a toggle.** One line, and it is the highest-leverage
      change on this list.

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE (Phase 5, *Basic admin auth*):** shipped, and it discharges the ⚠️ auth prerequisite that heads Phase 5. `server/src/auth/` carries `authRouter.js`, `guards.js`, `csrf.js`, an admin role and a bootstrap path; `server/package.json` depends on `bcrypt ^6.0.0` at cost 12. **Named differently than it landed:** the session is a signed cookie with a SQLite session store, not a JWT, so no `JWT_SECRET` exists — the mechanism differs from the phase text, the requirement does not.

- [ ] Basic admin auth (JWT, server-side password hashing with bcrypt)

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE (Phase 6, *Environment config*):** landed as `RA_CLIENT_ORIGIN`, `RA_SESSION_SECRET` and `RA_DATA_DIR` (no `JWT_SECRET` — see the Phase 5 line above), and documented variable by variable on 2026-09-01 by ENVIRONMENT-DOC-1 (`09aeb7f6`): `docs/ENVIRONMENT.md`, **21 variables**, missing-behaviour and wrong-behaviour kept separate, naming the two that stop the server booting.

- [ ] Environment config (CLIENT_ORIGIN, JWT_SECRET, DB_PATH)

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE:** built 2026-08-03 by CAMERA-HYGIENE-1 2/n (`aff558a3`). Verified at source: `ENGINE_INPUT_MODULES` is exported from `client/src/modules/raceConfigWorld.js` beside `WORLD_CONFIG_KEYS`, and `client/src/modules/engineInputs.test.js` fails when `raceCore.js` imports a module the list does not name — which is exactly the test this item asked for.

- ⛔️ _(superseded by the line above)_ **HYGIENE PHASE — the engine-input module list, beside `WORLD_CONFIG_KEYS`.** Stage 2 of the mint
  tripwire ([SHIP-CEREMONY.md](SHIP-CEREMONY.md) → "THE MINT TRIPWIRE"). Enumerate, in
  `client/src/modules/raceConfigWorld.js` next to `WORLD_CONFIG_KEYS` and under the same "keep them in
  lock-step" rule, the MODULES whose values reach `createRaceFromIdentity` / `stepRacePhysics` — plus a
  test that FAILS when `raceCore.js` imports something not on the list. Then adding an engine input
  forces the list to change, and the list drives the mint rule instead of a person's memory.
  **Why both:** the mint rule catches what someone remembers; the list catches what nobody does, and in
  this project the second kind is what has held. **The case that motivated it:** `drawnBodyWidthRefPx`
  is computed in a screen file and consumed by `raceBehavior.js` as the avoidance body size, so a
  race-moving value can sit in a "presentation-only" diff and pass every check —
  `autoSpriteScale.js` did exactly that in CAMERA-PICTURE-FIXES-1 (fingerprint did NOT move, but
  nothing established it; see [CAMERA-MINT-TRIPWIRE-1](../reports/evolution/CAMERA-MINT-TRIPWIRE-1.md)).
  Owner asked for this to be done properly in the hygiene phase rather than tacked onto a camera block.

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — MOOT:** resolved by removal on 2026-06-18 (L.4-BgCacheRemoved), which the entry itself records: `trackCache.js` is deleted and the four consumption helpers are gone. The want is not scheduled and the structural reason is kept — localStorage is not an image store. Closed here only because a resolved entry sitting in PART ONE reads as open work.

- **Background cache for offline play** _(Low priority)_

  Currently all tracks (default + custom) require the running backend server for background images.
  When server is offline → console warning (since PR-A2.8) and black/gradient background in race.

  **User vision:** Tracks that were loaded once with a running server should remain playable with
  background while offline.

  **Resolution (2026-06-18, L.4-BgCacheRemoved):** Background-image caching removed entirely.
  localStorage approach is structurally impossible — default backgrounds are 4–10 MB; even JPEG
  downscale at q0.6 exceeds the 5–10 MB total quota once geometry + other data are included.
  `trackCache.js` deleted. `_cacheBackgroundAsync`, `getTrackBackgroundUrl`, `resolveBackgroundSrc`,
  `purgeStaleServerGeometries` all removed from `trackLoader.js`. Geometry cache kept intact.
  Offline races run without background image. One-time localStorage cleanup in `main.jsx` removes
  legacy `racearena:cache:backgrounds` key on first load.

  **If background offline play is required in future:** Use IndexedDB (no Base64 overhead, no
  5 MB quota). Consumption side in RaceScreen/PresetThumbnail would need async `getBackground(id)`.
  Effort ~4–5h. Not planned.

  **Priority:** Not planned (structural impossibility resolved by removal).

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE:** the KEEP-LIST exists and is enforced in **both** directions. Run today: `node scripts/check-tags.mjs` → *"123 origin tags checked, 0 unregistered; 123 declared in the register, 0 missing at origin"* — the register is `docs/TAGS.md` and the guard is `scripts/check-tags.mjs` (`582438d4`, 2026-07-31). The branch half is finished too: `git ls-remote --heads origin` returns **1** (master), against the 6 this entry recorded, after BRANCH-INVENTORY-1 and BRANCH-CLEANUP-1; and SHIP-CEREMONY step 12 (`7bb7dfe5`, 2026-09-02) binds branch clearing to every merge. **Every count in the entry is stale** — 123 local tags today, not 180.

- **Repository hygiene** — needs a curation pass: **170 tags on origin, 180 local** (10 unpushed local
  tags; `git tag | wc -l` = 180, `git ls-remote --tags` = 170) and **6 remote branches**. Which tags are
  meaningful, and which branches are dead, is **UNVERIFIED** — keep it that way until whoever prunes
  proves each one; produce a KEEP-LIST of the live rollback anchors first. (Do not prune on any inherited
  count — they have not matched twice now.)

---

**VERDICT 2026-09-02 (BACKLOG-VERDICTS-1) — ALREADY DONE (both lines):** **PHOTO_FINISH DevScreen accordion** landed 2026-08-02 with CAMERA-FRAMING-1 (`e4a7fd14`) — `client/src/screens/DevScreen/sections/CameraAdvancedSection.jsx:34-45` gives PHOTO_FINISH its own row and label. **Hero-count as a DevScreen range** landed 2026-07-20 with the B2-attacker ship (`8bf54cad`) — `DynamicsTuningSection.jsx:1381` renders `b2AttackHeroes` as *"B2-attacker count (0–5)"* with min 0 / max 5 / step 1.

- **PHOTO_FINISH DevScreen accordion** — to be added.

- **Hero-count as a DevScreen range** — expose the 2–4 hero count as a tunable range.
