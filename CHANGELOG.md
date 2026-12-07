# Changelog

**Owns:** what a person running or using RaceArena gets in each version, and what is built but not
yet merged. How each piece was built and measured is in [docs/BACKLOG.md](docs/BACKLOG.md) PART TWO
and in the merge commits on `master`; this page points there and does not repeat it.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), newest first. Entries
describe what an operator or a race director notices, not how it was done.

## [Unreleased]

Nothing below is in 1.0.0. An entry marked *on `master`* is merged and ships with the next version.
An entry that names a branch is **built there and NOT merged**, and should not be relied on until it
is.

### Added

- **The backups copied off the server, encrypted (VPS install).** `sudo racearena backup-copy setup`,
  run once on the server, connects a OneDrive, makes an encryption password that is shown once on
  your terminal, and from then on copies every backup there and keeps 14 days.
  `racearena backup-copy status` shows the newest copy and its age, and `racearena status` fails when
  it is more than 2 days old. Nothing changes until the setup is run. *(branch
  `feat/going-online-prep`)*

- **Website mode: the website's legal pages.** When RaceArena runs under the Seasonal Entertainment
  website, the "Legal notice" and "Privacy policy" links on the sign-in screen, the setup screen and
  the join page always show and open the website's own pages (`/info/imprint`, `/info/privacy`);
  the race's own `/legal-notice` and `/privacy` send the visitor there. Standalone RaceArena keeps
  its own legal pages exactly as before. *(branch `feat/going-online-prep`)*

- **A security contact e-mail.** [SECURITY.md](SECURITY.md) names `stentertainmentadmin@gmail.com`
  for reporting a security problem; GitHub's private vulnerability reporting stays the second
  channel. *(branch `feat/going-online-prep`)*

- **Website mode: open registrations on the website.** When RaceArena runs under the Seasonal
  Entertainment website, a registration that is open and marked *Show on the website* (a checkbox on
  the create form, on by default, and on an open registration) appears on the website's home and
  games page, through the website's open-rounds interface. It shows no player name, entry, team or
  internal id. Standalone RaceArena is unchanged. *(on `master`, 2026-11-13)*
- **Website mode: the website's chat.** On the join page and the director's registrations, a *Chat*
  button opens the website's chat in a side panel at the window's right edge. It is never on the race
  screen, the start ceremony, the result screen or the full-screen QR code. Standalone RaceArena,
  and its content security policy, are unchanged. *(on `master`, 2026-11-13)*
- **Player registration** — a second way to fill a race. On the Setup screen's *Players* tab,
  *Player registration* chooses a track, how long registration stays open (1 minute to 7 days, or a
  date and time up to 30 days ahead, with the closing time said in plain words under the field) and
  an optional event name. The players register themselves on their phones through a link or its QR
  code (copy it as a picture, download it as a PNG, or show it full screen for a projector): no account,
  their own name, "You're in! You are number N of M.", never more players than the track has places,
  the same name twice refused, one name per phone. The director sees the names arrive, removes one,
  closes early or extends; when it is closed, *Use these players* puts the names into the Players
  tab and the race starts as usual. The director's registrations are numbered cards, open ones first,
  and a reload during a registration comes back to it. Names are kept until the director deletes
  the registration.
  An external site with its own signed-in players can add them through a documented interface when
  the operator sets `RA_INTEGRATION_KEY` (docs/INTEGRATIONS.md); without it nothing changes.
  *(on `master`, 2026-10-21)*
- Player registration names the race and remembers it: a race run with a registration's players
  carries the event name of the brand profile and of the registration together (*Summer Fair –
  Round 1*; still editable under *Settings*), on the race screen, the ceremony card and the result
  screen, which now shows the race's own event name; and the registration's card says *Raced* and
  when. Every date and time the game shows has one form, "Thu 22 Oct 2026, 23:54" (English,
  24-hour, no seconds), whatever language the browser is set to — the registration cards, the Dev Screen's race history
  and status box, the track editor's draft prompt; only the browser's own date picker under
  *Until…* keeps the browser's language. *(on `master`, 2026-10-23, `42d152ca`)*
