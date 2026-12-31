# Coach Board preview: the build files

Throwaway. These scripts write the click-through preview of the new website and app. It began as
the coaches area restyled as a trading-style board; the owner dropped that idea on 2026-12-31
("forget the liquid idea, just need to simplify"), and every page now has one simple look, "a Strava
for the gym" (2026-12-14). The preview is a Claude artifact, not product code: nothing here ships,
and nothing in `public/`, `src/` or `mobile-app/` reads it. No website code is written until the
owner approves a design doc.

- The artifact: "Shape Coach Board mockups", slug `4b10ac26-e2a0-4bda-a82a-d76badf8cb72`.
- All data in it is made up and says so on every screen.

## Layout

- `build/lib.mjs` shared pieces: the two website headers, the styles, the example coaches and
  their helpers (`LIB`, pasted into each screen's logic), and `page()`.
- `build/web2.mjs` All coaches, Leaderboard, Challenges, Saved, What's on (`Calendar`), a program and
  Coach on Shape (`Earn`).
- `build/web3.mjs` the flow map, Join free, Apply to coach and Log in.
- `build/web4.mjs` the member's own pages (Home, Train, Eat, Me: the phone's tabs on a wide
  screen), for the example member Jo, who is "Jo R." on Maya's Clients page and Today.
- `build/web5.mjs` Find a coach (`Main`, and `Light`), and the coach's Today, Clients and Business.
- `build/web6.mjs` a coach's page (`Profile` for Maya, `ProfileNew` for Nadia, who just listed),
  Compare, and the coach's Make it yours (`Customize`).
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
cd prototypes/coach-board/build && node build.mjs && node check.mjs Main Light Coaches Profile ProfileNew Dashboard Customize Compare Calendar Program Leaderboard Challenges Saved Earn Flow Join Apply Login Clients Business MyToday MyWorkouts MyNutrition Me Phone AppProfile AppCompare AppCalendar AppLeaderboard AppChallenges AppDash AppMyPage AppWelcome AppJoin AppQuestions AppLogin AppCoachDoor AppApply AppReview AppReady AppClients AppBusiness AppHome AppTrain AppEat AppMe AppChat AppThread && node flows.mjs && node canvas.mjs
```

Every artboard must print `ok`, and `flows.mjs` must end with `finding your way ok`. A new artboard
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
- No trading look, anywhere (the owner, 2026-12-31: "forget the liquid idea, just need to simplify").
  No ticker, table of figures, chart wall, up and down arrows, countdown tile or capitals in a
  typewriter face, and no trading words (the Board, watching, watchlist).
- The website follows the phone (the owner, 2026-12-14: the phone became "a Strava for the gym",
  then "simplify website so data matches"). Every page past sign-up is the phone's screen set out for
  a wide screen: a short column of cards and lists, plain sentence-case labels, at most three numbers
  together, at most one row of buttons under a title (`CALM_CSS` and the `c*` helpers in `lib.mjs`).
  One card a page may take the teal ring: the thing to do next. The visitor's menu is the phone's
  three places (Find a coach, Challenges, Saved); the leaderboard, Compare and What's on are under
  All coaches, each with a way back. The figures are the phone's own, and `flows.mjs` compares the
  two: change a figure in `app*.mjs` and change it in the website's file.
- Written reviews stay off a coach's page for now, on the phone and the website (the owner,
  2026-12-15: "leave reviews off for now"). The rating and the count of reviews still show.
- Finding your way (the owner, 2026-12-30: "as easy to navigate as possible", "clean", for the app).
  Each tab opens with its name and the same three tools; a page inside a tab has its own name and a
  Back (`backBar`) and no second menu; at most one row of buttons under a title; labels in sentence
  case, one typeface. The bottom bar is the app's own, icons with no names under them (the owner:
  "leave the icons with no names"); its names are `aria-label`s. "Saved" is the one word for a coach
  you keep an eye on.
- Two things hold whatever the look (the builder's call; the owner can overrule it): body weight
  gets no colour and no verdict, and food is only "done" and "left", never over or under.
