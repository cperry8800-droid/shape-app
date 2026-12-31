// The flow, end to end: a map of who sees what, the member's sign-up, the coach's
// application, log in, and the coach's Clients and Business tabs as pages of their own.
import { page, WEB_CSS, LIB, FOOT } from './lib.mjs';

const ROOT = (h) => `min-height: ${h}px; box-sizing: border-box; background: var(--bg); color: var(--ink); font-family: 'Saira', system-ui, sans-serif; font-size: 14px; display: flex; flex-direction: column`;
const WIDE = 'flex: 1; display: flex; flex-direction: column; gap: 12px; padding: 16px 20px';
// The flow map's title.
const HEAD = (h, sub) => `<div>
<h1 style="margin: 0; font-size: 26px; font-weight: 600; line-height: 1.2">${h}</h1>
<p style="margin: 4px 0 0; color: var(--ink2)">${sub}</p>
</div>`;
const CLIP = 'white-space: nowrap; overflow: hidden; text-overflow: ellipsis';

const LOGO = '<svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true"><path d="M2 1l9 5-9 5z" style="fill: currentColor"></path><path d="M20 8l-8 4.5 8 4.5z" style="fill: var(--teal)"></path></svg>SHAPE';
// The header of a page that stands outside the menu: the logo, and one way across.
const plainHeader = (ask, label, href) => `<header style="display: flex; flex-wrap: wrap; align-items: center; gap: 4px 24px; padding: 6px 20px; border-bottom: 1px solid var(--rule)">
<a href="Main.dc.html" style="display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 600; font-size: 15px; letter-spacing: .34em">
${LOGO}</a>
<div style="margin-left: auto; display: flex; align-items: center; gap: 10px">
<span style="color: var(--ink2)">${ask}</span>
<a class="c" href="${href}" style="min-height: 40px">${label}</a>
</div>
</header>`;

const FORM_CSS = `
input{font:inherit;color:inherit}
input:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.in{display:block;width:100%;box-sizing:border-box;min-height:44px;margin-top:6px;padding:0 12px;border:1px solid var(--rule);border-radius:6px;background:var(--panel2)}
.in::placeholder{color:var(--ink3)}
.fs{display:flex;flex-wrap:wrap;gap:14px 12px}`;
const FIELD = (label, hint, type = 'text', flex = '1 1 220px') => `<label style="flex: ${flex}; min-width: 0; display: block"><span class="l">${label}</span><input class="in" type="${type}" placeholder="${hint}"></label>`;
const ASK = (q, list, n) => `<div>
<div style="font-weight: 600">${q}</div>
<div role="group" aria-label="${q}" style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px">
<sc-for list="{{${list}}}" as="s" hint-placeholder-count="${n}">
<button class="c" onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="min-height: 44px; border-color: {{s.bd}}; color: {{s.ink}}; background: {{s.bg}}">{{s.label}}</button>
</sc-for>
</div>
</div>`;
const STEPPER = (n) => `<ol style="display: flex; gap: 8px; margin: 0 0 18px; padding: 0; list-style: none">
<sc-for list="{{steps}}" as="s" hint-placeholder-count="${n}">
<li style="flex: 1; min-width: 0; padding-top: 8px; border-top: 2px solid {{s.bar}}"><span class="l" style="color: {{s.tone}}">{{s.n}}</span><span style="display: block; margin-top: 2px; font-weight: 600; color: {{s.ink}}">{{s.label}}</span></li>
</sc-for>
</ol>`;
const TICK = (handler, mark, tone, text) => `<button class="c" onClick="{{${handler}}}" aria-pressed="{{${mark}On}}" style="width: 100%; justify-content: flex-start; min-height: 48px; text-align: left; border-color: {{${tone}}}">
<span aria-hidden="true" class="n" style="flex: none; width: 20px; height: 20px; border: 1px solid {{${tone}}}; border-radius: 4px; display: grid; place-items: center; font-size: 12px; color: var(--teal)">{{${mark}}}</span>
<span>${text}</span>
</button>`;
const NAV = (back, next, label) => `<div style="display: flex; gap: 8px; margin-top: 20px">
${back ? `<button class="c" onClick="{{${back}}}" style="flex: none; min-height: 48px; padding: 0 18px">Back</button>` : ''}
<button class="cta" onClick="{{${next}}}" style="flex: 1; width: auto">${label}</button>
</div>`;
const FORM_LOGIC = `
    const chips = (cur, key, list) => list.map(([id, label]) => ({ label, on: id === cur ? 'true' : 'false', bd: id === cur ? T : R, ink: id === cur ? T : I, bg: id === cur ? 'var(--wash)' : 'transparent', pick: () => this.setState({ [key]: id }) }));
    const stepper = (names, at) => names.map((label, i) => ({ label, n: i < at ? '✓ Done' : 'Step ' + (i + 1), bar: i <= at ? T : R, tone: i <= at ? T : G, ink: i === at ? I : I2 }));`;

