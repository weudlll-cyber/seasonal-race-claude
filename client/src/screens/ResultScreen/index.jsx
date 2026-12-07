// ============================================================
// File:        index.jsx
// Path:        client/src/screens/ResultScreen/index.jsx
// Project:     RaceArena
// Created:     2026-04-20
// Description: Post-race results screen — podium, rankings, and history tracking. Its brand
//              block names the race by the race's own event name (follow-up 2, 2026-10-22).
//
//              ── THE PODIUM IS BUILT UP, NOT SHOWN FINISHED (PODIUM-BUILD-1) ────────────────────
//              The screen arrives in beats: 3rd, then 2nd, then the winner — who is held twice as
//              long, because a sequence with no long beat has no moment in it — and only then does
//              everything below the podium settle in. One config key (`podiumRevealBeatMs`) is the
//              beat; every other time here is a whole multiple of it.
//
//              THE FINAL STATE IS EXACTLY WHAT IT WAS, and the design is built around that rather
//              than checked against it afterwards. A revealed element carries NO class: "revealed"
//              is the absence of `result-pending`, so the last step of the sequence removes the last
//              attribute and what is left is byte-for-byte the DOM this screen rendered before the
//              feature existed. `ResultScreen.ceremony.test.jsx` compares the two directly.
//
//              THE ARRIVAL MOTION IS THE ONE THE SCREEN ALREADY HAD. `.result-pending` sets
//              `animation: none`, which parks the element's own entrance animation (`podiumAppear`,
//              `slideIn`) instead of letting it play to an invisible element; removing the class
//              hands the animation-name back and the browser starts it fresh. No second motion was
//              written, and nothing has to be kept in step with the CSS.
//
//              WHY IT PLAYS ON EVERY ARRIVAL — including a reload. There is exactly one way into
//              this screen: RaceScreen navigates here after the last crossing. The Dev Screen's race
//              history is a list and links nowhere; "Back to Setup" deletes the `raceResults` payload
//              so a browser Back lands on /setup instead. The only arrival that is not a finished
//              race is a RELOAD of a live payload, and telling those two apart needs a value that
//              does not exist — the RaceScreen would have to stamp the payload, and the race screen
//              is out of scope here. The skip below is what makes that cheap: any click or key press
//              ends the sequence at once.
//
//              ── A WINDOW TOO SHORT FOR THE CARD (RESULT-LANDSCAPE-1, 2026-10-18) ───────────────
//              On a phone held sideways the card is taller than the window. Only then does the card
//              get `results-container--short`: held to the window, title at the top, content
//              scrolling inside. A card that fits never gets the class, so the rule above — the
//              final DOM is the DOM from before the build-up — still holds wherever the card fits.
//              On a window of SHORT_WINDOW_MAX_PX or less the too-tall card is also COMPACT
//              (`results-container--compact`): title, logo and the whole podium inside the window,
//              only the Final Rankings list scrolling, the logo scaled by the race screen's
//              `brandLogoMaxHeightPx` (RaceScreen/brandLogoSize.js).
//
// WEBSITE-EMBED-1 piece 6 (the owner's decision of 2026-11-11, OWNER-3): in website mode a racer
//   whose website member has been deleted is shown as "Deleted player" (modules/deletedRacers.js),
//   asked for while this screen is open; the recorded race and its names are untouched.
// ============================================================

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFadeNavigate } from '../../contexts/TransitionContext.jsx';
import { recordFinishedRace, SYNC } from '../../modules/raceHistory.js';
import { sendOne } from '../../modules/pendingRaces.js';
import { useDeletedRacers, shownName } from '../../modules/deletedRacers.js';
import { formatRaceTime } from '../../utils/formatRaceTime.js';
import { useActiveBrandProfile } from '../../modules/branding/useActiveBrandProfile.js';
import { brandLogoMaxHeightPx } from '../RaceScreen/brandLogoSize.js';
import { loadCameraConfig } from '../../modules/cameraConfig.js';
import './ResultScreen.css';
import TestBadge from '../../components/TestRound/TestBadge.jsx';
// MIRRORS-BY-REFERENCE (LESSONS L207): fallbacks in this file READ the default instead of copying it.
import { normalizeRaceActionStage } from '../../modules/raceActionStage.js';
import { DEFAULT_CAMERA_CONFIG } from '../../modules/storage/defaults.js';