- A country-neutral privacy-policy template on the Dev Screen (*Accounts and system*, *Legal pages*):
  an "Insert template" button under the privacy-policy field, like the legal notice's — it fills an
  empty field, asks before replacing text, and saves nothing by itself. The template is written from
  what this application actually stores; the operator fills in the bracketed parts and checks which
  details apply where they operate. *(on `master`, 2026-10-18)*
- When the venue's connection to the server drops: a short note in the race screen's standings
  column, "Server not reachable — results are kept and sent later" (in the drawer in fullscreen);
  once the server is back, the red banner clears and the waiting result is sent by themselves within
  about ten seconds, with nothing clicked; and a track picture that could not load during the
  outage comes back without a reload. An outage that begins mid-race is still noticed when the race
  ends. *(on `master`, 2026-10-18)*
- A "Source code" link in a slim bar along the bottom of the sign-in screen and the setup screen,
  visible without scrolling, pointing at the source of the
  running version; an operator who runs a modified copy points it at their own source with the
  server setting `RA_SOURCE_URL`. Beside it, "Legal notice" and "Privacy policy" — two pages anyone
  can open without signing in — once an admin has filled them in on the Dev Screen (*Accounts and
  system*, *Legal pages*), where an "Insert template" button offers a country-neutral legal-notice
  template to edit. The texts are stored on the server and travel with its backups.
  *(on `master`, 2026-10-18)*
- A more compact setup screen on desktop windows: less vertical spacing, so the Players, Track and
  Settings tabs each fit a window about 900 px high without scrolling, the bottom card with
  "Start Race" fully visible. Nothing removed; phones and tablets unchanged. *(on `master`, 2026-10-18)*
- Pause and resume a running race: a Pause/Resume button under Cancel Race on the race screen, and
  the Space key, in the countdown and during the race. While paused everything stands still — the
  racers, the camera, the effects and the race clock — under a large "PAUSED"; resuming continues the
  same race, with the same result as if it had never paused, and the paused time is not counted in
  the race's time. Not available once the last racer is home. *(on `master`, 2026-10-13)*
- One-command install on a single rented server: one `install.sh` asks for the domain, an e-mail
  address and the first admin, then installs Docker, a firewall that lets in only SSH, HTTP and
  HTTPS, and automatic security updates. *(on `master`, 2026-11-11)*
- HTTPS by default on that install: Caddy runs in front of the app and obtains and renews the
  certificate by itself; only Caddy is reachable from outside. *(on `master`, 2026-11-11)*
- The `racearena` helper command on that install: `status`, `logs`, `backup`, `restore`, `update`,
  `rollback` and `version`; an update takes a backup first and goes back by itself if the new
  version is not healthy within two minutes. *(on `master`, 2026-11-11)*
- A daily backup with the last 14 days kept, and a status check every 10 minutes that alerts by
  e-mail or in the system journal. *(on `master`, 2026-11-11)*
- fail2ban on that install: five failed SSH sign-ins within ten minutes ban the address for an hour.
  *(on `master`, 2026-11-11)*
- `racearena harden-ssh`: switches off SSH passwords and root sign-in, but only after it has seen
  the named user sign in with a key from a second session; it refuses otherwise.
  *(on `master`, 2026-11-11)*
- On that install the app trusts exactly one proxy, Caddy (`RA_TRUST_PROXY=1`), and keeps its race
  history in write-ahead-log mode (`RA_RACES_WAL=1`), so a backup no longer holds up a race being
  saved. *(on `master`, 2026-11-11)*
- `racearena uninstall`: a final backup first, the domain typed to confirm; the data and backups are
  kept unless `--purge-data`, which asks a second time. *(on `master`, 2026-11-11)*
