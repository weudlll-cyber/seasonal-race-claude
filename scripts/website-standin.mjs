// ============================================================
// File:        scripts/website-standin.mjs
// Project:     RaceArena — WEBSITE-EMBED-1 piece 3a
// Created:     2026-11-11
// Description: A LOCAL STAND-IN FOR THE SEASONAL ENTERTAINMENT WEBSITE'S PROXY — for tests and for
//              the owner's look, never for an install. It is not in the image (server/Dockerfile
//              copies three named scripts and nothing else of scripts/) and it listens on 127.0.0.1
//              only.
//
//              What it does, as the real proxy does:
//                · forwards every request under the base path to a website-mode RaceArena instance,
//                  with the FULL path (nothing stripped);
//                · on <base>/auth/website ONLY, sets the identity headers and the proxy secret for
//                  the fake member picked on its own page; on every other request it REMOVES any such
//                  headers a browser sent, so a test can prove the race ignores them;
//                · answers 404 outside the base path, except its own page.
//
//              Its page (http://127.0.0.1:<port>/) offers four fake members — member, host, admin,
//              guest. Picking one remembers the choice in a cookie on the stand-in's origin and goes
//              straight to <base>/auth/website, i.e. signs in as that member.
//
//              The secret is read from the same file the race instance reads
//              (RA_WEBSITE_PROXY_SECRET_FILE); it is never printed.
//
//              PIECE 3b: it is also the website's account-changes FEED for that instance —
//              GET /api/games/race/account-changes?since=<cursor> with X-Games-Sync-Token (the
//              token from --token-file, the file the race reads as RA_WEBSITE_SYNC_TOKEN_FILE), at
//              most 500 events an answer. Its page can lock, unlock, revoke the rights of, or delete
//              each fake member, so the effect can be seen in the race.
//
//              PIECE 5b: with --site it stands in for THE WEBSITE ITSELF instead of its proxy — for
//              the installer test, behind a REAL proxy carrying the race's route file
//              (deploy/website-route.sh). It then answers GET /api/games/race/authorize by its own
//              session cookie se.sid (member, host, admin, guest; none → 401) with the identity
//              headers and WITHOUT the secret, which is the proxy's to add; picking a member sets
//              se.sid; and it forwards nothing to the race — the proxy routes /games/race/.
//
//              WEBSITE-EXTRAS-1 (7a, 7b), for the owner's look:
//                · /_standin/open-rounds asks the race's GET <base>/api/public/open-rounds (from this
//                  process, as the website's server does) and lists the rounds the way the website's
//                  home page "Featured game" box and games page would show them (title, kind, places,
//                  closes at, Join) — a marked open registration appears, an unmarked one does not;
//                · /embed/chat is a PLACEHOLDER for the website's chat page, naming the room it was
//                  asked for, so the frame the race draws on its join page and registrations is
//                  visible. It is not the website's chat and carries nothing of it.
//
//              GOING-ONLINE-PREP-1 piece 2 (the owner's decision D3 of 2026-11-13), for the owner's
//              click-through: PLACEHOLDER legal pages at the website's own paths (/info/imprint,
//              /info/privacy — the one home of those paths is client/src/modules/legal/
//              websiteLegalPages.js, imported here), so the race's legal links in website mode land
//              on a page that says where they are. They carry no legal text of the website's.
//
//              WEBSITE-CONTRACT-2 piece 3 (test rounds, the website's GAME-INTEGRATION.md §4):
//                · a fifth fake member, "Preview Tester" (a member with the website's "May test"
//                  grant for the race): X-Acting-User-Can-Test true, as for the admin; false for the
//                  others (hosting is not testing);
//                · a testers-only switch on its page, as the race's card set to "Coming soon": it
//                  changes BOTH deliveries the website makes — X-Game-Testers-Only on the sign-in's
//                  answer (member and guest alike) and `testersOnly.race` in its season feed;
//                · GET /api/public/season in the website's exact shape (its server/src/season/
//                  routes.js; `Cache-Control: public, max-age=60`), the feed the race reads server to
//                  server at RA_WEBSITE_FEED_URL's origin.
//
// Usage:
//   node scripts/website-standin.mjs --port=4790 --target=http://127.0.0.1:4791 \
//        --base=/games/race --secret-file=<path> --token-file=<path>
//   node scripts/website-standin.mjs --site --port=3800 --host=0.0.0.0 --token-file=<path>
// ============================================================