// ───────────────────────── The flow map ─────────────────────────
const TAG = { look: ['New look', 'var(--teal)'], fresh: ['New', 'var(--amber)'], today: ['As today', 'var(--ink3)'] };
const GO = (label, href) => `<a class="c" href="${href}" style="min-height: 32px; padding: 0 9px; font-size: 12.5px; color: var(--teal)">${label}</a>`;
const STEP = (n, tag, title, text, links = []) => `<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; padding: 12px; border: 1px solid var(--rule); border-radius: 8px; background: var(--panel2)">
<div style="display: flex; align-items: center; gap: 8px"><span class="n" style="font-size: 12px; color: var(--ink3)">${n}</span><span class="l" style="margin-left: auto; color: ${TAG[tag][1]}">${TAG[tag][0]}</span></div>
<div style="margin-top: 6px; font-weight: 600; font-size: 15px; line-height: 1.25">${title}</div>
<p style="margin: 4px 0 0; font-size: 12.5px; line-height: 1.45; color: var(--ink2)">${text}</p>
${links.length ? `<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; padding-top: 12px">${links.map(([l, h]) => GO(l, h)).join('')}</div>` : ''}
</div>`;
const ARROW = '<span aria-hidden="true" style="flex: none; align-self: center; font-size: 16px; color: var(--ink3)">→</span>';
const LANE = (who, mode, sub, steps) => `<section class="p" style="display: flex; gap: 14px; padding: 14px">
<div style="flex: none; width: 190px; padding-top: 2px">
<div class="l" style="color: var(--teal)">${who}</div>
<h2 style="margin: 6px 0 0; font-size: 19px; font-weight: 600; line-height: 1.2">${mode}</h2>
<p style="margin: 6px 0 0; font-size: 12.5px; line-height: 1.45; color: var(--ink2)">${sub}</p>
</div>
<div style="flex: 1; min-width: 0; display: flex; gap: 8px">
${steps.map((s, i) => STEP(i + 1, ...s)).join('\n' + ARROW + '\n')}
</div>
</section>`;
const KEY = (tag, text) => `<span style="display: inline-flex; align-items: baseline; gap: 8px"><span class="l" style="color: ${TAG[tag][1]}">${TAG[tag][0]}</span><span style="color: var(--ink2)">${text}</span></span>`;
const FIX = (title, now, then) => `<div style="flex: 1 1 320px; min-width: 0; padding: 14px 16px; margin-left: -1px; border-left: 1px solid var(--rule)">
<div style="font-weight: 600">${title}</div>
<p style="margin: 6px 0 0; font-size: 13px; line-height: 1.5; color: var(--ink2)"><span class="l" style="margin-right: 6px">Today</span>${now}</p>
<p style="margin: 6px 0 0; font-size: 13px; line-height: 1.5"><span class="l" style="margin-right: 6px; color: var(--teal)">In this design</span>${then}</p>
</div>`;

export const flow = page({
  title: 'The flow: who sees what',
  css: WEB_CSS,
  props: { $preview: { width: 1440, height: 2090 } },
  root: `<div id="top" class="bd" style="${ROOT(2090)}">

<header style="display: flex; flex-wrap: wrap; align-items: center; gap: 4px 24px; padding: 6px 20px; border-bottom: 1px solid var(--rule)">
<a href="Main.dc.html" style="display: inline-flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 600; font-size: 15px; letter-spacing: .34em">
${LOGO}</a>
<span class="l">The map · not a page of the site</span>
<a class="c" href="Main.dc.html" style="margin-left: auto; min-height: 40px">Start clicking at Find a coach →</a>
</header>

<main style="${WIDE}">

${HEAD('The flow: who sees what, in what order', 'Four journeys on the website, and the same two people in the app. A teal button opens that screen.')}

<div style="display: flex; flex-wrap: wrap; gap: 6px 28px; padding: 2px 0 4px">
${KEY('look', 'in the new design, and in this preview')}
${KEY('fresh', 'does not exist yet')}
${KEY('today', 'stays as it is, so it is not drawn here')}
</div>

${LANE('Member', 'Just looking', 'No account. Everything on this row is open to anyone.', [
    ['today', 'Home page', 'Shape’s home page. In the menu, Marketplace becomes Coaches.'],
    ['look', 'Find a coach', 'Their best fit first, then a short list by fit. One button books a free intro.', [['Find a coach', 'Main.dc.html']]],
    ['fresh', 'Look around', 'Every coach in one list, and from there the leaderboard, two coaches side by side, and what’s on. Challenges has its own place in the menu.', [['All coaches', 'Coaches.dc.html'], ['Leaderboard', 'Leaderboard.dc.html'], ['Compare', 'Compare.dc.html'], ['What’s on', 'Calendar.dc.html'], ['Challenges', 'Challenges.dc.html']]],
    ['look', 'A coach’s page', 'Their own photo and colour, six plain facts, your fit, client results, and the program behind a result.', [['Profile', 'Profile.dc.html'], ['See the program', 'Program.dc.html']]],
    ['look', 'Shape asks for an account', 'At the first thing that needs one: booking an intro, hiring, saving a coach, joining a challenge.', [['Join free', 'Join.dc.html']]],
  ])}

${LANE('Member', 'Joins', 'A free account and no card, the same as today.', [
    ['look', 'Join free', 'Three steps, as today: You, Your goals, Coaching. The answers set their fit score.', [['Join free', 'Join.dc.html']]],
    ['today', 'Confirm email', 'A link in their inbox, then they are signed in.'],
    ['look', 'Back where they were', 'The intro they were booking is booked. It is the last step of Join free.'],
    ['look', 'Their own area', 'The phone’s tabs on a wide screen: Home is a feed of workouts with one thing up next. Train, Eat and Me each do one job. Log in lands them here.', [['Home', 'MyToday.dc.html'], ['Train', 'MyWorkouts.dc.html'], ['Eat', 'MyNutrition.dc.html'], ['Me', 'Me.dc.html'], ['Log in', 'Login.dc.html']]],
    ['fresh', 'Back to coaches', 'The coaches they saved, their alerts and reminders, and what is coming up.', [['Saved', 'Saved.dc.html'], ['What’s on', 'Calendar.dc.html']]],
  ])}

${LANE('Coach', 'Just looking', 'No account. A coach deciding whether Shape is worth it.', [
    ['today', 'Home page', 'Shape’s home page, then For coaches in the menu.'],
    ['look', 'For coaches', 'What they would keep each month, with the fee rules as they are: 0% on their own clients, 15% on clients from Shape.', [['Coach on Shape', 'Earn.dc.html']]],
    ['fresh', 'See who coaches here', 'The leaderboard is open to them, and so is any coach’s page.', [['Leaderboard', 'Leaderboard.dc.html'], ['A coach’s page', 'Profile.dc.html']]],
    ['look', 'Apply', 'The button on For coaches leads here.', [['Apply to coach', 'Apply.dc.html']]],
  ])}