- `HEAD /api/health` answers like `GET` (`200` with no body) instead of `401`, so an uptime checker
  that sends `HEAD` sees a healthy server as healthy. *(on `master`, 2026-10-18)*
- `/api/health` answers `503`, status `error`, when the account store (`users.json`) cannot be read, so
  a server nobody can sign in to no longer reports itself healthy; the healthy answer is unchanged
  (audit finding A10-05). *(on `master`, 2026-10-12)*
- A damaged session file no longer stops the server: it is renamed `sessions.sqlite.damaged-<time>`, a
  fresh one is started, one log line says so, and everyone signs in again (audit finding A10-07).
  *(on `master`, 2026-10-12)*
- `RA_RACES_WAL=1`: the race history database in write-ahead-log mode, so saving a race is no longer
  held up (about 7 s, then a failure) while a backup reads it. Off by default; backups and restores
  work in both modes (audit finding A10-02). *(on `master`, 2026-10-12)*
- A new track no longer carries the unused `defaultWinners` field; the built-in tracks and tracks
  already stored keep theirs (audit finding A2-14). *(on `master`, 2026-10-12)*
- An admin-only status box at the top of the Dev Screen's "Accounts and system" chapter: the build,
  the newest backup, the overall status, and whether a newer release exists on GitHub (checked by
  the server at most once a day; "unknown" when the check fails). *(on `master`, 2026-10-12)*

### Changed

- The automatic browser check runs on GitHub's current Ubuntu (26.04) again, with Playwright 1.65.0;
  it had been held on Ubuntu 24.04 since 2026-11-12, when the older Playwright could not run its
  browser there. Nothing in the game changes. *(on `master`, 2026-11-13)*
- Every button, menu, slider and field in the app is drawn in the app's own dark look; none is left
  as the browser draws it. Menus open their list dark, with a visible arrow. Checkboxes, radio
  buttons, colour pickers and the inside of the browser's own pickers stay as the browser draws them.
  *(on `master`, 2026-11-13)*
- The admin-only distribution diagnostics page moved from `/diagnose-verteilung` to
  `/diagnose-distribution`; the old address no longer opens it. *(on `master`, 2026-11-13)*
- The result screen fits a phone held sideways: when the window is too short for the results card,
  the card is held to the window with its title at the top, and what does not fit scrolls inside the
  card. On a window 500 px high or less the card is compact: the title, the brand logo (smaller) and
  the whole podium stay in view and only the Final Rankings list scrolls. Where the card already
  fits, the result screen is unchanged. *(on `master`, 2026-10-18)*
- The race screen's own fullscreen (its fullscreen button) now uses the whole screen: the race
  picture is as large as the screen allows, centred, with black around it, and the standings column
  is hidden off the right edge — move the mouse to the right edge to slide it in over the picture
  (on a touch screen, tap the right edge; tap elsewhere to close it). Outside that fullscreen, and in
  the browser's own fullscreen (F11), the race screen is unchanged. *(on `master`, 2026-10-18)*
- A source install (the plain-Node path) needs Node 22 or newer; it said 20, which no longer
  receives security fixes. The Docker image already runs Node 24. *(on `master`, 2026-10-12)*
- The Dev Screen is easier to read and to use with a screen reader: the active view toggle and the
  reset buttons have enough contrast, and every number field in the first chapter and both Track
  Editor dropdowns carry their label. The setup screen fits a 390 px phone; the three "cannot delete
  a default" messages are in English; five Dev Screen help texts now match what ships.
  *(on `master`, 2026-10-12)*
- The Dev Screen works on a phone and a tablet. Below 900 px the sidebar becomes a top bar with a
  Menu button holding the view switch, the chapters, Back to Setup and Log out; the chapter shows
  in one column, wide tables scroll inside their own box, and buttons and fields are big enough for
  a finger. Below 1280 px nothing in a chapter is cut off at the right any more — the Player groups
  cards included. At 1280 px and wider the screen looks as before. *(on `master`, 2026-10-13)*