import { createServer, request as httpRequest } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { WEBSITE_LEGAL_PATHS } from '../client/src/modules/legal/websiteLegalPages.js';

const arg = (name, fallback) => {
  const hit = process.argv.slice(2).find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};

/**
 * The fake members. Fixed ids, so a second sign-in is the same member — numbers as the website's
 * account ids are (piece 5c): the sign-in header carries String(id), the feed the JSON number.
 */
export const FAKE_MEMBERS = {
  member: {
    id: '9001',
    name: 'Mia Member',
    roles: 'member',
    canHost: false,
    canTest: false,
  },
  host: {
    id: '9002',
    name: 'Hugo Host',
    roles: 'member',
    canHost: true,
    canTest: false,
  },
  admin: {
    id: '9003',
    name: 'Ada Admin',
    roles: 'member,admin',
    canHost: true,
    // The website says true for every admin (its §4).
    canTest: true,
  },
  tester: {
    id: '9004',
    name: 'Preview Tester',
    roles: 'member',
    canHost: false,
    canTest: true,
  },
  guest: null,
};

/** The website's season feed path and the embedded games it lists (its server/src/games/embedded.js). */
export const SEASON_PATH = '/api/public/season';
const EMBEDDED_SLUGS = ['bingo', 'mini-games', 'race', 'cases'];

/**
 * The season feed in the website's exact shape (its docs/GAME-INTEGRATION.md §6, "Season feed"),
 * with the race's `testersOnly` from the stand-in's switch. The season values are fixed examples.
 */
export function seasonFeed(testersOnly) {
  return {
    v: 1,
    inSeason: { season: 'autumn', token: 'AUTUMN', since: '2026-03-05T22:32:17Z' },
    halvingDays: [{ day: '2026-12-04', token: 'AUTUMN' }],
    testersOnly: Object.fromEntries(EMBEDDED_SLUGS.map((s) => [s, s === 'race' && testersOnly])),
  };
}

/** Every header the proxy owns; a browser's own copy of any of them is dropped. */
const PROXY_HEADERS = [
  'x-ra-proxy-secret',
  'x-acting-guest',
  'x-acting-user-id',
  'x-acting-user',
  'x-acting-user-roles',
  'x-acting-user-email-verified',
  'x-acting-user-can-host',
  'x-acting-user-steps',
  'x-acting-user-can-test',
  'x-game-testers-only',
];

/**
 * The identity headers for one kind of fake member; X-Game-Testers-Only on BOTH answers, the
 * member's and the guest's, as the website sends it (§4).
 */
export function identityHeaders(kind, secret, { testersOnly = false } = {}) {
  const m = FAKE_MEMBERS[kind];
  const flag = { 'x-game-testers-only': String(testersOnly) };
  if (!m) return { 'x-ra-proxy-secret': secret, 'x-acting-guest': 'true', ...flag };
  return {
    'x-ra-proxy-secret': secret,
    'x-acting-user-id': m.id,
    'x-acting-user': m.name,
    'x-acting-user-roles': m.roles,
    'x-acting-user-email-verified': 'true',
    'x-acting-user-can-host': String(m.canHost),
    'x-acting-user-can-test': String(m.canTest),
    'x-acting-user-steps': Buffer.from(JSON.stringify({})).toString('base64url'),
    ...flag,
  };
}

function picked(req) {
  const m = /(?:^|;\s*)standin_as=([a-z]+)/.exec(req.headers.cookie ?? '');
  return m && m[1] in FAKE_MEMBERS ? m[1] : 'guest';
}

/** --site: the member the website's own session cookie names, or null for none (→ 401). */
function siteSession(req) {
  const m = /(?:^|;\s*)se\.sid=([a-z]+)/.exec(req.headers.cookie ?? '');
  return m && m[1] in FAKE_MEMBERS ? m[1] : null;
}
const AUTHORIZE_PATH = '/api/games/race/authorize';

