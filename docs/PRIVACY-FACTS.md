# RaceArena — privacy facts

**Owns:** the facts about personal data in a RaceArena installation — what is stored, where, for how
long, who can read it, what is logged and what leaves the machine — for someone who must answer
privacy questions about an install.

**This is a technical inventory, not legal advice.** Whether an installation's use of this data is
lawful, and what its operator must tell the people whose names are entered, is for the operator to
decide.

**Source.** The measured inventory of the release audit,
[AUDIT-1/A12-privacy.md](../reports/release/AUDIT-1/A12-privacy.md), and its sections A11 and A12 in
[AUDIT-1.md](../reports/release/AUDIT-1.md), established by reading every place the server writes into
its data folder, every value it puts into a session, and every line it logs. **Stated against `master`
at `290e6db3` (2026-10-09).** One fact below was found in the client code while writing this page and
is marked as such. Where this page and the code disagree, the code is right.

## In short

- **Whose data:** the race directors who have accounts, and the **players whose names are typed into
  races and player groups**, or that players register themselves through a registration's public
  link (since 2026-10-21, REGISTRATION-1 — kept until the director deletes the registration).
  Players have no account and never sign in.
- **Where:** in one data folder on the server, and in the browser of each person who uses the app.
- **Nothing goes to any third party** — no analytics, no external fonts or scripts. The server's one
  outbound call is the admin status box's release check: it asks GitHub's public API for the
  project's release tags, at most once a day, carrying nothing from the installation (see below).
- ★ **Player names in stored races are kept forever, and there is no way in the app to remove them** —
  except a race of a TEST ROUND in website mode: an admin may delete a test round and the races started from it
  (the one exception, decided by the owner on 2026-12-07 (WEBSITE-CONTRACT-2)). A real race cannot be deleted.
- ★ **Backups contain everything, including the password hashes, and nothing deletes old backups**
  (except on the VPS install, see below).

## What is stored, where, for how long, and who can read it