- The Dev Screen's *Backup and reset* texts say what they really cover: the export, import and
  reset act only on the settings stored in that browser; tracks, racers, player groups and brands
  live on the server and are backed up with `npm run backup` (or `racearena backup` on the VPS
  install), as the operator guide's *Backups* section describes. They used to claim the browser
  file held tracks, racers, groups and branding, and that a reset restored built-in tracks and
  racers. Text only. *(on `master`, 2026-10-13)*
- The brand logo in the corner of the race picture is sized to the picture: on a phone it is
  proportionally smaller instead of covering about a third of the race, and on a desktop window it
  is exactly as large as before. The brand's logo size setting is still the logo's size on a
  desktop and now also its upper limit, and its info text in the Dev Screen says so. The logo on
  the result screen (hidden on a phone) and the large logo on the opening brand card (already
  sized to the picture) were checked and are unchanged. *(on `master`, 2026-10-13)*

### Security

- **The browser app's router and a build tool updated for security advisories (2026-12-07).**
  - React Router 7.18.2 → 7.18.7, which the app runs in production. It fixes GHSA-2rq8-3rm6-2w8f,
    GHSA-qhgm-jj2j-75wj and GHSA-x8j4-g9rr-8j87 (high), and GHSA-mjj8-rxh9-q8f5,
    GHSA-7m2v-44vx-v55w and GHSA-8wpx-2pj4-ggvx (moderate).
  - cross-spawn 7.0.6 → 7.1.2, a development tool only, reached through ESLint 10.14.0 → 10.16.0. It
    fixes GHSA-ghv9-86vm-4v8m (critical), and GHSA-m6qr-m48x-3xhh and GHSA-w3gc-668g-rf8f (high).
  - Only `client/package-lock.json` changed, within the existing version ranges. Nothing an operator
    or a race director sees changes.
  - Still open (moderate, development tools only): minimatch GHSA-g3hv-75wg-m249 and
    GHSA-c859-jr93-m5j4. The fix needs minimatch 11, which the client's `overrides` entry
    (`^10.2.5`) does not allow. *(on `master`, 2026-12-07)*
- `RA_TRUST_PROXY`: the number of reverse proxies the server trusts for the visitor's address
  (audit finding A5M-07). Left unset, nothing changes and the server says once at start that it
  should be set. *(on `master`, 2026-10-12)*
- Every new password needs at least 10 characters — at first-admin setup, on an account an admin
  creates or resets, on your own, and in the recovery tool (audit finding A5M-15). Passwords set
  before keep signing in until they are changed. *(on `master`, 2026-10-12)*
- Tracks, racers, brands and player groups accept only the fields the app itself sends, and numbers
  within bounds at least as wide as the editors; anything else is refused with a message naming it.
  Re-saving a record you already have is never refused (audit finding A5M-13).
  *(on `master`, 2026-10-12)*
- A Content-Security-Policy on every page the server serves: scripts only from the server itself,
  no inline or `eval` scripts, no framing by other sites. A plain-HTTP install on a local network
  keeps working. *(on `master`, 2026-10-12)*
- The data and backup folders on a single-server install are private to the app's own account
  (audit finding A5M-06), also after a restore. *(on `master`, 2026-11-11)*