/** The feed's events, in order; the cursor is the index after the last one handed out. */
const FEED_PATH = '/api/games/race/account-changes';
const FEED_PAGE = 500;
const EVENT_TYPES = ['locked', 'unlocked', 'rights', 'deleted'];

function page(base, current, events, testersOnly) {
  const links = Object.keys(FAKE_MEMBERS)
    .map((k) => {
      const m = FAKE_MEMBERS[k];
      const label = m ? `${m.name} — ${k}` : 'A guest — not signed in';
      return `<li><a href="/_standin/as/${k}">${label}</a>${k === current ? ' (picked)' : ''}</li>`;
    })
    .join('\n');
  return `<!doctype html><meta charset="utf-8"><title>Website stand-in</title>
<h1>Seasonal Entertainment — local stand-in</h1>
<p>Pick who you are. The race then signs you in as that member.</p>
<ul>${links}</ul>
<p><a href="${base}/">Open the race</a> · <a href="/_standin/open-rounds">Open sign-ups, as the website shows them</a></p>
<h2>Account changes (the feed)</h2>
<ul>${Object.keys(FAKE_MEMBERS)
    .filter((k) => FAKE_MEMBERS[k])
    .map(
      (k) =>
        `<li>${FAKE_MEMBERS[k].name}: ` +
        EVENT_TYPES.map((t) => `<a href="/_standin/event/${t}/${k}">${t}</a>`).join(' · ') +
        '</li>'
    )
    .join('\n')}</ul>
<p>${events.length} event(s) so far.</p>
<h2>The race's card on the website</h2>
<p data-testers-only="${testersOnly}">${
    testersOnly
      ? '<strong>Coming soon</strong> — testers only. <a href="/_standin/testers-only/off">Make it public</a>'
      : '<strong>Public</strong>. <a href="/_standin/testers-only/on">Set it to Coming soon (testers only)</a>'
  }</p>
<p>Both deliveries follow it: the sign-in's X-Game-Testers-Only and <a href="${SEASON_PATH}">the season feed</a>.
The race reads the feed at most once a minute.</p>`;
}

/** Text for HTML, so a title or a room name from a request can never become markup. */
const esc = (v) =>
  String(v).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

/** GET a JSON answer from the race instance, from this process (as the website's server asks). */
function getJson(url) {
  return new Promise((resolve, reject) => {
    httpRequest(url, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (d) => (body += d));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, json: JSON.parse(body) });
        } catch {
          resolve({ status: res.statusCode, json: null });
        }
      });
    })
      .on('error', reject)
      .end();
  });
}

/** The open sign-ups, the way the website's home page and games page would list them (7a). */
function openRoundsPage(answer) {
  const rounds = answer?.json?.rounds;
  const list = Array.isArray(rounds)
    ? rounds
        .map(
          (r) =>
            `<li data-round="${esc(r.id)}"><strong>${esc(r.title)}</strong> — ${esc(r.kind)} · ` +
            `${esc(r.players)} of ${esc(r.maxPlayers ?? '∞')} signed up · closes ${esc(r.signupClosesAt)} · ` +
            `<a href="${esc(r.joinUrl)}">Join</a></li>`
        )
        .join('\n')
    : '';
  return `<!doctype html><meta charset="utf-8"><title>Open sign-ups — stand-in</title>
<h1>Open sign-ups (as the website would show them)</h1>
<p>Read from the race's <code>GET &lt;base&gt;/api/public/open-rounds</code> just now (answer ${esc(answer?.status ?? 'none')}).</p>
${Array.isArray(rounds) && rounds.length ? `<ul>${list}</ul>` : '<p>No open sign-ups.</p>'}
<p><a href="/">Back to the stand-in</a></p>`;
}

/** A placeholder for the website's chat page (7b): it names the room, so the frame is visible. */
function chatPlaceholder(room) {
  return `<!doctype html><meta charset="utf-8"><title>Chat — stand-in</title>
<body style="margin:0;font:14px system-ui;background:#1d2330;color:#e8ecf3">
<p style="padding:12px">Website chat — stand-in placeholder. Room: <strong data-room>${esc(room)}</strong></p>
</body>`;
}

