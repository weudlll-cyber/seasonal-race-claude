// ============================================================
// File:        JoinPage.jsx
// Path:        client/src/screens/Join/JoinPage.jsx
// Project:     RaceArena — REGISTRATION-1 (the owner's decisions of 2026-10-20)
// Description: The PUBLIC join page, /join/<code> — the page behind a registration's link and QR
//              code. A player at the venue opens it on a phone, sees the event, the track, the places
//              left and a live countdown, types a name and presses Join. No sign-in: App.jsx mounts it
//              outside ProtectedRoute, and the server's `/api/join/<code>` is public
//              (server/src/routes/join.js).
//
// ── WHAT IT SHOWS, BY STATE ────────────────────────────────────────────────────────────────────
//   registered on this device  "You're in! You are number N of M." — also on every revisit, because
//                              the server recognises the device by its cookie and says so in `you`
//   open, places left          the name field and Join
//   full                       "This race is full."
//   closed                     "Registration is closed."
//   unknown code               "This registration link is not valid."
// The server decides every one of them; this page renders its answer and never guesses. After any
// refusal it asks again, so a page that was open while the last place went shows "full" at once.
//
// ── POLLING, NOT A NEW TRANSPORT ───────────────────────────────────────────────────────────────
// The countdown ticks every second from this device's clock; the page asks the server again every
// 10 s for places left and the state, and once more when the countdown reaches zero.
//
// ── WEBSITE MODE ONLY: THE WEBSITE CHAT (WEBSITE-EXTRAS-1 piece 7b, OWNER-5) ────────────────────
// The website's chat room `race` below the page's own card (components/WebsiteChat — a "Chat"
// button, centred under the card, that opens the chat as a side panel at the window's right edge —
// the owner's decisions of 2026-11-13), in the same
// column — after the form, so on a phone it never pushes the form down. Members and guests see what
// the website's embed shows them. Standalone renders nothing for it.
//
// ── WEBSITE MODE ONLY: TEST ROUNDS (WEBSITE-CONTRACT-2 piece 3) ───────────────────────────────
// A test round's page carries the TEST badge beside its title. While the race is for testers only,
// the server answers this page's read with 403 TESTERS_ONLY for anyone not a tester, host or admin,
// and the page shows the same "Coming soon" notice App.jsx's TestersOnlyGate shows — so a page left
// open turns to it on its next ask. A test round the visitor may not see answers 404: "not valid".
// ============================================================

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LegalFooter from '../../components/LegalFooter/LegalFooter.jsx';
import WebsiteChat from '../../components/WebsiteChat/WebsiteChat.jsx';
import TestBadge from '../../components/TestRound/TestBadge.jsx';
import { ComingSoonNotice } from '../../components/TestRound/TestersOnlyGate.jsx';
import { fetchJoinInfo, joinRegistration } from '../../services/registrationApi.js';
import { formatTimeLeft, msUntil } from '../../modules/registration/timeLeft.js';
// NAME-LIMIT-1's one home: the field stops at the same length the server refuses beyond.
import { PLAYER_NAME_MAX_LENGTH } from '../../../../shared/nameLimits.mjs';
import { BASE_PATH, SITE_MODE } from '../../modules/runtimeMarker.js';
import styles from './JoinPage.module.css';

const POLL_MS = 10 * 1000;

/** The sentence for a failed request: the server's own, or "could not reach" when none came. */
function sentenceFor(err) {
  return err?.status
    ? err.message
    : 'The server could not be reached. Check your connection and try again.';
}

