# RaceArena — Environment Variables

**Owns:** every environment variable RaceArena reads, what it does, and **what happens when it is
missing or wrong**. Getting it running locally is [SETUP.md](SETUP.md)'s; deploying it is
[DEPLOYMENT.md](DEPLOYMENT.md)'s; how authentication behaves is [AUTH.md](AUTH.md)'s.

**This page names variables and never their values.** Secrets have no examples here on purpose —
generate your own, and keep them out of the repository. Where a variable has a *default behaviour*
that is stated, because "what happens if I leave it out" is the question this page exists to answer.

## Where they belong

| you are… | put them in |
| --- | --- |
| running locally with Docker | `docker-compose.override.yml` — **gitignored, and it does not exist in a fresh clone.** Copy `docker-compose.override.yml.example` to create it. |
| running the server with plain `node` | your shell, a process manager, or a systemd unit |
| deploying | your host's secret store — never a committed file |

**The one that catches people:** `docker-compose.yml` says in a comment that `RA_SESSION_SECRET` and
`RA_CLIENT_ORIGIN` come from the override file. That file is gitignored, so a fresh clone does not
have it — and `docker compose up` **succeeds anyway**. What you get is a server with an ephemeral
session secret and CORS switched off, which looks like a working start and then refuses your browser.
Copy the example file first.

---

## Required to run at all

| variable | what happens if it is MISSING | what happens if it is WRONG |
| --- | --- | --- |
| `RA_SESSION_SECRET` | **In production (`NODE_ENV=production`) the server throws `SESSION_SECRET_MISSING` and does not start.** Outside production it generates a random one per process and warns — so the server runs, and **every restart logs everyone out**. | Changing it invalidates every existing session. Rotate during a maintenance window. |
| `RA_BOOTSTRAP_TOKEN` | `POST /api/auth/setup` answers **`403 setup not available`** and logs `RA_BOOTSTRAP_TOKEN not set; setup disabled`. **The first admin can never be created**, so the install cannot be signed into at all. | The same `403` and the same body. **The two cases are deliberately indistinguishable to the caller** so the endpoint cannot be used to probe whether setup is configured; the server log says which one it was. |

Once the first admin exists, unset `RA_BOOTSTRAP_TOKEN`. Setup is single-use — the marker file makes
a second attempt answer `409 setup already complete`, **and that check runs before the token check**,
so on an install that already has an admin a wrong token is never reported as such.

## Serving and origins

| variable | default | if missing or wrong |
| --- | --- | --- |
| `PORT` | `4000` | — |
| `RA_BASE_PATH` | unset — the app answers at `/`, exactly as it always has | The path the app is reached under when another site forwards to it, e.g. `/games/race` (WEBSITE-EMBED-1). The whole app — API, built client, sign-in, the join page — then answers below it and **everything outside it is a 404**; the page's `<base href>`, the client's router and API address, and the session cookie's `Path` follow it (`server/src/runtimeConfig.js`, `server/src/auth/session.js`). Must start with `/`, must not end with one, letters, digits and `/ _ ~ . -` only, no empty, `.` or `..` segment. **Set but not such a path → the server refuses to start**, naming the variable. With it set, `RA_COOKIE_NAME_MODE=host` refuses to start too: a `__Host-` cookie must have `Path=/`. Added 2026-11-11. |
| `RA_BIND_ADDRESS` | unset — listens on **every interface**, as it always has | An IP address (`127.0.0.1`, `::1`, …) the API listens on instead. **`127.0.0.1` is the recommended setting behind a reverse proxy**: the API then answers only on the machine itself. **Set but not an IP address → the server refuses to start**, naming the variable (a hostname is refused on purpose — see `server/src/bindAddress.js`). **Not inside a Docker container**: `127.0.0.1` there makes the published port unreachable; bind the published port instead. Added 2026-10-01, RELEASE-BASICS-1. |
| `RA_CLIENT_DIST` | `client/dist`, resolved relative to the server's own module — never to the working directory | If there is no build there, the server **starts anyway**, logs one line naming the path it tried, and serves the API only. `GET /` is then a 404. |
| `RA_CLIENT_ORIGIN` | unset — CORS is **off** (`origin: false`), i.e. same-origin only | Needed only for **split hosting**, where the app is served from a different origin than the API. Comma-separated for more than one. A browser on an origin not in the list is refused by CORS, which in the browser looks like the server being down rather than a configuration problem. In the same-origin model it should stay unset. |
| `RA_TRUST_PROXY` | unset — trusts **one** proxy hop when `NODE_ENV=production` and none otherwise, as it always has, and logs one startup line recommending the setting | The number of reverse-proxy hops in front of the server: **`1` behind one proxy (Caddy, nginx), `0` when clients reach the port directly.** It decides whose address the sign-in rate limiter counts (`X-Forwarded-For` is believed only from trusted hops), so trusting a hop that is not there lets a direct caller choose its own key. **Set but not a whole number → the server refuses to start**, naming the variable (`server/src/trustProxy.js`). Added 2026-10-12, AUDIT-1 A5M-07. |
| `RA_PUBLIC_ORIGIN` | derived from the `Host` header per request | The canonical self-origin for CSRF validation. Set it whenever the public address differs from what Express would derive — behind a reverse proxy, most often. Wrong value: mutating requests are rejected as cross-origin. |
| `RA_SOURCE_URL` | unset — the "Source code" link on the start screen points at the upstream repository at the commit the client was built from (the repository root when the build names no commit) | Where the **"Source code"** link points: the full address of the source code THIS install runs. **An operator running a modified copy must set it to their own source** (the game is AGPL-3.0-or-later). Read per request by `GET /api/settings/legal-pages`, which hands it to the client (`server/src/sourceUrl.js`). **Set but not an absolute http(s) address → the server refuses to start**, naming the variable. Added 2026-10-18, LEGAL-PAGES-1. |