/** The website's legal pages by path, with the heading each placeholder shows (piece 2, D3). */
const LEGAL_PLACEHOLDERS = new Map([
  [WEBSITE_LEGAL_PATHS.legalNotice, 'Imprint'],
  [WEBSITE_LEGAL_PATHS.privacyPolicy, 'Privacy'],
]);

/** A placeholder for one of the website's legal pages: it says which page it stands in for. */
function legalPlaceholder(title, path) {
  return `<!doctype html><meta charset="utf-8"><title>${esc(title)} — stand-in</title>
<h1 data-legal-placeholder="${esc(path)}">${esc(title)}</h1>
<p>Website legal page — stand-in placeholder for <code>${esc(path)}</code>. The real website serves
its own text here; in website mode the race links to it instead of to its own legal pages.</p>
<p><a href="/">Back to the stand-in</a></p>`;
}

/**
 * Start the stand-in. Exported so a test can run it in-process.
 * @returns {Promise<import('node:http').Server>}
 */
export function startStandin({
  port,
  target,
  base,
  secret,
  token = null,
  host = '127.0.0.1',
  site = false,
  testersOnly: initialTestersOnly = false,
}) {
  const targetUrl = site ? null : new URL(target);
  const events = [];
  // WEBSITE-CONTRACT-2: the race's card status — true is "Coming soon" (testers only).
  let testersOnly = initialTestersOnly === true;
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://standin.invalid');
    if (url.pathname === '/') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(page(base, picked(req), events, testersOnly));
    }
    // WEBSITE-CONTRACT-2: the season feed, exactly as the website serves it, in both modes.
    if (url.pathname === SEASON_PATH && req.method === 'GET') {
      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'public, max-age=60',
      });
      return res.end(JSON.stringify(seasonFeed(testersOnly)));
    }
    const switchTo = /^\/_standin\/testers-only\/(on|off)$/.exec(url.pathname);
    if (switchTo) {
      testersOnly = switchTo[1] === 'on';
      res.writeHead(303, { location: '/' });
      return res.end();
    }
    // 7b: a placeholder for the website's chat page, in both modes (it carries nothing of the chat).
    if (url.pathname === '/embed/chat') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(chatPlaceholder(url.searchParams.get('room') ?? ''));
    }
    // Piece 2 (D3): the website's legal pages, as placeholders, in both modes.
    const legalTitle = LEGAL_PLACEHOLDERS.get(url.pathname);
    if (legalTitle) {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(legalPlaceholder(legalTitle, url.pathname));
    }
    // 7a: the race's open rounds, read as the website's server reads them, shown as it would.
    if (url.pathname === '/_standin/open-rounds' && !site) {
      getJson(new URL(`${base}/api/public/open-rounds`, targetUrl))
        .then((answer) => {
          res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
          res.end(openRoundsPage(answer));
        })
        .catch(() => {
          res.writeHead(502, { 'content-type': 'text/plain' });
          res.end('The race instance is not answering.');
        });
      return;
    }
    // The feed, as the website serves it to the race (piece 3b).
    if (url.pathname === FEED_PATH && token) {
      if (req.headers['x-games-sync-token'] !== token) {
        res.writeHead(403, { 'content-type': 'text/plain' });
        return res.end('Forbidden');
      }
      // Exactly the website's answer (piece 5c; website server/src/games/embeddedRoutes.js and
      // accounts/accountChanges.js): only ^\d{1,15}$ as since (else 400); { changes: [{ id
      // (a JSON number), kind }], next (a digit string, unchanged while nothing is new) }.
      const raw = url.searchParams.get('since') ?? '0';
      if (!/^\d{1,15}$/.test(raw)) {
        res.writeHead(400, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ error: 'invalid_cursor' }));
      }
      const since = Number(raw);
      const slice = events.slice(since, since + FEED_PAGE);
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(
        JSON.stringify({
          changes: slice.map((e) => ({ id: Number(e.userId), kind: e.type })),
          next: String(since + slice.length),
        })
      );
    }
    const ev = /^\/_standin\/event\/([a-z]+)\/([a-z]+)$/.exec(url.pathname);
    if (ev && EVENT_TYPES.includes(ev[1]) && FAKE_MEMBERS[ev[2]]) {
      events.push({ type: ev[1], userId: FAKE_MEMBERS[ev[2]].id });
      res.writeHead(303, { location: '/' });
      return res.end();
    }
    const as = /^\/_standin\/as\/([a-z]+)$/.exec(url.pathname);
    if (as && as[1] in FAKE_MEMBERS) {
      // --site: the WEBSITE's session cookie, the one the route file must strip from the race.
      const cookie = site ? `se.sid=${as[1]}` : `standin_as=${as[1]}`;
      res.writeHead(303, {
        'set-cookie': `${cookie}; Path=/; HttpOnly; SameSite=Lax`,
        location: `${base}/auth/website`,
      });
      return res.end();
    }
    // --site: who is asking, for the proxy's authorize subrequest — the identity, never the secret.
    // As the website answers (piece 5c; its server/src/games/embeddedRoutes.js): without the
    // proxy's X-Original-Method it refuses (403, fail closed); otherwise always 204 — a member's
    // headers, anyone else X-Acting-Guest alone.
    if (site && url.pathname === AUTHORIZE_PATH) {
      if (!req.headers['x-original-method']) {
        res.writeHead(403, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ error: 'method_unknown' }));
      }
      const who = siteSession(req) ?? 'guest';
      const { 'x-ra-proxy-secret': _secret, ...identity } = identityHeaders(who, '', {
        testersOnly,
      });
      res.writeHead(204, identity);
      return res.end();
    }
    // --site: the race is the proxy's to reach; the website answers its own pages only.
    if (site) {
      res.writeHead(404, { 'content-type': 'text/plain' });
      return res.end('Not found (the website stand-in)');
    }
    if (url.pathname !== base && !url.pathname.startsWith(`${base}/`)) {
      res.writeHead(404, { 'content-type': 'text/plain' });
      return res.end('Not found');
    }

    const headers = { ...req.headers, host: targetUrl.host };
    for (const h of PROXY_HEADERS) delete headers[h];
    if (url.pathname === `${base}/auth/website`)
      Object.assign(headers, identityHeaders(picked(req), secret, { testersOnly }));

    const upstream = httpRequest(
      {
        hostname: targetUrl.hostname,
        port: targetUrl.port,
        method: req.method,
        path: req.url,
        headers,
      },
      (up) => {
        res.writeHead(up.statusCode ?? 502, up.headers);
        up.pipe(res);
      }
    );
    upstream.on('error', () => {
      if (!res.headersSent) res.writeHead(502, { 'content-type': 'text/plain' });
      res.end('The race instance is not answering.');
    });
    req.pipe(upstream);
  });
  return new Promise((resolve) => server.listen(port, host, () => resolve(server)));
}

// Run as a command (not when imported by a test).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(arg('port', 4790));
  const target = arg('target', 'http://127.0.0.1:4791');
  const base = arg('base', '/games/race');
  const secretFile = arg('secret-file', process.env.RA_WEBSITE_PROXY_SECRET_FILE);
  const tokenFile = arg('token-file', process.env.RA_WEBSITE_SYNC_TOKEN_FILE);
  const site = process.argv.includes('--site');
  const host = arg('host', '127.0.0.1');
  if (site) {
    // The website itself: no secret (the proxy holds it), no race to forward to.
    const token = tokenFile ? readFileSync(tokenFile, 'utf8').trim() : null;
    await startStandin({ port, base, secret: null, token, host, site: true });
    console.log(`website stand-in (the website itself) on ${host}:${port}`);
  } else if (!secretFile) {
    console.error(
      'website-standin: --secret-file=<path> is required (the race reads the same file).'
    );
    process.exitCode = 1;
  } else {
    const secret = readFileSync(secretFile, 'utf8').trim();
    const token = tokenFile ? readFileSync(tokenFile, 'utf8').trim() : null;
    await startStandin({ port, target, base, secret, token });
    console.log(`website stand-in on http://127.0.0.1:${port}/ → ${target}${base}`);
  }
}