export default function JoinPage() {
  const { code } = useParams();
  const [info, setInfo] = useState(null); // null while the first answer is on its way
  // { unknown: boolean, comingSoon: boolean, text: string }
  const [loadError, setLoadError] = useState(null);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [refusal, setRefusal] = useState('');
  const [now, setNow] = useState(() => Date.now());

  const load = useCallback(async () => {
    try {
      setInfo(await fetchJoinInfo(code));
      setLoadError(null);
    } catch (err) {
      setLoadError({
        unknown: err?.status === 404,
        // The read is refused only for testers-only (server/src/routes/join.js, website mode).
        comingSoon: err?.status === 403,
        text: err?.status === 404 ? 'This registration link is not valid.' : sentenceFor(err),
      });
    }
  }, [code]);

  useEffect(() => {
    load();
    const poll = setInterval(load, POLL_MS);
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearInterval(poll);
      clearInterval(tick);
    };
  }, [load]);

  const left = info ? msUntil(info.closesAt, now) : 0;
  const isOpen = info?.state === 'open' && left > 0;

  // The countdown reached zero on this device: ask the server, whose clock decides.
  useEffect(() => {
    if (info?.state === 'open' && left === 0) load();
  }, [info?.state, left, load]);

  // WEBSITE-EMBED-1 piece 4: in website mode a signed-in member joins as themselves (no name typed);
  // the server takes their website display name. Everything else about joining is unchanged.
  const member = SITE_MODE === 'website' ? (info?.member ?? null) : null;
  const membersOnlyGuest = SITE_MODE === 'website' && !member && info?.websiteAccess === 'members';

  async function handleJoin(e) {
    e.preventDefault();
    if ((!member && !name.trim()) || busy) return;
    setBusy(true);
    setRefusal('');
    try {
      const { you } = await joinRegistration(code, member ? undefined : name);
      setInfo((prev) => (prev ? { ...prev, you } : prev));
      setName('');
    } catch (err) {
      setRefusal(sentenceFor(err));
    } finally {
      setBusy(false);
      load();
    }
  }

  if (loadError?.comingSoon) return <ComingSoonNotice />;

  let body;
  if (loadError?.unknown) {
    body = <p className={styles.notice}>{loadError.text}</p>;
  } else if (!info) {
    body = <p className={styles.muted}>{loadError ? loadError.text : 'Loading…'}</p>;
  } else if (info.you) {
    body = (
      <div className={styles.success} data-testid="join-success">
        <p className={styles.successLine}>{info.you.message}</p>
        <p className={styles.muted}>Registered as {info.you.name}.</p>
      </div>
    );
  } else if (!isOpen) {
    body = <p className={styles.notice}>Registration is closed.</p>;
  } else if (info.placesLeft <= 0) {
    body = <p className={styles.notice}>This race is full.</p>;
  } else if (member) {
    body = (
      <form className={styles.form} onSubmit={handleJoin}>
        <button className={styles.join} type="submit" disabled={busy}>
          {busy ? 'Joining…' : `Join as ${member.displayName}`}
        </button>
      </form>
    );
  } else if (membersOnlyGuest) {
    // Read-only for a guest: the registration is for members. Sign-in comes back to this page.
    const returnTo = encodeURIComponent(window.location.pathname);
    body = (
      <div className={styles.form}>
        <p className={styles.muted}>This race is for Seasonal Entertainment members.</p>
        <a className={styles.join} href={`${BASE_PATH}/auth/website?returnTo=${returnTo}`}>
          Sign in through Seasonal Entertainment
        </a>
      </div>
    );
  } else {
    body = (
      <form className={styles.form} onSubmit={handleJoin}>
        <label className={styles.label} htmlFor="join-name">
          Your name
        </label>
        <input
          id="join-name"
          className={styles.input}
          type="text"
          autoComplete="nickname"
          maxLength={PLAYER_NAME_MAX_LENGTH}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (refusal) setRefusal('');
          }}
        />
        <button className={styles.join} type="submit" disabled={!name.trim() || busy}>
          {busy ? 'Joining…' : 'Join'}
        </button>
      </form>
    );
  }

  return (
    <div className={styles.screen}>
      <main className={styles.page}>
        <h1 className={styles.title}>
          {info?.eventName || 'Race registration'} <TestBadge show={info?.testRound === true} />
        </h1>
        {info && (
          <dl className={styles.facts}>
            <div>
              <dt>Track</dt>
              <dd>{info.trackName}</dd>
            </div>
            <div>
              <dt>Places left</dt>
              <dd data-testid="join-places-left">
                {info.placesLeft} of {info.capacity}
              </dd>
            </div>
            <div>
              <dt>Time left</dt>
              <dd data-testid="join-time-left">{formatTimeLeft(isOpen ? left : 0)}</dd>
            </div>
          </dl>
        )}
        {body}
        {refusal && (
          <p role="alert" className={styles.refusal} data-testid="join-refusal">
            {refusal}
          </p>
        )}
        {loadError && info && !loadError.unknown && (
          <p className={styles.muted}>{loadError.text}</p>
        )}
      </main>
      <WebsiteChat className={styles.chatButton} />
      <LegalFooter />
    </div>
  );
}