/**
 * The sequence, counted in BEATS rather than in milliseconds — the one config key multiplies them.
 *
 * `WINNER: 2` and `TAIL: 4` is the whole shape: the winner arrives one beat after 2nd like everyone
 * else, and then holds for TWO before the ranking follows. Equal beats throughout would make the
 * winner the third item in a stagger; this makes him the moment the sequence is built around.
 *
 * `DONE` is one beat past the last reveal, and it is not a visible step. It is when the last
 * ceremony class comes off, and it is a beat later than `TAIL` only so that the winner's accent
 * flash — which lasts exactly one beat — can never be cut short by the teardown.
 */
const STEP = { NOTHING: 0, THIRD: 1, SECOND: 2, WINNER: 3, TAIL: 4, DONE: 5 };

/** When each step fires, in beats from the moment the results appear. */
const STEP_AT_BEATS = { [STEP.THIRD]: 0, [STEP.SECOND]: 1, [STEP.WINNER]: 2, [STEP.TAIL]: 4 };

/** The beat after the last reveal, when every ceremony class comes off. See `STEP.DONE`. */
const DONE_AT_BEATS = 5;

/** True when the system asks for reduced motion. Absent `matchMedia` (jsdom, old browsers) = no. */
function prefersReducedMotion() {
  return !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
}

/**
 * A podium slot's class suffix. Before its beat it is pending; on its beat it gains the accent
 * flash; once the sequence is done it carries NOTHING — which is what makes the final DOM today's.
 */
function slotClass(step, at) {
  if (step >= STEP.DONE) return '';
  return step >= at ? ' result-arrive' : ' result-pending';
}

/**
 * Everything below the podium: pending until the tail beat, then nothing at all.
 *
 * No accent here on purpose. The flash is the podium's, and giving the ranking one as well would
 * make the tail compete with the moment the whole sequence was built to arrive at.
 */
function tailClass(step) {
  return step >= STEP.TAIL ? '' : ' result-pending';
}

/**
 * RESULT-LANDSCAPE-1: is the card taller than the room the screen gives it?
 *
 * The room is the screen's inner height (its height less its own padding). The card's natural
 * height is its scroll height (content and padding, unclamped even while the card is held short)
 * plus its border — `offsetHeight - clientHeight` — so the answer does not flip once the short
 * layout is on. Measured, not guessed from a window size: the card's height depends on the field
 * size, the brand block and the sponsor line.
 */
/**
 * RESULT-LANDSCAPE-1, short windows (2026-10-18): at this window height and below, a card that is
 * too tall is laid out compact — title, brand block and podium all inside the window, only the
 * Final Rankings list scrolling (`results-container--compact` in ResultScreen.css).
 */
export const SHORT_WINDOW_MAX_PX = 500;

/**
 * The result screen's logo at full size, in CSS px — the `max-height` / `max-width` of
 * `.brand-logo-result__img` in ResultScreen.css. On a short window the logo is scaled down from it
 * by the race screen's own rule (`brandLogoMaxHeightPx`, RaceScreen/brandLogoSize.js): a proportion
 * of the window's shorter side, full size at 540 CSS px and above.
 */
export const RESULT_LOGO_MAX_PX = 210;

function cardIsTooTall(screen, card) {
  const style = getComputedStyle(screen);
  const room =
    screen.clientHeight -
    (parseFloat(style.paddingTop) || 0) -
    (parseFloat(style.paddingBottom) || 0);
  const natural = card.scrollHeight + (card.offsetHeight - card.clientHeight);
  return natural > room;
}