## Cookies and CSRF

| variable | accepted | default | notes |
| --- | --- | --- | --- |
| `NODE_ENV` | `production`, `test`, anything | unset | `production` turns on trust-proxy (one hop) while `RA_TRUST_PROXY` is unset, and is what the three `auto` settings below key off. |
| `RA_COOKIE_SECURE` | `true`, `false`, `auto` | follows `NODE_ENV=production` | Marks the session cookie `Secure`. `auto` delegates to Express's trust-proxy logic. Set it explicitly when a terminating proxy means `NODE_ENV` does not tell the truth about HTTPS. |
| `RA_COOKIE_NAME_MODE` | `auto`, `host`, `legacy` | `auto` | `auto` uses the `__Host-` cookie prefix only when `Secure` is guaranteed — under `RA_BASE_PATH` the `__Secure-` prefix instead, because `__Host-` requires `Path=/`. **`host` THROWS at startup (`COOKIE_NAME_MODE_INVALID`) unless `RA_COOKIE_SECURE=true`** — one of the variables that can stop the server from booting (the others say so in their rows). |
| `RA_CSRF_STRICT` | `true`, `false`, `auto` | follows `NODE_ENV=production` | Rejects mutating requests with no `Origin` header. Wrong value: either mutations from real browsers are refused, or the protection is off. |

## Storage

| variable | default | notes |
| --- | --- | --- |
| `RA_DATA_DIR` | `server/data`, resolved relative to the server's own module | The whole runtime store. **It holds your accounts as well as the seeded content** — see the warning below. |
| `RA_USERS_DB` | `users.json` inside the data root | The account store. |
| `RA_SESSION_DB` | `sessions.sqlite` inside the data root | The session store. In-memory under test. A damaged file is moved aside and a fresh one started (see [AUTH.md](AUTH.md)). |
| `RA_RACES_DB` | `races.sqlite` inside the data root | The race store. For test isolation; `npm run backup` refuses when it points outside the data root. |
| `RA_RACES_WAL` | unset — **off**: the rollback journal, as it always was | `1` or `true` runs the race store in WAL (write-ahead log) mode, so a save is no longer blocked while a backup reads the database (AUDIT-1 A10-02: about 7 s and a failed save without it). WAL keeps `races.sqlite-wal` and `-shm` beside the file while the server runs — **do not use it with the data folder in a synced folder** such as OneDrive. `npm run backup` reads through the WAL and works in both modes. Turning it off again switches the file back at the next start. `0`/`false` = off. **Anything else → the server refuses to start**, naming the variable. Added 2026-10-12. |

**Your accounts live beside the seeded records.** `users.json`, `sessions.sqlite` and
`setup-complete.json` sit in the same directory as the tracks, backgrounds, brands and player groups.
**Deleting that directory to get clean defaults deletes every account with it.** You do not need to:
shipped records are redelivered by version, not by wiping the store. Mount the data root as a volume
so a container rebuild does not take it with it.

## Rate limits — tune only if you have a reason

| variable | default |
| --- | --- |
| `RA_LOGIN_RL_WINDOW_MS` | 15 minutes |
| `RA_LOGIN_RL_MAX` | 10 attempts per window |
| `RA_SETUP_RL_WINDOW_MS` | 1 hour |
| `RA_SETUP_RL_MAX` | 10 attempts per window |

Raising these weakens brute-force protection on the two endpoints that most need it. Non-numeric
values become `NaN` and the limiter's behaviour is then undefined — set a number or leave it alone.

The join link's limiter (`POST /api/join/<code>`, REGISTRATION-1) has no setting: 60 attempts a
minute per address, generous because every phone at a venue may share one address
(`server/src/auth/rateLimit.js`).

## Integrations — optional

| variable | when unset | when set |
| --- | --- | --- |
| `RA_INTEGRATION_KEY` | **off**: `POST /api/integrations/registrations/<code>/entries` answers `404`, exactly like a path that does not exist. The game is complete without it. | An external site with its own signed-in players may add a player to an open registration, sending `Authorization: Bearer <this value>`. Use a long random value (32 characters or more), keep it secret like a password, and change it by setting a new value and restarting. Read per request; compared in constant time. What it allows and how to call it: [INTEGRATIONS.md](INTEGRATIONS.md). Added 2026-10-21, REGISTRATION-1. |