${LANE('Coach', 'Joins and runs it', 'Shape checks every coach before a page goes up, the same as today.', [
    ['look', 'Apply', 'Four steps, as today: You, Credentials, Specialty, Availability and pricing.', [['Apply to coach', 'Apply.dc.html']]],
    ['today', 'Shape reviews', 'Usually 2 to 3 business days, with a background check. An email either way.'],
    ['look', 'Get ready to list', 'Payouts, a photo and a price are required, as today. Then the coach makes the page theirs.', [['Make it yours', 'Customize.dc.html']]],
    ['fresh', 'The page goes live', 'Among the coaches, marked New, with a launch offer for their first clients.', [['A new coach’s page', 'ProfileNew.dc.html']]],
    ['look', 'Runs it', 'Four tabs are redrawn, each as simple as the phone’s. Week, Schedule, Programs, Playlists, Goal, Score and Settings stay as today.', [['Today', 'Dashboard.dc.html'], ['Clients', 'Clients.dc.html'], ['Business', 'Business.dc.html'], ['My page', 'Customize.dc.html']]],
  ])}

${LANE('In the app', 'Member', 'The tabs stay Home, Train, Eat, Coaches, Chat, Me.', [
    ['look', 'Welcome', 'The first screen, then Create account in two steps. Sign in is the other door.', [['Welcome', 'AppWelcome.dc.html'], ['Create account', 'AppJoin.dc.html'], ['Sign in', 'AppLogin.dc.html']]],
    ['look', 'First questions', 'What brings you here today? Are you looking for coaching? The fit score reads both.', [['First questions', 'AppQuestions.dc.html']]],
    ['look', 'Their own tabs', 'A Strava for the gym: Home is a feed of workouts with one thing up next. Train, Eat, Chat and Me each do one job.', [['Home', 'AppHome.dc.html'], ['Train', 'AppTrain.dc.html'], ['Eat', 'AppEat.dc.html'], ['Chat', 'AppChat.dc.html'], ['Me', 'AppMe.dc.html']]],
    ['look', 'The Coaches tab', 'Your best fit, a short list, and every coach one tap away. Challenges and Saved sit beside it.', [['Coaches', 'Phone.dc.html'], ['Leaderboard', 'AppLeaderboard.dc.html'], ['Challenges', 'AppChallenges.dc.html']]],
    ['look', 'A coach’s page', 'The intro is booked from the bar at the bottom.', [['A coach’s page', 'AppProfile.dc.html']]],
  ])}

${LANE('In the app', 'Coach', 'The tabs stay Today, Clients, Plans, Chat, Me.', [
    ['look', 'Apply to coach', 'What they would keep, then seven steps: Role, You, Credentials, Documents, Specialty, Rates, Review.', [['Coach on Shape', 'AppCoachDoor.dc.html'], ['Apply', 'AppApply.dc.html']]],
    ['look', 'Shape reviews, then listing', 'The same review as on the website. Then payouts, a photo and a price put the page among the coaches.', [['Application sent', 'AppReview.dc.html'], ['Getting listed', 'AppReady.dc.html']]],
    ['look', 'Today', 'What to do next, who needs them, and what their clients just trained.', [['Today', 'AppDash.dc.html']]],
    ['look', 'Clients', 'Who needs the coach today, and which clients pay Shape’s fee.', [['Clients', 'AppClients.dc.html']]],
    ['look', 'Me: Make it yours, Business', 'Their look, cover photo and words, and the money. Plans and Chat stay as today.', [['Make it yours', 'AppMyPage.dc.html'], ['Business', 'AppBusiness.dc.html']]],
  ])}

<section class="p" style="overflow: hidden">
<div style="padding: 14px 16px; border-bottom: 1px solid var(--rule)">
<h2 class="h">Two places today’s flow drops a visitor, which this design closes</h2>
</div>
<div style="display: flex; flex-wrap: wrap">
${FIX('Booking a free intro without an account', 'The booking page says an account is needed, and its sign-up link forgets which coach and time they were on.', 'Join free carries the coach and the time, and ends with the intro booked.')}
${FIX('Buying a single program without an account', 'The visitor gets a bare browser pop-up that says “Not signed in.”', 'The same Join free step as everything else, then straight back to the checkout.')}
</div>
</section>

</main>

<footer style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 10px 20px; border-top: 1px solid var(--rule)">
<span class="l" style="margin-left: auto">Steps marked As today were read from the live site and app</span>
</footer>

</div>`,
  logic: `    return {};`,
});

// ───────────────────────── Join free (the member) ─────────────────────────
export const join = page({
  title: 'Join free',
  css: WEB_CSS + FORM_CSS,
  props: { $preview: { width: 1440, height: 900 } },
  root: `<div id="top" class="bd" style="${ROOT(900)}">

${plainHeader('Already have an account?', 'Log in', 'Login.dc.html')}

<main style="flex: 1; display: flex; flex-direction: column; padding: 28px 20px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 24px 48px; max-width: 1180px; width: 100%; box-sizing: border-box; margin: 0 auto">

<section style="flex: 1 1 380px; min-width: 0; padding-top: 10px">
<span class="l" style="display: inline-block; padding: 6px 10px; border: 1px solid var(--rule); border-radius: 20px; color: var(--teal)">Free account · no card</span>
<h1 style="margin: 18px 0 0; font-size: 48px; font-weight: 600; line-height: 1.04; letter-spacing: -.01em">Join Shape.<br><span style="color: var(--teal)">Find your coach.</span></h1>
<p style="margin: 16px 0 0; max-width: 460px; font-size: 16px; line-height: 1.5; color: var(--ink2)">A free account is all it takes to book an intro, hire a coach, save a coach or join a challenge.</p>