function ResultScreen() {
  const navigate = useFadeNavigate();
  const [finishOrder, setFinishOrder] = useState([]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [race, setRace] = useState(null);
  // React's StrictMode (18 and 19) fires every effect twice in dev (mount → unmount → remount).
  // This ref survives the simulated unmount and prevents a double history write.
  const hasSaved = useRef(false);
  // WEBSITE-EMBED-1 piece 6: this race's own id when it had website members — the one race asked
  // about; null (nothing asked, ever) otherwise and in standalone.
  const [websiteRaceId, setWebsiteRaceId] = useState(null);
  const deletedRacers = useDeletedRacers(websiteRaceId ? [websiteRaceId] : []);
  const nameOf = (racer) => shownName(racer.name, racer.index, deletedRacers[websiteRaceId]);

  const activeBrand = useActiveBrandProfile();

  // ── THE BUILD-UP (PODIUM-BUILD-1) ───────────────────────────────────────────────────────────────
  // Read once, at mount. The beat is taste and the owner changes it between races, never during one;
  // re-reading it mid-sequence could only produce a schedule that half-belongs to two values.
  const beatMs = useMemo(() => {
    const v = loadCameraConfig().podiumRevealBeatMs ?? DEFAULT_CAMERA_CONFIG.podiumRevealBeatMs;
    return Number.isFinite(v) && v > 0 ? v : 0;
  }, []);

  // TWO WAYS TO NOT PLAY, and they are the same absence: the key at 0, and a system asking for
  // reduced motion. Neither is a fast animation — `step` STARTS at DONE, so the very first render is
  // the final DOM and no timer and no listener is ever created.
  const willPlay = useMemo(() => beatMs > 0 && !prefersReducedMotion(), [beatMs]);
  const [step, setStep] = useState(() => (willPlay ? STEP.NOTHING : STEP.DONE));

  const timersRef = useRef([]);
  const containerRef = useRef(null);
  const screenRef = useRef(null);

  // ── A WINDOW TOO SHORT FOR THE CARD (RESULT-LANDSCAPE-1) ────────────────────────────────────────
  // On a phone held sideways the card is taller than the window; centred, its title sat above the
  // top edge. When — and only when — `cardIsTooTall` says so, the card gets `--short`: held to the
  // screen's height and scrolling inside. A card that fits never gets the class, so its DOM and its
  // pixels are what they were. Re-measured whenever the screen (the window) or the card changes size;
  // without ResizeObserver (jsdom) it is measured once.
  //
  // On a window of SHORT_WINDOW_MAX_PX or less a too-tall card is also COMPACT: the podium stays
  // whole inside the window and only the rankings list scrolls; the logo is scaled to the window by
  // `brandLogoMaxHeightPx`. `compactLogoPx` is null wherever the card is not compact, so a card that
  // fits keeps the logo's CSS size to the pixel.
  //
  // The compact decision is HELD for the window size it was made at: the compact layout fits by
  // construction (the list shrinks), so re-measuring it would answer "fits", drop the class, find
  // the card too tall again — a loop. It is made afresh only when the window changes size.
  const [cardShort, setCardShort] = useState(false);
  const [compactLogoPx, setCompactLogoPx] = useState(null);
  const compactAtRef = useRef(null);
  useLayoutEffect(() => {
    const screen = screenRef.current;
    const card = containerRef.current;
    if (!screen || !card) return undefined;
    const measure = () => {
      const held = compactAtRef.current;
      if (held && held.w === window.innerWidth && held.h === window.innerHeight) return;
      compactAtRef.current = null;
      const short = cardIsTooTall(screen, card);
      const compact = short && window.innerHeight <= SHORT_WINDOW_MAX_PX;
      if (compact) compactAtRef.current = { w: window.innerWidth, h: window.innerHeight };
      setCardShort(short);
      setCompactLogoPx(
        compact
          ? brandLogoMaxHeightPx(RESULT_LOGO_MAX_PX, window.innerWidth, window.innerHeight)
          : null
      );
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(screen);
    observer.observe(card);
    return () => observer.disconnect();
  }, [finishOrder.length]);

  // THE BRAND'S COLOURS CARRY THE MOMENT, and they carry it as custom properties rather than as
  // painted styles — so the CSS can fall back to the podium's own metals (gold, silver, bronze) when
  // no brand is chosen. Without a brand the build-up is not a stripped version of the branded one;
  // it is the same build-up in the palette this screen has always used.
  //
  // WHY THIS IS WRITTEN TO THE NODE AND NOT PASSED AS A `style` PROP, and the test that found it:
  // React does not REMOVE a style attribute it once wrote — setting the prop back to `undefined`
  // empties it and leaves `style=""` on the element. That single empty attribute is the difference
  // between "the final DOM is today's" and "the final DOM is nearly today's", so the attribute is
  // managed here instead and genuinely removed when the sequence ends.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (step >= STEP.DONE) {
      el.removeAttribute('style');
      return;
    }
    // The flash lasts exactly one beat, so the one key sets it too and nothing here is a second,
    // hidden duration.
    el.style.setProperty('--result-beat', `${beatMs}ms`);
    const brand1 = activeBrand?.primaryColor;
    const brand2 = activeBrand?.secondaryColor || activeBrand?.primaryColor;
    if (brand1) el.style.setProperty('--result-brand-1', brand1);
    if (brand2) el.style.setProperty('--result-brand-2', brand2);
  }, [step, beatMs, activeBrand?.primaryColor, activeBrand?.secondaryColor]);

  useEffect(() => {
    // Start with the CONTENT, not with the mount: until the payload is parsed this screen renders
    // the loading line, and a sequence begun there would spend its first beats on nothing.
    if (!willPlay || !finishOrder.length) return undefined;

    const timers = timersRef.current;
    for (const [target, beats] of Object.entries(STEP_AT_BEATS)) {
      timers.push(setTimeout(() => setStep(Number(target)), beats * beatMs));
    }
    timers.push(setTimeout(() => setStep(STEP.DONE), DONE_AT_BEATS * beatMs));

    return () => {
      timers.forEach(clearTimeout);
      timers.length = 0;
    };
    // `step` is deliberately NOT a dependency: the whole schedule is laid down once, and re-running
    // this on every step would restart every remaining timer from that moment.
  }, [willPlay, finishOrder.length, beatMs]);

  // THE ESCAPE HATCH: twenty races must not cost twenty build-ups. Any click or key press ends it.
  // Its own effect, keyed on `step`, so the listeners are gone the moment there is nothing left to
  // skip — the schedule above must NOT be keyed on `step`, and one effect cannot be both.
  // Capture phase on `window`, so the first press anywhere completes the screen, including one that
  // lands on the Back button while it is still invisible.
  useEffect(() => {
    if (step >= STEP.DONE) return undefined;
    const skip = () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current.length = 0;
      setStep(STEP.DONE);
    };
    window.addEventListener('pointerdown', skip, true);
    window.addEventListener('keydown', skip, true);
    return () => {
      window.removeEventListener('pointerdown', skip, true);
      window.removeEventListener('keydown', skip, true);
    };
  }, [step]);

  useEffect(() => {
    if (hasSaved.current) return;
    hasSaved.current = true;

    const raw = sessionStorage.getItem('raceResults');
    if (!raw) {
      navigate('/setup');
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      navigate('/setup');
      return;
    }
    const order = parsed.finishOrder || [];
    setFinishOrder(order);
    setElapsedTime(parsed.elapsedTime || 0);
    setRace(parsed.race || {});

    // ── The race is recorded LOCALLY FIRST, and that is the only part that has to work ──────────
    //
    // RACE-SAVE-3, the owner's rule of 2026-09-06: the server is a SECOND store, never a gatekeeper.
    // The entry itself is unchanged in everything a person reads; what it gained is `inputs` (what
    // re-running needs) and `sync` (where it is on its way to the server). The building and the
    // capping moved to `modules/raceHistory.js` so they can be tested without a screen, and so the
    // cap can stop deleting a race that has not been sent yet.
    //
    // ★ NOTHING BELOW MAY INTERRUPT THIS SCREEN. `recordFinishedRace` never throws — a full quota
    // is logged and returns null — and the send is deliberately not awaited: the player is looking
    // at who won, and that must not wait on a network call or be replaced by an error if one fails.
    const entry = recordFinishedRace(parsed);
    if (entry?.websiteRacers) setWebsiteRaceId(entry.id);
    if (entry?.sync?.state === SYNC.PENDING) {
      sendOne(entry).catch(() => {
        // Unreachable in practice — `sendOne` catches its own failures — and harmless if it ever
        // is not: the entry stays pending and the next successful contact sends it.
      });
    }
  }, [navigate]);

  const handleReturnToSetup = () => {
    sessionStorage.removeItem('activeRace');
    sessionStorage.removeItem('raceResults');
    navigate('/setup');
  };

  if (!finishOrder.length) {
    return <div className="screen screen--result loading">Loading results…</div>;
  }

  const [first, second, third] = finishOrder;

  // SEED-REAL-RACE-1: the seed shown beside track and time. This is the screen the owner already
  // looks at after every race, which is the whole reason it is here and not only in the HUD — the
  // HUD's seed pill is on screen while he is watching the race, not while he is reading the result.
  // `> 0` rather than `!= null`: 0 is the legacy UNSEEDED value, and printing "Seed 0" would offer
  // a number that reproduces nothing.
  const raceSeed = Number(race?.racePlanSeed) > 0 ? Number(race.racePlanSeed) : null;
  // RACE-ACTION-CONTROL-1: which of the three stages this race ran, shown beside the seed on the
  // screen the owner already reads after every race — the answer to "which one was that?". Shown
  // for every race including quiet: a pill that appeared only on the loud stages would leave the
  // quiet case ambiguous between "quiet" and "this build has no stages".
  const raceActionStage = normalizeRaceActionStage(race?.raceActionStage);
  const raceActionLabel = raceActionStage.charAt(0).toUpperCase() + raceActionStage.slice(1);

  return (
    <div className="screen screen--result" ref={screenRef}>
      <div
        className={`results-container${cardShort ? ' results-container--short' : ''}${
          compactLogoPx != null ? ' results-container--compact' : ''
        }`}
        ref={containerRef}
      >
        <h1 className="results-title">
          🏁 Race Results{' '}
          {/* WEBSITE-CONTRACT-2 piece 3: the result of a race started from a test registration. */}
          <TestBadge show={typeof race?.testRoundId === 'string'} />
        </h1>

        {/* Brand identity block (event name + subtitle + track·time) or bare track·time */}
        {activeBrand ? (
          <div className="brand-identity">
            <div className="brand-event-name" style={{ color: activeBrand.primaryColor }}>
              {/* The RACE's event name — the one the race ran under, typed in Settings or composed
                  from a registration (REGISTRATION-1 follow-up 2, 2026-10-22) — and the profile's
                  only for a race that carries none. */}
              {race?.eventName || activeBrand.eventName}
            </div>
            {activeBrand.subtitle && (
              <div className="brand-subtitle" style={{ color: activeBrand.secondaryColor }}>
                {activeBrand.subtitle}
              </div>
            )}
            {race && (
              <div className="race-info">
                <span className="race-track">{race.trackName || 'Track'}</span>
                <span className="race-time">{elapsedTime}s</span>
                {raceSeed != null && <span className="race-seed">Seed {raceSeed}</span>}
                <span className="race-action-stage" data-testid="result-race-action-stage">
                  Action: {raceActionLabel}
                </span>
              </div>
            )}
          </div>
        ) : (
          race && (
            <div className="race-info">
              <span className="race-track">{race.trackName || 'Track'}</span>
              <span className="race-time">{elapsedTime}s</span>
              {raceSeed != null && <span className="race-seed">Seed {raceSeed}</span>}
              <span className="race-action-stage" data-testid="result-race-action-stage">
                Action: {raceActionLabel}
              </span>
            </div>
          )
        )}

        {/* Brand logo */}
        {activeBrand?.logo && (
          <div className="brand-logo-result">
            <img
              src={activeBrand.logo}
              alt={activeBrand.eventName}
              className="brand-logo-result__img"
              style={{
                opacity: activeBrand.logoOpacity ?? 0.9,
                ...(compactLogoPx != null && {
                  maxHeight: `${compactLogoPx}px`,
                  maxWidth: `${compactLogoPx}px`,
                }),
              }}
            />
          </div>
        )}

        {/* Podium — ranks 1–3 */}
        <div className="podium-section">
          <div className="podium">
            {second && (
              <div className={`podium-slot podium-slot--2nd${slotClass(step, STEP.SECOND)}`}>
                <div className="podium-medal">🥈</div>
                <div className="podium-racer">
                  <div className="podium-icon">{second.icon}</div>
                  <div className="podium-name">{nameOf(second)}</div>
                  {second.finishTimeMs != null && (
                    <div className="podium-finish-time">{formatRaceTime(second.finishTimeMs)}</div>
                  )}
                </div>
                <div className="podium-rank">2nd</div>
              </div>
            )}

            {first && (
              <div className={`podium-slot podium-slot--1st${slotClass(step, STEP.WINNER)}`}>
                <div className="podium-medal">🥇</div>
                <div className="podium-racer">
                  <div className="podium-icon">{first.icon}</div>
                  <div className="podium-name">{nameOf(first)}</div>
                  {first.finishTimeMs != null && (
                    <div className="podium-finish-time">{formatRaceTime(first.finishTimeMs)}</div>
                  )}
                </div>
                <div className="podium-rank">1st</div>
              </div>
            )}

            {third && (
              <div className={`podium-slot podium-slot--3rd${slotClass(step, STEP.THIRD)}`}>
                <div className="podium-medal">🥉</div>
                <div className="podium-racer">
                  <div className="podium-icon">{third.icon}</div>
                  <div className="podium-name">{nameOf(third)}</div>
                  {third.finishTimeMs != null && (
                    <div className="podium-finish-time">{formatRaceTime(third.finishTimeMs)}</div>
                  )}
                </div>
                <div className="podium-rank">3rd</div>
              </div>
            )}
          </div>
        </div>

        {/* Ranks 4+ in a scroll panel — fixed height, or on a compact card the height that is
            left (RESULT-LANDSCAPE-1); hidden when ≤3 finishers */}
        {finishOrder.length > 3 && (
          <div className={`rankings-section${tailClass(step)}`}>
            <h2 className="rankings-title">Final Rankings</h2>
            <div className="rankings-table rankings-scroll">
              {finishOrder.slice(3).map((racer, index) => (
                <div key={racer.index ?? index + 3} className="ranking-row">
                  <span className="rank-number">#{index + 4}</span>
                  <span className="rank-icon">{racer.icon}</span>
                  <span className="rank-name">{nameOf(racer)}</span>
                  <span className="rank-time">
                    {racer.finishTimeMs != null ? formatRaceTime(racer.finishTimeMs) : '—'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className={`results-actions${tailClass(step)}`}>
          <button className="btn btn--primary" onClick={handleReturnToSetup}>
            ← Back to Setup
          </button>
        </div>

        {/* Sponsor strip — grey footer, unchanged */}
        {race?.sponsorText && (
          <div className={`result-sponsor${tailClass(step)}`}>{race.sponsorText}</div>
        )}
      </div>
    </div>
  );
}

export default ResultScreen;