## Website mode — optional (WEBSITE-EMBED-1)

RaceArena inside the Seasonal Entertainment website: the website owns the accounts, and its proxy
forwards to this install under a base path (`RA_BASE_PATH`, above). **Every setting here is off
unless `RA_MODE=website`**; how sign-in then works is [AUTH.md](AUTH.md) §10.

| variable | default | notes |
| --- | --- | --- |
| `RA_MODE` | `standalone` — everything as it always was | `website` turns website mode on. **Any other value → the server refuses to start**, naming the variable. |
| `RA_WEBSITE_PROXY_SECRET_FILE` | — | The path of a file (mode 0600) holding the secret the website proxy sends in `X-Ra-Proxy-Secret`. Read once at start; only its digest is kept; never logged. **In website mode, unset, unreadable or empty → the server refuses to start**, naming the file, never the secret. |
| `RA_WEBSITE_TRUSTED_PROXIES` | — | The network(s) the website proxy connects from, comma-separated (`172.18.0.0/16`, `127.0.0.1`): in Docker, the compose network the proxy's connections arrive from. The TCP peer is checked, not `X-Forwarded-For`. **In website mode, empty or holding anything that is not an address or a CIDR network → the server refuses to start.** |
| `RA_WEBSITE_TEAM` | `Seasonal Entertainment` | The team every website director and admin lands in (OWNER-2); founded on the first such sign-in if it does not exist. |
| `RA_WEBSITE_FEED_URL` | — | The website's address for its account-changes feed (OWNER-3), e.g. `http://site:3800`; the race asks `<it>/api/games/race/account-changes`, and the season feed at its ORIGIN, `<origin>/api/public/season`, at most once a minute (test rounds' testers-only flag, WEBSITE-CONTRACT-2). **Required in website mode** — without it a deleted member's name would stay in open registrations — **unset or not http(s) → the server refuses to start.** |
| `RA_WEBSITE_SYNC_TOKEN_FILE` | — | A root-only file holding the token the race sends in `X-Games-Sync-Token`. Read once at start; never logged. **Required in website mode; unreadable or empty → the server refuses to start.** |
| `RA_WEBSITE_FEED_INTERVAL_MS` | `60000` | How often the race asks the feed, 15000–120000; a full page (500 events) is followed at once, never more than once a second. On errors the wait doubles per failure, up to ten minutes. **Outside the range → the server refuses to start.** |

## Build identity — optional, and only affects a status line

`RA_BUILD_COMMIT`, `RA_BUILD_BRANCH`, `RA_BUILD_DIRTY` supply what `GET /api/health` reports as the
running build. With none of them set it reports `unknown` **and the reason why**, which is correct but
not useful; it never guesses.

## The client's address, at INSTALL time

**`RA_PUBLIC_ORIGIN` is the address this install is reached at**, and it is the only place it is
written down. Set it with:

```sh
npm run configure          # asks, and refuses to finish without an answer
```

It is read when the server **starts**, not when the client is built, and the server hands it to the
browser by injecting one line into the `index.html` it serves. **The built client contains no
address**, so one build can be installed anywhere; changing the address is a restart, never a
rebuild. The same value is also folded into the CORS allow-list, so the client and the server cannot
disagree about where this install is.

- **Unset** → the client talks to `http://localhost:4000`, which is what it has always done. That is
  the dev machine, and it is a legitimate state.
- **Set but malformed** → **the server refuses to start**, naming what is wrong. A deployed instance
  falling back to `localhost` would serve every visitor a bundle pointing at their own machine.

`VITE_API_URL` still exists and is **build-time**, but it is now for HARNESSES only — the e2e suite
and `scripts/viewer-invariants.mjs` build a throwaway client against a random port with it. **Do not
set it for a deployment**: it bakes an address into the artefact, which is the thing
`RA_PUBLIC_ORIGIN` replaced. `node scripts/audit-bundle-address.mjs` fails a build that carries one.

## Test-only

`NODE_ENV=test` and `VITEST` switch the session store to in-memory and relax the rate limiters. They
are set by the test harness. Do not set them on a running install.

## Tooling — not the server

These affect scripts in `scripts/`, never the running application: `RA_SCRATCH_DIR` (where
measurements write, kept off the synced tree), `RA_RECOVERY_PASSWORD` (`recover-admin.mjs`), `RA_BACKUP_DIR` (where `npm run backup` writes and where
`npm run status` looks for the newest backup — see [DEPLOYMENT.md](DEPLOYMENT.md); the one exception to this heading: the server reads it too, only to show the newest backup in the admin status box, and without it the box says the backup is not visible from the app),
`RA_EXPORT_VERBOSE` (`data-export.mjs`), and `CI`, `BASE_SHA`, `HEAD_SHA` (set by the CI runner).
