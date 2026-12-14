# Coach Board preview: the build files

Throwaway. These scripts write the click-through preview of the Coach Board idea (the coaches
area restyled as a trading-style board). The preview is a Claude artifact, not product code:
nothing here ships, and nothing in `public/`, `src/` or `mobile-app/` reads it. The design is
not approved yet; no product code is written until the owner approves a design doc.

- The artifact: "Shape Coach Board mockups", slug `4b10ac26-e2a0-4bda-a82a-d76badf8cb72`.
- All data in it is made up and says so on every screen.

## Layout

- `orig/` the first six screens as first drawn. `build/patch.mjs` rewrites them, each replacement
  required to match exactly once.
- `build/lib.mjs` shared pieces: the two website headers, the styles, the example coaches and
  their helpers (`LIB`, pasted into each screen's logic), and `page()`.
- `build/web.mjs`, `web2.mjs`, `web3.mjs` the website screens written from scratch.
- `build/web4.mjs` the member's own pages (Today, Workouts, Nutrition, Progress, Team, Score), for
  the example member Jo, who is "Jo R." on Maya's Clients page and dashboard: her numbers agree
  across both sides.
- `build/app2.mjs` the phone's ways in (first open, create account, the first questions, sign in,
  apply to coach, review, getting listed) and the coach's Clients and Business; `app.mjs` pastes
  its markup and logic in.
- `build/app3.mjs` the member's own tabs on the phone (Home, Train, Eat, Me), for Jo Rivera, who is
  "Jo R." in Maya's client list. A Strava for the gym (owner, 2026-12-14): a feed, one thing up next, no tickers or tables.
- `build/app.mjs` the phone: ONE artboard with every app screen in it (state is shared), built
  once per start screen by `app(start, name)`. `SCREENS` lists the screens; the logic returns
  `is`, one flag per screen.
- `build/build.mjs` writes every artboard to `project/`. `build/canvas.mjs` writes
  `project/canvas.json`, the canvas layout.
- `build/check.mjs` a logic check per artboard: every hole resolves, every handler is run in a
  random walk, tags balance, no button inside a link, links point at built files.
- `build/flows.mjs` walks the flows a person clicks and asserts what each step shows.
- `build/still.mjs <Name> [width] [height] [handler.path …]` a flat picture of one artboard's own
  markup in `still/`, and its real content height. Photos from `/_blob/` do not load in it.

## Run

```bash
cd prototypes/coach-board/build && node build.mjs && node check.mjs Main Light Quiet Coaches Profile ProfileNew Dashboard Customize Compare Calendar Program Leaderboard Challenges Watchlist Earn Flow Join Apply Login Clients Business MyToday MyWorkouts MyNutrition MyProgress MyTeam MyScore Phone AppProfile AppCompare AppCalendar AppLeaderboard AppChallenges AppDash AppMyPage AppWelcome AppJoin AppQuestions AppLogin AppCoachDoor AppApply AppReview AppReady AppClients AppBusiness AppHome AppTrain AppEat AppMe AppChat AppThread && node flows.mjs && node canvas.mjs
```

Every artboard must print `ok`, and `flows.mjs` must end with `coaches tab ok`. A new artboard
goes in `build.mjs`, in the `check.mjs` list above, and in `canvas.mjs`.

## Publish

With the artifact tools: `list_files` for the live version, then `publish_files` with the slug,
`base_version`, mode `patch`, and each file as `project/<Name>.dc.html` (and
`project/canvas.json`). Read the artifact's own `SKILL.md` and
`artifact-type/reference/format.md` first: holes are dotted lookups only, events are
`onClick="{{fn}}"`, `<sc-if>` and `<sc-for>` always carry their `hint-` attributes, and a link
to another artboard is a plain `<a href="Name.dc.html">`.

## Rules the owner set

- Never open, render or screenshot the artifact's canvas itself unless the owner asks. Flat
  pictures from `still.mjs` are fine.
- No colored emoji; typographic symbols only. Club Shape is not shown or named.
- Each page's height in its markup, its `$preview` and its canvas frame is the height
  `still.mjs` measures, so nothing is cut off. Run it with `NATURAL=1` to measure a page without its
  own min-height, and measure the tallest state a page can reach.
- Member pages and the coach's Today, Clients and Business keep the trading look but are set out
  as pages, not terminals (the owner's calls, 2026-12-04: "a lot going on", then "section them off
  a little better, not just have each page look like an exchange"). Each has a title, then named
  sections that read top to bottom (`pTitle`, `pSection` in `lib.mjs`): sections sit 44px apart,
  the panels inside one 16px. One panel a page takes the teal ring: the thing to act on. A number
  is shown once on a page; what another page owns is a link. A list beside a chart is kept for
  where the page is about numbers (Progress, Score, the Board, a coach's profile). ▲ is teal when a
  number moved for the person, ▼ coral when it moved against them. Two things hold whatever the
  skin (the builder's call; the owner can overrule it): body weight gets no colour and no verdict,
  and food is only "filled" and "left", never over or under.