| data | personal data in it | where | kept for | who can read it |
| --- | --- | --- | --- | --- |
| user accounts | user name, team, role, a bcrypt password hash, a session counter | `users.json` in the data folder, owner-only file | until an admin deletes the account | admins, through the account management; whoever can read the data folder on the host |
| sessions | the user id and the session counter only — **no IP address, no browser details** | `sessions.sqlite` in the data folder; a damaged one is renamed `sessions.sqlite.damaged-<time>` and kept until removed by hand | 30 days, removed when they expire (not in a renamed damaged file) | the host account |
| session cookie | an opaque session id | the visitor's browser (`ra.sid`, or `__Host-ra.sid` over HTTPS — `__Secure-ra.sid`, scoped to the base path, when the game runs under one); not readable by page scripts | 30 days | that browser |
| stored races | **player names** (the roster), finishing order and times, the team that ran the race (not the user name); in website mode, beside the race and not part of it, which racer was which website member (their website id, WEBSITE-EMBED-1 piece 6) — so a member deleted on the website is shown as "Deleted player" | `races.sqlite` in the data folder | **forever** — the database refuses changes to a stored race, and no route deletes one; the one exception is a race of a TEST ROUND in website mode, which an admin may delete with its test round (the owner's decision of 2026-12-07, WEBSITE-CONTRACT-2) | every signed-in user of that team |
| race history in the browser | player names, results, seed | the browser's local storage (`racearena:raceHistory`) | until that browser's storage is cleared | that browser |
| last signed-in user *(found in the client code for this page; not in the audit's table)* | the user name and role | the browser's local storage (`racearena:lastUser`), written by `client/src/contexts/AuthContext.jsx` | removed at sign-out and when the server says the session is gone | that browser |
| player registrations *(added 2026-10-21, REGISTRATION-1)* | **the names players register with** through a registration's public link (or an integrated site, which also sends its own id for the player; in website mode a member's website display name and website id, WEBSITE-EMBED-1 — a member deleted on the website is removed from every open registration at once); the event name, the track, the deadline, the team and the user name of the director who opened it | `registrations.sqlite` in the data folder | **until the director deletes the registration** — closing it does not delete the names; deleting it deletes every name in it | the director's team, signed in. A player sees only their own name and number, and nobody else's, without signing in |
| registration device cookie *(added 2026-10-21, REGISTRATION-1)* | an opaque entry id — no name, no other data | the player's browser (`ra_join`), one per registration, sent only to that registration's join address; not readable by page scripts | 31 days | that browser |
| player groups | **player names** | `player-groups/` in the data folder | until deleted | **every signed-in user** — groups are shared by the whole installation, not per team |
| brands, racer types, tracks | organisation names, logos and pictures an operator uploads | `brands/`, `brand-logos/`, `racers/`, `racer-sprites/`, `tracks/`, `backgrounds/`, `tracks-backups/` | until deleted; `tracks-backups/` keeps the newest 20 copies of each track | every signed-in user |
| admin recovery log | the time and the recovered user name — never a password or hash | `recover-admin-audit.log` in the data folder | forever (it is only appended to) | the host account |
| legal pages *(added 2026-10-18, LEGAL-PAGES-1; not in the audit's table)* | whatever the operator writes into the legal notice and the privacy policy — usually the operator's own name, address and contact | `legal-pages.json` in the data folder | until an admin changes them | **anyone, without signing in** — the two pages (`/legal-notice`, `/privacy`) and `GET /api/settings/legal-pages` are public by design |
| server log | user names and user ids in warning lines (see below) | the server's output: on Docker, the container log, rotated at 10 MB, five files; on a plain Node install, wherever its process manager keeps output | until rotated out | whoever can read the logs on the host (on Docker: root and the `docker` group) |
| backups | **everything above that lives in the data folder**, including the password hashes | `racearena-backup-<time>.tar`, owner-only file, wherever the operator writes it | **until someone deletes it** | the host account, and anyone with access to wherever copies are kept |

"The data folder" is the one directory a RaceArena server keeps everything in; where it is on each
install path is in [OPERATOR-GUIDE.md](OPERATOR-GUIDE.md), section 1.

## What is logged

- **Never logged:** passwords, the setup token, the session secret, any other secret, request bodies,
  and **IP addresses** — in `server/src` and `server/utils` there is no line that writes one. A failed
  setup-token check names no token. To keep request bodies out, error answers with a 4xx status are
  not logged at all.
- **Logged:** user names and user ids in warning lines — a rejected race, a wrong current password on
  a password change, a user without a team. Start-up lines about the install's configuration.
- **Nothing is logged per request**, so there is no access log of who opened which page.
- **A reverse proxy is outside the app.** On a plain Node or Docker install, whether an access log with
  IP addresses exists depends on the proxy the operator puts in front. On the VPS install,
  Caddy's configuration has no `log` directive, so it writes no
  access log — only its own start-up and certificate messages.

## What leaves the machine

**Nothing from the installation.** The app loads no external script, font or analytics (the font is
shipped with the app). Nothing is sent anywhere unless the operator copies it — a backup moved to
another machine is the operator's own transfer.

★ **The server's one outbound call is the admin status box's release check** (merged 2026-10-12): the
server asks GitHub's public API for the project's tag list
(`api.github.com/repos/weudlll-cyber/seasonal-race-claude/git/matching-refs/tags/v`), without
credentials, at most once a day per server process, and only when an admin opens the Dev Screen. The
request carries nothing from the installation beyond what any HTTPS request reveals (the server's IP
address to GitHub).

## Removing a person's data

| data | how |
| --- | --- |
| an account | an admin deletes it in the Dev Screen, *Accounts and system → Race directors* (the last admin cannot be deleted) |
| a name in a player group | edit or delete the group in the Dev Screen |
| a name in a player registration | the director removes the name (✕) or deletes the registration — Setup screen, *Players* tab, *Open registration*. A name already loaded into a race that was then run is a name in a stored race (next row) |
| a name in a stored race | **not possible in the app.** Stored races cannot be changed, and no route deletes one. The only way would be editing `races.sqlite` directly, which the project neither documents nor tests |
| a name in a browser's race history | clear that browser's site data |
| a name in a backup | delete the backup; an archive cannot be edited |

★ **Retention was decided on 2026-10-12: left as is** — the row *AUDIT-1 A12 · retention*, covering
player names in stored races and backup archives, is in [BACKLOG.md](BACKLOG.md) PART TWO. Stored races are kept forever **by design**:
it was decided on 2026-10-08 that the race store keeps every race. The one exception (the owner's
decision of 2026-12-07, WEBSITE-CONTRACT-2): in website mode an admin may delete a test round and the
races the server marked as started from it — never a real race. If an event needs names removed
later, the honest options today are not entering real names, or not using the stored-race history for
that event.

## Backups

- A backup is **one archive of the whole data folder**: accounts with password hashes, sessions,
  every stored race, every player group and every upload.
- Archives and their checksum files are readable by their owner only.
- **On a plain Node or Docker install nothing ever deletes an archive.** Every backup taken is a
  full copy of everyone's data until someone removes it.
- On the VPS install, the daily backup deletes archives
  older than 14 days **on that server**. Copies taken off the server are not touched.
- A copy of a backup on another machine carries the same data and needs the same care.

## The privacy-policy template

The Dev Screen offers a country-neutral privacy-policy template (*Accounts and system* → *Legal
pages* → *Insert template* under the privacy-policy field; added 2026-10-18, PRIVACY-TEMPLATE-1). It
lives in `client/src/modules/legal/legalNoticeTemplate.js`, beside the legal-notice template, and is
**derived from this page**: the 30-day session cookie and the session holding no IP address or
browser details, no IP addresses recorded by the app and no access log, player names kept for good
in stored races and not removable in the app, the names players register with kept until the
registration is deleted together with the one device-marker cookie per registration (in its section
"3. Player names in races", since 2026-10-21, REGISTRATION-1), what the browser stores, no third
parties, and the daily release check to GitHub. **Keep the two in step** — when a fact here changes, the template
changes in the same commit. What only the operator knows (their proxy's logs, their hosting, how long
they keep backups) is left in brackets for them to fill in.