<div class="p" style="max-width: 460px; box-sizing: border-box; margin-top: 20px; padding: 14px 16px; border-color: var(--teal)">
<div class="l" style="color: var(--teal)">You were in the middle of this</div>
<div style="margin-top: 6px; font-weight: 600; font-size: 16px">Free intro with Maya Okafor</div>
<div style="margin-top: 2px; color: var(--ink2)">Sat 9:00 am · 15 minutes · you land back on it when you finish</div>
</div>

<div class="p" style="max-width: 460px; box-sizing: border-box; margin-top: 12px">
<div style="display: flex; align-items: baseline; gap: 8px; padding: 12px 16px">
<h2 class="h" style="font-size: 15px">Your best fits</h2>
<span class="l" style="margin-left: auto">{{fitNote}}</span>
</div>
<sc-if value="{{hasFits}}" hint-placeholder-val="{{ false }}">
<div>
<sc-for list="{{fits}}" as="c" hint-placeholder-count="3">
<div class="row">
<span aria-hidden="true" style="flex: none; width: 32px; height: 32px; border-radius: 6px; background: var(--panel2); display: grid; place-items: center; font-weight: 600; font-size: 12px">{{c.ini}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{c.name}}</span><span style="display: block; font-size: 12.5px; color: var(--ink3); ${CLIP}">{{c.role}}</span></span>
<span class="n" style="flex: none; font-weight: 600; color: var(--teal)">{{c.fit}}</span>
</div>
</sc-for>
</div>
</sc-if>
<sc-if value="{{noFits}}" hint-placeholder-val="{{ true }}">
<p style="margin: 0; padding: 12px 16px; border-top: 1px solid var(--rule); line-height: 1.5; color: var(--ink2)">Say what brings you here in step 2 and this list sorts itself.</p>
</sc-if>
</div>

<p style="margin: 14px 0 0; max-width: 460px; font-size: 12.5px; line-height: 1.55; color: var(--ink3)">Membership is $5 a month for the extras, and it is included while a coach on Shape coaches you.</p>
</section>

<section class="p" style="flex: 1.15 1 520px; min-width: 0; padding: 20px">

<sc-if value="{{inForm}}" hint-placeholder-val="{{ true }}">
${STEPPER(3)}
</sc-if>

<sc-if value="{{is.you}}" hint-placeholder-val="{{ true }}">
<div>
<h2 style="margin: 0 0 14px; font-size: 20px; font-weight: 600">Create your profile</h2>
<div class="fs">
${FIELD('First name', 'Sam')}
${FIELD('Last name', 'Porter')}
${FIELD('Username', 'Your Shape handle')}
${FIELD('Email', 'you@example.com', 'email')}
${FIELD('Password', '8 characters or more', 'password')}
${FIELD('Date of birth', 'Shape is for adults 18 and over')}
</div>
${NAV('', 'next', 'Continue')}
</div>
</sc-if>

<sc-if value="{{is.goals}}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-direction: column; gap: 18px">
${ASK('What brings you to Shape?', 'goals', 7)}
${ASK('Experience level', 'levels', 3)}
${ASK('How often do you want to train?', 'oftens', 4)}
<div style="margin-top: -18px">
${NAV('back', 'next', 'Continue')}
</div>
</div>
</sc-if>

<sc-if value="{{is.coaching}}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-direction: column; gap: 18px">
${ASK('Are you looking for personal coaching?', 'wants', 4)}
${TICK('toggleAgree', 'agreeMark', 'agreeTone', 'I agree to the Terms and the Privacy Policy')}
<sc-if value="{{nudge}}" hint-placeholder-val="{{ false }}">
<p role="status" style="margin: -8px 0 0; color: var(--amber)">Tick the box to create your account.</p>
</sc-if>
<div style="margin-top: -18px">
${NAV('back', 'create', 'Create account')}
</div>
</div>
</sc-if>

<sc-if value="{{is.confirm}}" hint-placeholder-val="{{ false }}">
<div>
<div class="l" style="color: var(--teal)">One more thing</div>
<h2 style="margin: 8px 0 0; font-size: 26px; font-weight: 600; line-height: 1.2">Confirm your email.</h2>
<p style="margin: 10px 0 0; max-width: 480px; line-height: 1.55; color: var(--ink2)">We sent a link to the address you gave. Open it and you are signed in, back on the intro you were booking.</p>
<div style="margin-top: 20px; padding: 14px 16px; border: 1px dashed var(--rule); border-radius: 8px">
<div class="l">In this preview</div>
<button class="cta" onClick="{{next}}" style="margin-top: 10px">I opened the link →</button>
</div>
</div>
</sc-if>

<sc-if value="{{is.done}}" hint-placeholder-val="{{ false }}">
<div>
<div class="l" style="color: var(--teal)">✓ You are in</div>
<h2 style="margin: 8px 0 0; font-size: 26px; font-weight: 600; line-height: 1.2">Sat 9:00 am with Maya is booked.</h2>
<p style="margin: 10px 0 0; max-width: 480px; line-height: 1.55; color: var(--ink2)">{{doneText}}</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px">
<a class="cta" href="Profile.dc.html" style="flex: 1 1 200px; width: auto">Back to Maya’s page →</a>
<a class="c" href="Main.dc.html" style="flex: 1 1 160px; justify-content: center; min-height: 48px; font-weight: 600">Find a coach →</a>
<a class="c" href="Saved.dc.html" style="flex: 1 1 160px; justify-content: center; min-height: 48px; font-weight: 600">Your saved coaches →</a>
</div>
<p style="margin: 16px 0 0; font-size: 12.5px; line-height: 1.55; color: var(--ink3)">Your own Today, Workouts and Nutrition open from here too. This preview shows them for Jo, a member nine months in: <a href="MyToday.dc.html" style="color: var(--teal)">Jo’s Today →</a></p>
<button class="c" onClick="{{restart}}" style="margin-top: 14px; color: var(--ink2)">Start the sign-up again</button>
</div>
</sc-if>