- `SECURITY.md`: how to report a security problem privately (GitHub's "Report a vulnerability"),
  what is in scope, and that only the newest release receives fixes. *(on `master`, 2026-10-12)*
- The development build tool (Vite) updated to 8.3.5, closing a high-severity advisory in the
  editor launcher it carries (GHSA-587h-7wmj-h5pm) and four lesser ones. Developer machines only:
  the launcher is used by the development server, never by an installed RaceArena.
  *(on `master`, 2026-10-22)*
- Two server libraries updated within their ranges, each closing a high-severity denial-of-service
  advisory: body-parser 2.4.0 (a compressed request with trailing bytes, GHSA-27r3-jxmh-p828) and
  multer 2.5.0 (an upload left pending by its file filter, GHSA-q7qp-rjg7-q26m); ip-address and qs
  moved with them, closing two moderate ones. The code-checking tool's validation library zod is
  updated to 4.6.7 (GHSA-mrhx-c7xc-m3w5); developer machines only, never part of an installed
  RaceArena. *(on `master`, 2026-11-11)*

## [1.0.0] — not yet tagged

This version is the state of `master` as of 2026-10-09 (commit `290e6db3`); no `v1.0.0` tag exists
yet.

### Added

- A browser-based race presentation: pick the racers, choose a track, start, and watch the race
  unfold on a canvas with a TV-style camera that follows battles, lead changes and comebacks.
- Ten built-in tracks, open and closed, with laps on closed tracks and up to three layered animated
  track effects (rain, stars, bubbles, fireflies, dust, mud, wave).
- Built-in sprite racer types, and a racer editor for making new ones.
- A track editor: draw a track over a background image, edit its centre line and boundaries, undo
  and redo, and test-race it.
- Fair races by design: every racer is identical, and the race plan, the chase from behind and the
  leader brake keep the finish open without favouring anyone ([docs/FAIRNESS.md](docs/FAIRNESS.md)).
- A "Race Action" choice of quiet, medium or wild for each race; the chosen stage is stored with the
  race.
- A race opening on the event brand and then the track, a countdown, live standings, a minimap with
  the leader, and name labels that stay readable.
- A camera ending: the run-in to the line, a photo-finish frame on the leading pair, a podium
  build-up and a winner card; a click ends a beat early, and an auto-advance switch decides whether
  the results follow by themselves.
- Event branding profiles with logos, shown in the race opening.
- Player groups: save groups of player names and race several groups together; a group that does
  not fit the field is refused whole, and a race starts with exactly the number of racers chosen.
- Accounts: sign-in is required for everything; two roles, `operator` and `admin`; an admin manages
  the race directors in the Dev Screen; everyone can change their own password.
- Teams: every account belongs to a team, and each team sees only its own stored races.
- Race history on the server: every finished race is stored with its roster, finishing order and
  the settings it ran under, kept on the device first and sent when the server can be reached.
- A short key for every stored race; typing or pasting it repeats exactly the same race.
- "Verify race" for admins in Race History: the server re-runs a stored race from its own record and
  compares the result.
- A period evaluation: a points table by player name over a chosen period, with Quick Tests left
  out and the points rule stored on the server.
- The Dev Screen, arranged in chapters with an info text for every control: race defaults, camera,
  look and labels, tracks, racers, brands and groups, history and evaluation, diagnostics, and
  accounts.
- A test-aids switch for the whole installation, stored on the server and OFF on a new install,
  which hides every developer display and Quick Test until an admin turns it on.
- One server serves both the app and the API on one port, and the same build can be installed at
  any address: the address is given when the install starts, not when it is built.
- `npm run configure`, which generates an install's secrets and address into its own override file.
- `npm run backup` and `node scripts/backup.mjs --restore`: one archive of all the data, taken while
  the server runs, with a SHA-256 checksum file beside it; a restore has been performed end to end.
- `npm run status`: checks that the API answers, that there is free disk and a writable data folder,
  and that the newest backup is recent and matches its checksum; it exits non-zero for a scheduler.
- A migration runner that applies each data migration once and records it.
- A local `recover-admin` command for an install whose admins are all locked out.
- A Docker image that builds the app itself, runs on its own with no mounts and reports its health;
  the shipped compose file restarts it when it stops unexpectedly.
- A tested example for running behind an HTTPS reverse proxy (Caddy), and a written install,
  update and rollback procedure, followed literally on a throwaway install
  ([docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)).
- `RA_DATA_DIR`, `RA_BACKUP_DIR` and `RA_BIND_ADDRESS` settings, so the data lives outside the
  program folder and the server can listen on this machine only.
- `/api/health` names the build that is running.

### Changed

- The finish, the ending and the camera were reworked many times before this version; what ships is
  the camera accepted by the owner on 2026-10-02 and the race accepted with the chase on
  2026-09-23.
- A normal race gets a real seed, so every stored race can be repeated.
- Large fields draw more cheaply, with fewer dropped frames at 80 racers.
- Verifying a stored race no longer holds up the rest of the server, and only one runs at a time.
- The period evaluation reads only what it needs, so it stays fast and small with many stored races.
- Track backups inside the data folder keep the newest 20 copies of each track and remove older
  ones.
- The shipped compose file rotates its log at 10 MB, five files.
- The font is shipped with the app instead of loaded from Google Fonts.
- The container runs as an unprivileged user, on Node 24, with a base image pinned by digest.

### Fixed

- First-admin setup failed on every fresh install because the setup token was sent in the wrong
  place; it now succeeds.
- An unexpected error in a server route is answered instead of stopping the server.
- The identifier the browser gives a race is scoped to its team.
- Connection errors that happened while a race was being verified are gone.
- `docker stop` now ends the server cleanly: requests in flight finish and it exits normally,
  instead of being killed.
- A backup taken while races were being saved no longer fails.
- Every built-in track finishes with the whole field.
- A race starts with exactly the number of racers chosen.
- The race history list no longer hides a race this device holds without saying so, and a filter
  that hides races says so.

### Security

These are the fixes of the release audit (AUDIT-1), merged as `980b13d4`; the full list with
evidence is in [reports/release/AUDIT-1.md](reports/release/AUDIT-1.md), section A5.

- **Critical, closed:** before the fix, writing part of an address in capitals (`/API/users` instead
  of `/api/users`) slipped past sign-in, the admin check and the cross-site check, so anyone who
  could reach the server could create an administrator account without signing in. All three checks
  now judge the address the way the server routes it.
- Two crafted inputs that could tie the server up before sign-in (a long `Origin` header, a long
  page address) are now handled in constant time.
- Image uploads accept one file part and no extra fields, so an upload cannot grow memory without
  bound.
- Backup archives, their checksum files and restored files are readable by their owner only.
- Errors are answered as short JSON without stack traces, even when `NODE_ENV` is not set.
- Deleting a brand, racer or track removes stored files only when their names are safe, so a
  crafted record cannot delete an unrelated file.
- Verifying a stored race is bounded to one minute and a fixed amount of memory.
- A stored race whose fields have the wrong types is refused instead of being stored or failing
  forever.
- The image installs exactly the dependency versions in its lockfile.
- Dependencies with known advisories were updated within their ranges; `npm audit` is clean for the
  server and the client.
- The CI workflows use actions pinned to exact commits.
- The image moved off Node 20, which reached end of life, to Node 24, and npm is removed from the
  running image; the image scan went from 89 findings to 1.

Earlier security work in this version:

- No default setup token ships with the compose file; a fresh install cannot be opened until its own
  token is generated.
- Sign-in, setup and password changes are rate-limited; passwords are stored as bcrypt hashes; a
  password change ends the other sessions of that account.
- Every change request must come from the install's own address (an origin check).
- The server warns at start when sign-in would travel unencrypted.
- The image carries no data and no credentials from the machine it was built on.

### Removed

- The number-of-winners setting: the podium is three places everywhere. Old races keep the winners
  they were stored with.
- The separate auto-advance delay: the camera ending's length decides how long the finish stands.
- The racer number badge and the shuffle button on the setup screen.
- The build-time API address (`VITE_API_URL`); a build that carries one is refused by the bundle
  check.