</section>
</div>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${FORM_LOGIC}
    const ORDER = ['you', 'goals', 'coaching', 'confirm', 'done'];
    const at = st.at || 0;
    const is = {}; ORDER.forEach((k, i) => { is[k] = i === at; });
    const goal = st.goal || '', want = st.want || '';
    const CAT = { strength: 'strength', muscle: 'strength', fat: 'nutrition', run: 'endurance', eat: 'nutrition', move: 'mobility' };
    const cat = CAT[goal];
    const fitOf = (c) => {
      const base = !cat ? 40 + (seed(c.id + 'any') % 30) : cat === 'strength' ? c.fit : c.goal === cat ? 80 + (seed(c.id + cat) % 15) : 36 + (seed(c.id + cat) % 22);
      const lean = (want === 'trainer' && c.kind === 'Trainer') || (want === 'nutritionist' && c.kind === 'Nutritionist') ? 3 : 0;
      return Math.min(97, base + lean);
    };
    const fits = COACHES.map((c) => ({ c, f: fitOf(c) })).sort((x, y) => y.f - x.f).slice(0, 3).map((x) => ({ ini: inits(x.c.name), name: x.c.name, role: x.c.role + ' · ' + x.c.city, fit: x.f + '%' }));
    const agree = !!st.agree;
    const WANT = { trainer: 'Maya has your goal, and trainers come first when you look for a coach.', nutritionist: 'Maya has your goal. Nutritionists come first when you look for a coach.', both: 'Maya has your goal. Your coaches list shows trainers and nutritionists together.', none: 'Maya has your goal. Coaches stays one tab away for whenever you want more.' };
    return {
      is, inForm: at < 3,
      steps: stepper(['You', 'Your goals', 'Coaching'], at),
      goals: chips(goal, 'goal', [['strength', 'Build strength'], ['muscle', 'Build muscle'], ['fat', 'Lose fat'], ['run', 'Run farther'], ['eat', 'Eat better'], ['move', 'Move without pain'], ['own', 'Your own goal']]),
      levels: chips(st.level || '', 'level', [['new', 'New to this'], ['some', 'Some experience'], ['lots', 'Experienced']]),
      oftens: chips(st.often || '', 'often', [['2', '2 days a week'], ['3', '3 days'], ['4', '4 days'], ['5', '5 or more']]),
      wants: chips(want, 'want', [['trainer', 'A trainer'], ['nutritionist', 'A nutritionist'], ['both', 'Both'], ['none', 'Not right now']]),
      hasFits: !!cat, noFits: !cat, fits,
      fitNote: cat ? 'For ' + cat : 'After step 2',
      agreeMark: agree ? '✓' : '', agreeMarkOn: agree ? 'true' : 'false', agreeTone: agree ? T : R,
      toggleAgree: () => this.setState({ agree: !agree, nudge: false }),
      nudge: !!st.nudge && !agree,
      next: () => this.setState({ at: Math.min(4, at + 1) }),
      back: () => this.setState({ at: Math.max(0, at - 1) }),
      create: () => this.setState(agree ? { at: 3, nudge: false } : { nudge: true }),
      restart: () => this.setState({ at: 0, agree: false, nudge: false }),
      doneText: 'It is on your calendar. ' + (WANT[want] || WANT.none),
    };`,
});

// ───────────────────────── Apply to coach ─────────────────────────
const STAGE_ROW = `<sc-for list="{{stages}}" as="s" hint-placeholder-count="5">
<div style="display: flex; gap: 12px; padding: 10px 16px; border-top: 1px solid var(--rule)">
<span aria-hidden="true" class="n" style="flex: none; width: 22px; height: 22px; margin-top: 1px; border: 1px solid {{s.tone}}; border-radius: 50%; display: grid; place-items: center; font-size: 11px; color: {{s.tone}}">{{s.mark}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; color: {{s.ink}}">{{s.label}}</span><span style="display: block; margin-top: 1px; font-size: 12.5px; line-height: 1.45; color: var(--ink3)">{{s.sub}}</span></span>
</div>
</sc-for>`;
const TODO = `<sc-for list="{{todo}}" as="t" hint-placeholder-count="3">
<div class="row" style="padding: 12px 0">
<span aria-hidden="true" class="n" style="flex: none; width: 22px; height: 22px; border: 1px solid {{t.tone}}; border-radius: 50%; display: grid; place-items: center; font-size: 11px; color: {{t.tone}}">{{t.mark}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{t.label}}</span><span style="display: block; margin-top: 1px; font-size: 12.5px; line-height: 1.45; color: var(--ink3)">{{t.sub}}</span></span>
<button class="c" onClick="{{t.go}}" style="flex: none; min-height: 44px; color: {{t.actTone}}">{{t.act}}</button>
</div>
</sc-for>`;

export const apply = page({
  title: 'Apply to coach',
  css: WEB_CSS + FORM_CSS,
  props: { $preview: { width: 1440, height: 1010 } },
  root: `<div id="top" class="bd" style="${ROOT(1010)}">

${plainHeader('Already coaching here?', 'Log in', 'Login.dc.html')}

<main style="flex: 1; display: flex; flex-direction: column; padding: 28px 20px 16px">
<div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 24px 48px; max-width: 1180px; width: 100%; box-sizing: border-box; margin: 0 auto">

<section style="flex: 1 1 380px; min-width: 0; padding-top: 10px">
<span class="l" style="display: inline-block; padding: 6px 10px; border: 1px solid var(--rule); border-radius: 20px; color: var(--teal)">For coaches</span>
<h1 style="margin: 18px 0 0; font-size: 44px; font-weight: 600; line-height: 1.06; letter-spacing: -.01em">Apply as a<br><span style="color: var(--teal)">{{roleWord}}.</span></h1>
<div role="group" aria-label="Kind of coach" style="display: inline-flex; margin-top: 16px; padding: 3px; border: 1px solid var(--rule); border-radius: 8px; background: var(--panel)">
<sc-for list="{{roles}}" as="s" hint-placeholder-count="2">
<button onClick="{{s.pick}}" aria-pressed="{{s.on}}" style="min-height: 40px; padding: 0 14px; border: 0; border-radius: 6px; font-weight: 500; background: {{s.bg}}; color: {{s.ink}}">{{s.label}}</button>
</sc-for>
</div>
<p style="margin: 16px 0 0; max-width: 460px; font-size: 16px; line-height: 1.5; color: var(--ink2)">Shape checks every coach before a page goes up, so a member can trust anyone they find on Shape.</p>

<div class="p" style="max-width: 460px; box-sizing: border-box; margin-top: 20px">
<div style="padding: 12px 16px"><h2 class="h" style="font-size: 15px">From here to your first client</h2></div>
${STAGE_ROW}
</div>
<p style="margin: 14px 0 0; color: var(--ink2)">Not sure yet? <a href="Earn.dc.html" style="color: var(--ink); font-weight: 600; text-decoration: underline; text-underline-offset: 3px">See what you would earn</a>.</p>
</section>

<section class="p" style="flex: 1.15 1 520px; min-width: 0; padding: 20px">

<sc-if value="{{inForm}}" hint-placeholder-val="{{ true }}">
${STEPPER(4)}
</sc-if>

<sc-if value="{{is.you}}" hint-placeholder-val="{{ true }}">
<div>
<h2 style="margin: 0 0 14px; font-size: 20px; font-weight: 600">About you</h2>
<div class="fs">
${FIELD('First name', 'Nadia')}
${FIELD('Last name', 'Chen')}
${FIELD('Username', 'Your Shape handle')}
${FIELD('Email', 'you@example.com', 'email')}
${FIELD('Phone', 'With country code', 'tel')}
${FIELD('Date of birth', 'Day, month, year')}
${FIELD('City and country', 'Toronto, Canada')}
${FIELD('Time zone', 'Set from your city')}
${FIELD('Social handles', 'Instagram, TikTok, YouTube', 'text', '1 1 100%')}
${FIELD('Short bio', 'Two or three lines a client reads first', 'text', '1 1 100%')}
</div>
${NAV('', 'next', 'Continue')}
</div>
</sc-if>

<sc-if value="{{is.creds}}" hint-placeholder-val="{{ false }}">
<div>
<h2 style="margin: 0 0 14px; font-size: 20px; font-weight: 600">Your credentials</h2>
<div class="fs">
<sc-if value="{{isNutri}}" hint-placeholder-val="{{ false }}">
<div style="flex: 1 1 100%">
${ASK('Professional type', 'kinds', 2)}
</div>
</sc-if>
${FIELD('Certification or license', '{{certHint}}')}
${FIELD('Expires', 'Month and year')}
${FIELD('Degree', 'If you have one')}
${FIELD('Years of experience', 'A number')}
${FIELD('Liability insurance', 'Insurer and policy number', 'text', '1 1 100%')}
</div>
<button class="c" style="width: 100%; justify-content: center; min-height: 64px; margin-top: 14px; border-style: dashed; color: var(--ink2)">＋ Add your documents</button>
<div style="margin-top: 14px">
${TICK('toggleVerify', 'verifyMark', 'verifyTone', 'I understand Shape may verify these credentials')}
</div>
${NAV('back', 'next', 'Continue')}
</div>
</sc-if>

<sc-if value="{{is.specialty}}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-direction: column; gap: 18px">
<h2 style="margin: 0 0 -4px; font-size: 20px; font-weight: 600">What you coach</h2>
${ASK('Primary specialty', 'specs', 6)}
${ASK('Who you coach', 'whos', 4)}
${ASK('Coaching style', 'styles', 4)}
<div style="margin-top: -18px">
${NAV('back', 'next', 'Continue')}
</div>
</div>
</sc-if>

<sc-if value="{{is.pricing}}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-direction: column; gap: 18px">
<h2 style="margin: 0 0 -4px; font-size: 20px; font-weight: 600">Availability and pricing</h2>
${ASK('How many clients will you take?', 'caps', 4)}
${ASK('{{priceAsk}}', 'prices', 3)}
${ASK('Offer a free intro?', 'intros', 3)}
${ASK('You reply within', 'replies', 3)}
${TICK('toggleConsent', 'consentMark', 'consentTone', 'I agree to the code of conduct and consent to a background check')}
<sc-if value="{{nudge}}" hint-placeholder-val="{{ false }}">
<p role="status" style="margin: -8px 0 0; color: var(--amber)">Tick the box to send your application.</p>
</sc-if>
<div style="margin-top: -18px">
${NAV('back', 'submit', 'Send application')}
</div>
</div>
</sc-if>

<sc-if value="{{is.sent}}" hint-placeholder-val="{{ false }}">
<div>
<div class="l" style="color: var(--teal)">✓ Sent</div>
<h2 style="margin: 8px 0 0; font-size: 26px; font-weight: 600; line-height: 1.2">Application submitted.</h2>
<p style="margin: 10px 0 0; max-width: 480px; line-height: 1.55; color: var(--ink2)">Our team reviews your credentials, usually in 2 to 3 business days. You get an email either way, and nothing shows on Shape until you are approved.</p>
<div style="margin-top: 20px; padding: 14px 16px; border: 1px dashed var(--rule); border-radius: 8px">
<div class="l">In this preview</div>
<button class="cta" onClick="{{approve}}" style="margin-top: 10px">Skip ahead: Shape approved me →</button>
</div>
</div>
</sc-if>

<sc-if value="{{is.ready}}" hint-placeholder-val="{{ false }}">
<div>
<div class="l" style="color: var(--teal)">✓ Approved</div>
<h2 style="margin: 8px 0 0; font-size: 24px; font-weight: 600; line-height: 1.2">{{readyTitle}}</h2>
<p style="margin: 8px 0 6px; line-height: 1.55; color: var(--ink2)">Your page stays unlisted until these three are done. They are the same three Shape asks for today.</p>
${TODO}
<div style="margin-top: 6px; padding-top: 14px; border-top: 1px solid var(--rule)">
<div class="l">Worth doing before you list</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px">
<a class="c" href="Customize.dc.html" style="flex: 1 1 160px; justify-content: center; min-height: 48px; font-weight: 600">Make it yours →</a>
<button class="c" onClick="{{toggleOffer}}" aria-pressed="{{offerOn}}" style="flex: 1 1 220px; justify-content: center; min-height: 48px; border-color: {{offerTone}}; color: {{offerInk}}">{{offerLabel}}</button>
</div>
<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.55; color: var(--ink3)">Add the clients you already have in your first 60 days and Shape takes 0% on them, for as long as they stay.</p>
</div>
<button class="cta" onClick="{{list}}" style="margin-top: 16px; background: {{listBg}}; color: {{listInk}}">{{listLabel}}</button>
</div>
</sc-if>

<sc-if value="{{is.live}}" hint-placeholder-val="{{ false }}">
<div>
<div class="l" style="color: var(--teal)">✓ Listed</div>
<h2 style="margin: 8px 0 0; font-size: 26px; font-weight: 600; line-height: 1.2">Your page is live.</h2>
<p style="margin: 10px 0 0; max-width: 480px; line-height: 1.55; color: var(--ink2)">{{liveText}}</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px">
<a class="cta" href="Dashboard.dc.html" style="flex: 1 1 200px; width: auto">Open your dashboard →</a>
<a class="c" href="ProfileNew.dc.html" style="flex: 1 1 200px; justify-content: center; min-height: 48px; font-weight: 600">See a new coach’s page →</a>
</div>
<button class="c" onClick="{{restart}}" style="margin-top: 14px; color: var(--ink2)">Start the application again</button>
</div>
</sc-if>

</section>
</div>
</main>
${FOOT}
</div>`,
  logic: `${LIB}${FORM_LOGIC}
    const ORDER = ['you', 'creds', 'specialty', 'pricing', 'sent', 'ready', 'live'];
    const at = st.at || 0;
    const is = {}; ORDER.forEach((k, i) => { is[k] = i === at; });
    const role = st.role || 'trainer';
    const nutri = role === 'nutritionist';
    const price = st.price || 150, cap = st.cap || 20;
    const payouts = !!st.payouts, photo = !!st.photo, consent = !!st.consent, verify = !!st.verify;
    const offer = st.offer !== false;
    const leftToDo = (payouts ? 0 : 1) + (photo ? 0 : 1);
    const stageAt = at <= 3 ? 0 : at === 4 ? 1 : at === 5 ? 2 : 5;
    const stages = [
      ['Apply', 'Four steps, about ten minutes'],
      ['Shape reviews', 'Usually 2 to 3 business days, with a background check'],
      ['Get ready to list', 'Payouts, a photo and your price'],
      ['Make it yours', 'Your look, your spots, a launch offer'],
      ['Your page is live', 'Listed, marked New'],
    ].map(([label, sub], i) => ({ label, sub, mark: i < stageAt ? '✓' : String(i + 1), tone: i < stageAt ? T : i === stageAt ? I : R, ink: i <= stageAt ? I : I2 }));
    const tick = (on) => ({ mark: on ? '✓' : '', on: on ? 'true' : 'false', tone: on ? T : R });
    const todo = [
      ['Payouts', payouts ? 'Stripe is connected. Clients can pay you.' : 'Connect Stripe so clients can pay you', payouts, 'Connect', () => this.setState({ payouts: !payouts })],
      ['A photo', photo ? 'Your face is on your card.' : 'Pages without a photo are not listed', photo, 'Add photo', () => this.setState({ photo: !photo })],
      ['A monthly price', '$' + price + ' a month, from your application', true, 'Set', () => this.setState({ at: 3 })],
    ].map(([label, sub, on, act, go]) => ({ label, sub, mark: on ? '✓' : '', tone: on ? T : R, act: on ? (label === 'A monthly price' ? 'Change' : 'Undo') : act, actTone: on ? I2 : T, go }));
    return {
      is, inForm: at < 4,
      steps: stepper(['You', 'Credentials', 'Specialty', 'Availability & pricing'], at),
      roleWord: role,
      roles: [['trainer', 'Trainer'], ['nutritionist', 'Nutritionist']].map(([id, label]) => ({ label, on: id === role ? 'true' : 'false', bg: id === role ? 'var(--panel2)' : 'transparent', ink: id === role ? I : I2, pick: () => this.setState({ role: id, spec: '' }) })),
      stages, todo,
      isNutri: nutri,
      certHint: nutri ? 'Such as CNS, or your RD number' : 'Such as NASM-CPT or ACE',
      kinds: chips(st.kind || 'nutritionist', 'kind', [['nutritionist', 'Nutritionist'], ['rd', 'Dietitian (RD / RDN)']]),
      specs: chips(st.spec || '', 'spec', nutri
        ? [['sports', 'Sports nutrition'], ['weight', 'Weight management'], ['gut', 'Gut health'], ['plant', 'Plant-based'], ['clinical', 'Clinical'], ['family', 'Family meals']]
        : [['strength', 'Strength'], ['hyper', 'Hypertrophy'], ['power', 'Powerlifting'], ['endurance', 'Endurance'], ['mobility', 'Mobility'], ['crossfit', 'CrossFit']]),
      whos: chips(st.who || '', 'who', [['new', 'Beginners'], ['athletes', 'Athletes'], ['over50', 'Over 50'], ['natal', 'Pre- and postnatal']]),
      styles: chips(st.style || '', 'style', [['plan', 'Structured'], ['flex', 'Flexible'], ['data', 'Led by the numbers'], ['warm', 'Encouraging']]),
      caps: chips(String(cap), 'cap', [['10', '10'], ['20', '20'], ['30', '30'], ['40', '40']]).map((c, i) => Object.assign(c, { pick: () => this.setState({ cap: [10, 20, 30, 40][i] }) })),
      priceAsk: nutri ? 'Monthly plan, a month' : 'Monthly subscription, a month',
      prices: [95, 150, 250].map((p) => ({ label: '$' + p, on: p === price ? 'true' : 'false', bd: p === price ? T : R, ink: p === price ? T : I, bg: p === price ? 'var(--wash)' : 'transparent', pick: () => this.setState({ price: p }) })),
      intros: chips(st.intro || '15', 'intro', [['15', '15 minutes'], ['30', '30 minutes'], ['none', 'No intro']]),
      replies: chips(st.reply || 'day', 'reply', [['2h', 'A few hours'], ['day', 'The same day'], ['24h', '24 hours']]),
      verifyMark: tick(verify).mark, verifyMarkOn: tick(verify).on, verifyTone: tick(verify).tone,
      toggleVerify: () => this.setState({ verify: !verify }),
      consentMark: tick(consent).mark, consentMarkOn: tick(consent).on, consentTone: tick(consent).tone,
      toggleConsent: () => this.setState({ consent: !consent, nudge: false }),
      nudge: !!st.nudge && !consent,
      next: () => this.setState({ at: Math.min(3, at + 1) }),
      back: () => this.setState({ at: Math.max(0, at - 1) }),
      submit: () => this.setState(consent ? { at: 4, nudge: false } : { nudge: true }),
      approve: () => this.setState({ at: 5 }),
      readyTitle: leftToDo === 0 ? 'You are ready to list.' : leftToDo === 1 ? 'One thing left before you list.' : 'Two things left before you list.',
      offerOn: offer ? 'true' : 'false', offerTone: offer ? A : R, offerInk: offer ? A : I2,
      offerLabel: offer ? '✓ Launch offer: $' + Math.round(price * 0.76 / 5) * 5 + ' for your first 5 clients' : '＋ Add a launch offer for your first 5 clients',
      toggleOffer: () => this.setState({ offer: !offer }),
      listBg: leftToDo === 0 ? T : 'var(--panel2)', listInk: leftToDo === 0 ? 'var(--on)' : G,
      listLabel: leftToDo === 0 ? 'List my page' : 'Finish the list above first',
      list: () => this.setState(leftToDo === 0 ? { at: 6 } : {}),
      liveText: 'You are listed, marked New' + (offer ? ', with your launch offer showing' : '') + '. You take up to ' + cap + ' clients at $' + price + ' a month, and your first intro times are open.',
      restart: () => this.setState({ at: 0, payouts: false, photo: false, consent: false, nudge: false }),
    };`,
});

// ───────────────────────── Log in ─────────────────────────
const WHO = (href, who, text) => `<a class="p" href="${href}" style="flex: 1 1 200px; min-width: 0; display: block; padding: 14px 16px">
<span style="display: block; font-weight: 600; font-size: 16px">${who} →</span>
<span style="display: block; margin-top: 4px; font-size: 13px; line-height: 1.5; color: var(--ink2)">${text}</span>
</a>`;

export const login = page({
  title: 'Log in',
  css: WEB_CSS + FORM_CSS,
  props: { $preview: { width: 1440, height: 800 } },
  root: `<div id="top" class="bd" style="${ROOT(800)}">

${plainHeader('New to Shape?', 'Join free', 'Join.dc.html')}

<main style="flex: 1; display: flex; flex-direction: column; align-items: center; padding: 48px 20px 16px">
<div style="width: 100%; max-width: 520px">

<section class="p" style="padding: 24px">
<h1 style="margin: 0; font-size: 28px; font-weight: 600; line-height: 1.2">Log in</h1>
<p style="margin: 6px 0 18px; color: var(--ink2)">One door for members and coaches. Shape sends you to the right place.</p>
<div class="fs">
${FIELD('Email', 'you@example.com', 'email', '1 1 100%')}
${FIELD('Password', 'Your password', 'password', '1 1 100%')}
</div>
<button class="cta" style="margin-top: 18px">Log in</button>
<p style="margin: 12px 0 0; text-align: center; color: var(--ink2)">Forgot your password?</p>
</section>

<section style="margin-top: 16px; padding: 16px; border: 1px dashed var(--rule); border-radius: 8px">
<div class="l">In this preview, choose who you are</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px">
${WHO('MyToday.dc.html', 'A member', 'Lands back where they were, or on their own Today.')}
${WHO('Dashboard.dc.html', 'A coach', 'Lands on Today in the coach area.')}
</div>
</section>

<p style="margin: 16px 0 0; text-align: center; color: var(--ink2)">Want to coach on Shape? <a href="Apply.dc.html" style="color: var(--ink); font-weight: 600; text-decoration: underline; text-underline-offset: 3px">Apply to coach</a>.</p>

</div>
</main>
${FOOT}
</div>`,
  logic: `    return {};`,
});
