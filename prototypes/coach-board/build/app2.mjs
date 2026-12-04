// The app's ways in, and the coach's Clients and Business: first open, create account, the
// first questions, sign in, apply to coach, Shape's review, getting listed. Each mirrors the
// live app's steps (BSFirstRun, BSFirstRunSteps, iosAppBroadsheetProviderApply, BSProClients,
// BSCoachBusiness) in the Board look. The client names and the money are the website pages'.

export const SCREENS2 = ['welcome', 'join1', 'join2', 'inbox', 'intent', 'coaching', 'health', 'login', 'coachdoor', 'apply', 'sent', 'ready', 'clients', 'client', 'addclient', 'business'];

export const CSS2 = `
input{font:inherit;color:inherit}
input:focus-visible{outline:2px solid var(--teal);outline-offset:-2px}
.in{display:block;width:100%;box-sizing:border-box;min-height:48px;margin-top:6px;padding:0 12px;border:1px solid var(--rule);border-radius:8px;background:var(--panel);font-size:16px}
.in::placeholder{color:var(--ink3)}
.tk{display:flex;align-items:flex-start;gap:10px;width:100%;box-sizing:border-box;min-height:48px;margin-top:8px;padding:12px;text-align:left;background:none;border:1px solid var(--rule);border-radius:8px;line-height:1.4}
.lk{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;padding:0;background:none;border:0;font-weight:600;color:var(--teal)}`;

// Runs straight after the example coaches are defined: the goal picked in the first questions
// re-scores every coach's fit, so the whole app reads the same number.
export const PRE2 = `
    const GOALS = [['fat_loss', 'Lose fat', 'nutrition'], ['muscle', 'Build muscle', 'strength'], ['recomp', 'Recomp', 'strength'], ['maintain', 'Maintain', 'nutrition'], ['strength', 'Get stronger', 'strength'], ['endurance', 'Endurance', 'endurance'], ['mobility', 'Mobility', 'mobility'], ['athletic', 'Athletic performance', 'strength'], ['health', 'General health', 'mobility'], ['tone', 'Tone up', 'strength'], ['race', 'Run a race', 'endurance'], ['postpartum', 'Postpartum', 'mobility']];
    const goalRow = GOALS.find((g) => g[0] === st.goal);
    const myCat = goalRow ? goalRow[2] : 'strength';
    const myGoal = goalRow ? goalRow[1] : 'Build strength';
    if (goalRow) RANKED.forEach((c) => {
      const base = myCat === 'strength' ? c.fit : c.goal === myCat ? 80 + (seed(c.id + myCat) % 15) : 36 + (seed(c.id + myCat) % 22);
      const lean = (st.want === 'trainer' && c.kind === 'Trainer') || (st.want === 'nutritionist' && c.kind === 'Nutritionist') ? 3 : 0;
      c.fit = Math.min(97, base + lean);
    });`;

export const more = ({ IF, FOR, title, backBar, CHIPS, SECTION, NOTE, EXAMPLE, KV, AVATAR, coachTabs }) => {
  const BAR = (right = '') => `<div style="flex: none; display: flex; align-items: center; min-height: 52px; padding: 0 12px 0 4px">
<button class="bk" onClick="{{back}}" aria-label="Back">←</button>
<span style="flex: 1"></span>
${right}
</div>`;
  const HL = (kicker, pre, accent, sub = '') => `<div class="l" style="color: var(--teal)">${kicker}</div>
<h1 style="margin: 6px 0 0; font-size: 34px; font-weight: 600; line-height: 1.08">${pre} <span style="color: var(--teal)">${accent}</span></h1>
${sub ? `<p style="margin: 10px 0 0; line-height: 1.5; color: var(--ink2)">${sub}</p>` : ''}`;
  const FIELD = (label, hint, type = 'text') => `<label style="display: block; margin-top: 14px"><span class="l">${label}</span><input class="in" type="${type}" placeholder="${hint}"></label>`;
  const ASK = (q, list, n) => `<div style="margin-top: 18px">
<div class="l">${q}</div>
<div role="group" aria-label="${q}" style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px">
${CHIPS(list, n)}
</div>
</div>`;
  const TICK = (path, text) => `<button class="tk" onClick="{{${path}.flip}}" role="checkbox" aria-checked="{{${path}.on}}" style="border-color: {{${path}.tone}}">
<span aria-hidden="true" class="n" style="flex: none; width: 20px; height: 20px; border: 1px solid {{${path}.tone}}; border-radius: 4px; display: grid; place-items: center; font-size: 12px; color: var(--teal)">{{${path}.mark}}</span>
<span>${text}</span>
</button>`;
  const HOW = `<div role="group" aria-label="How to sign in" style="display: flex; gap: 6px; margin-top: 18px">
<span class="c" style="flex: 1; border-color: var(--teal); color: var(--teal); background: var(--wash); font-weight: 600">Email</span>
<span class="c" style="flex: 1; color: var(--ink3)">Phone</span>
</div>`;
  const MARK = '<svg width="56" height="46" viewBox="0 0 22 18" aria-hidden="true"><path d="M2 1l9 5-9 5z" style="fill: currentColor"></path><path d="M20 8l-8 4.5 8 4.5z" style="fill: var(--teal)"></path></svg>';
  const PAD = 'box-sizing: border-box; padding: 4px 20px 0';
  const NEW = '<span class="l" style="color: var(--amber)">New</span>';

  // ───────────────────────── Member: first open ─────────────────────────
  const tile = (label, col, star = false) => `<div class="p" style="position: relative; grid-column: ${col}; min-width: 0; padding: 14px 4px 12px; font-weight: 600; font-size: 13.5px">${star ? '<span aria-hidden="true" style="position: absolute; top: 5px; right: 8px; font-size: 11px; color: var(--teal)">✦</span>' : ''}${label}</div>`;
  const welcome = `<div class="sc" style="display: flex; flex-direction: column">
<div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 40px 26px 18px">
${MARK}
<h1 style="margin: 22px 0 0; font-size: 38px; font-weight: 600; line-height: 1.05">Don’t climb <span style="color: var(--teal)">alone.</span></h1>
<p style="margin: 12px 0 0; max-width: 30ch; font-size: 15px; line-height: 1.5; color: var(--ink2)">Training, nutrition, music and real coaches in one app. Free to join.</p>
<div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; width: 100%; margin-top: 22px">
${tile('Training', '1 / span 2')}
${tile('Nutrition', '3 / span 2')}
${tile('Coaches', '5 / span 2')}
${tile('Community', '2 / span 2')}
${tile('Music', '4 / span 2', true)}
</div>
</div>
<div class="p" style="display: flex; flex-direction: column; gap: 10px; margin: 0 10px; padding: 18px 16px 14px">
<button class="cta" onClick="{{ob.toJoin}}">Create a free account</button>
<button class="c" onClick="{{ob.toLogin}}" style="width: 100%; min-height: 50px; font-weight: 600; font-size: 16px">Sign in</button>
<div style="text-align: center; font-size: 13px; line-height: 1.45; color: var(--ink3)"><span aria-hidden="true" style="color: var(--teal)">✦</span> Membership · $5/mo adds Nora and Shape Radio. Included while a coach on Shape coaches you.</div>
<div class="l" style="text-align: center">Free account · no card</div>
</div>
${EXAMPLE}
</div>`;

  const join1 = `${BAR(`<button class="c" onClick="{{ob.toCoachDoor}}" style="min-height: 40px; border-radius: 20px; color: var(--teal)">Apply to coach</button>`)}
<div class="sc" style="${PAD}">
${HL('Step 1 of 2 · Identity', 'Join', 'Shape.')}
${HOW}
${FIELD('Name', 'Your name')}
${FIELD('Date of birth', 'MM / DD / YYYY')}
<div style="margin-top: 6px; font-size: 12.5px; color: var(--ink3)">Shape is for adults 18 and over.</div>
${FIELD('Handle', '@your.handle')}
<div style="margin-top: 6px; font-size: 12.5px; color: var(--ink3)">Your Shape handle: letters · numbers · . _</div>
<button class="cta" onClick="{{ob.toJoin2}}" style="margin-top: 20px">Continue</button>
<button class="lk" onClick="{{ob.toLogin}}" style="margin-top: 6px">Have an account? Sign in</button>
${EXAMPLE}
</div>`;

  const join2 = `${BAR()}
<div class="sc" style="${PAD}">
${HL('Step 2 of 2 · Credentials', 'Join', 'Shape.')}
<div class="p" style="display: flex; align-items: center; gap: 10px; margin-top: 18px; padding: 4px 4px 4px 14px">
<span style="flex: 1; min-width: 0; font-weight: 600">Jamie Park · <span style="color: var(--ink2)">@jamie.park</span></span>
<button class="c" onClick="{{back}}" style="border: 0; color: var(--teal)">Edit</button>
</div>
${FIELD('Email', 'you@example.com', 'email')}
${FIELD('Password', 'At least 8 characters', 'password')}
<p style="margin: 16px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">By joining, you agree to Shape’s Terms of Service and Privacy Policy. <span style="color: var(--teal)">Terms</span> · <span style="color: var(--teal)">Privacy</span></p>
<button class="cta" onClick="{{ob.toInbox}}" style="margin-top: 16px">Create account</button>
<div class="l" style="margin-top: 12px; text-align: center">Free · no card asked for</div>
${EXAMPLE}
</div>`;

  const inbox = `${BAR()}
<div class="sc" style="${PAD}">
${HL('One more step', 'Check your', 'inbox.', 'We sent a verification link to jamie@example.com. Open it on this phone and you are signed in.')}
<button class="c" onClick="{{ob.resend}}" style="width: 100%; margin-top: 22px">{{ob.resendLabel}}</button>
<button class="lk" onClick="{{ob.toLogin}}" style="margin-top: 6px">Back to sign in</button>
<div class="p" style="margin-top: 24px; padding: 14px; border-style: dashed">
<div class="l">Only in this preview</div>
<button class="cta" onClick="{{ob.toIntent}}" style="margin-top: 10px">I opened the link →</button>
</div>
${EXAMPLE}
</div>`;

  const intent = `<div class="sc" style="${PAD}; padding-top: 36px">
${IF('ob.asking', `<div>
<h1 style="margin: 0; font-size: 30px; font-weight: 600; line-height: 1.1">What brings you here <span style="color: var(--teal)">today</span>?</h1>
<p style="margin: 10px 0 0; line-height: 1.5; color: var(--ink2)">Pick the one that fits best. It shapes your plan, your coach match, and what each day leads with. You can change it anytime.</p>
<div role="group" aria-label="Your goal" style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 18px">
${CHIPS('ob.goals', 12)}
<span class="c" style="border-style: dashed; color: var(--ink2)">＋ Your own goal</span>
</div>
<div class="p" style="margin-top: 18px; padding: 12px 14px">
<div style="font-weight: 600"><span aria-hidden="true" style="color: var(--teal)">✦</span> Set up with Nora</div>
<div style="margin-top: 2px; font-size: 12.5px; line-height: 1.45; color: var(--ink2)">Tell her about you and she fills it all in. You check it before anything is saved.</div>
</div>
<button class="lk" onClick="{{ob.toCoaching}}" style="margin-top: 10px; color: var(--ink2)">Skip for now →</button>
</div>`, true)}
${IF('ob.picked', `<div style="padding-top: 60px">
<div class="l" style="color: var(--teal)">{{ob.goalLabel}}</div>
<h1 style="margin: 8px 0 0; font-size: 30px; font-weight: 600; line-height: 1.15">You’re becoming <span style="color: var(--teal)">{{ob.identity}}</span>.</h1>
<p style="margin: 12px 0 0; line-height: 1.55; color: var(--ink2)">Every workout, meal, and check-in is a vote for that person. We build the plan, you keep showing up.</p>
<div class="p" style="margin-top: 18px; padding: 12px 14px; border-color: var(--teal)">
<div class="l" style="color: var(--teal)">Your best fits so far</div>
${FOR('ob.fits', 'c', 3, `<div style="display: flex; align-items: center; gap: 10px; padding-top: 10px">
<span aria-hidden="true" style="${AVATAR(32, 12)}">{{c.ini}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{c.name}}</span><span style="display: block; font-size: 12px; color: var(--ink3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{c.role}}</span></span>
<span class="n" style="flex: none; font-weight: 600; color: var(--teal)">{{c.fit}}</span>
</div>`)}
</div>
<button class="cta" onClick="{{ob.toCoaching}}" style="margin-top: 20px">Let’s go →</button>
<button class="lk" onClick="{{ob.clearGoal}}" style="margin-top: 6px; color: var(--ink2)">Change</button>
</div>`)}
${EXAMPLE}
</div>`;

  const coaching = `${BAR()}
<div class="sc" style="${PAD}">
<h1 style="margin: 0; font-size: 28px; font-weight: 600; line-height: 1.15">Are you looking for personal coaching?</h1>
<p style="margin: 10px 0 0; line-height: 1.5; color: var(--ink2)">A coach builds your plan and checks in with you. You can add one any time, and the app works without one. If you want a coach, a short health screening comes next, so they can train you safely.</p>
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 20px">
${FOR('ob.wants', 'w', 3, `<button class="c" onClick="{{w.pick}}" style="width: 100%; min-height: 52px; justify-content: space-between; font-weight: 600; font-size: 15px">{{w.label}}<span aria-hidden="true" style="color: var(--teal)">→</span></button>`)}
</div>
<button class="lk" onClick="{{ob.notNow}}" style="margin-top: 10px; color: var(--ink2)">Not right now</button>
<p style="margin: 14px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">Your account stays free either way. Membership is $5 a month, and it is included while a coach on Shape coaches you.</p>
${EXAMPLE}
</div>`;

  const hrow = (label, sub) => `<div style="display: flex; align-items: center; gap: 10px; min-height: 48px; border-top: 1px solid var(--rule)"><span style="flex: 1; min-width: 0">${label}</span><span class="l">${sub}</span></div>`;
  const health = `${BAR()}
<div class="sc" style="${PAD}">
${HL('Before a coach trains you', 'Your health', 'profile.', 'A quick safety screen (PAR-Q), so a coach can train you safely. It stays as it is today; the questions are not redrawn here.')}
<div style="margin-top: 16px">
${hrow('Health screening', 'Answer all 7')}
${hrow('Prescription medication', 'Required')}
${hrow('GLP-1', 'Required')}
${hrow('Allergies', 'Required')}
${hrow('Pregnancy', 'Required')}
${hrow('Conditions, injuries', 'Optional')}
${hrow('Emergency contact', 'Optional')}
</div>
${TICK('ob.health', 'I confirm these answers are accurate, and I understand they are shared with coaches I hire on Shape for my safety.')}
${IF('ob.nudge', `<div style="margin-top: 8px; font-size: 12.5px; color: var(--amber)">Tick the box to go on.</div>`)}
<button class="cta" onClick="{{ob.enter}}" style="margin-top: 14px">Save and enter Shape</button>
${EXAMPLE}
</div>`;

  const login = `${BAR()}
<div class="sc" style="${PAD}">
${HL('Sign in', 'Welcome', 'back.')}
${HOW}
${FIELD('Email or @handle', 'you@example.com')}
<label style="display: block; margin-top: 14px"><span style="display: flex; align-items: baseline"><span class="l">Password</span><span style="margin-left: auto; font-size: 12.5px; color: var(--teal)">Forgot password?</span></span><input class="in" type="password" placeholder="Your password"></label>
<button class="cta" onClick="{{ob.signIn}}" style="margin-top: 20px">Sign in</button>
<button class="lk" onClick="{{ob.toJoin}}" style="margin-top: 6px">New here? Join Shape</button>
<p style="margin: 14px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">Members and coaches sign in here. A coach lands on Today, a member where they left off.</p>
${EXAMPLE}
</div>`;

  // ───────────────────────── Coach: the way in ─────────────────────────
  const coachdoor = `${BAR()}
<div class="sc" style="${PAD}">
${HL('For coaches', 'Coach on', 'Shape.', 'Apply to coach on Shape. It’s free to join, and you set your own rates.')}
<section class="p" style="margin-top: 18px; padding: 14px">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">What you would keep</span><span style="margin-left: auto">${NEW}</span></div>
<div class="l" style="margin-top: 12px">Your monthly price</div>
<div style="display: flex; gap: 6px; margin-top: 8px">
${FOR('cd.prices', 'm', 3, `<button class="c" onClick="{{m.pick}}" style="flex: 1; font-weight: 600; border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>`)}
</div>
<div style="display: flex; align-items: baseline; gap: 8px; margin-top: 14px"><span class="n" style="font-size: 30px; font-weight: 600; line-height: 1; color: var(--teal)">{{cd.big}}</span><span style="color: var(--ink2)">a month, a year in</span></div>
<div style="margin-top: 10px">
${KV('cd.lines')}
</div>
<p style="margin: 6px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">Shape’s fee is 15% on clients who sign up through Shape, and 0% on your own client list. The list takes names for your first 60 days.</p>
</section>
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 16px">
<button class="cta" onClick="{{cd.asTrainer}}">Apply as a trainer →</button>
<button class="c" onClick="{{cd.asNutri}}" style="width: 100%; min-height: 50px; font-weight: 600; font-size: 16px">Apply as a nutritionist →</button>
</div>
<p style="margin: 12px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">Seven steps. Shape reviews every application, usually in 2 to 3 business days, with a background check.</p>
${EXAMPLE}
</div>`;

  const H2 = (h, sub = '') => `<h1 style="margin: 0; font-size: 26px; font-weight: 600; line-height: 1.15">${h}</h1>${sub ? `
<p style="margin: 8px 0 0; line-height: 1.5; color: var(--ink2)">${sub}</p>` : ''}`;
  const apply = `<div style="flex: none; padding: 0 12px 10px 4px">
<div style="display: flex; align-items: center; min-height: 52px">
<button class="bk" onClick="{{back}}" aria-label="Back">←</button>
<span class="l" style="color: var(--teal)">Step {{ap.n}} of 7 · {{ap.kind}} application</span>
</div>
<div aria-hidden="true" style="display: flex; gap: 4px; padding-left: 12px">
${FOR('ap.segs', 's', 7, '<span style="flex: 1; height: 3px; border-radius: 2px; background: {{s.bg}}"></span>')}
</div>
</div>
<div class="sc" style="box-sizing: border-box; padding: 10px 20px 0">
${IF('ap.is.role', `<div>
${H2('Coach on Shape.', 'Free to join. Set your own prices, publish programs and sell sessions once Shape has reviewed you.')}
<div class="l" style="margin-top: 18px">What do you coach?</div>
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 8px">
${FOR('ap.roles', 'r', 2, `<button class="tk" onClick="{{r.pick}}" aria-pressed="{{r.on}}" style="margin-top: 0; padding: 14px; border-color: {{r.bd}}; background: {{r.bg}}"><span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; font-size: 16px">{{r.label}}</span><span style="display: block; margin-top: 2px; font-size: 12.5px; color: var(--ink2)">{{r.sub}}</span></span><span aria-hidden="true" class="n" style="flex: none; color: var(--teal)">{{r.mark}}</span></button>`)}
</div>
${IF('ap.isNutri', ASK('Professional type', 'ap.kinds', 2))}
<div class="p" style="margin-top: 16px; padding: 12px 14px">
<div style="font-weight: 600"><span aria-hidden="true" style="color: var(--teal)">✦</span> Fill it in with Nora</div>
<div style="margin-top: 2px; font-size: 12.5px; line-height: 1.45; color: var(--ink2)">Tell her about your practice and she fills in the seven steps. You check each one.</div>
</div>
</div>`, true)}
${IF('ap.is.you', `<div>
${H2('About you.')}
${FIELD('First name', 'First name')}
${FIELD('Last name', 'Last name')}
${FIELD('Email', 'you@example.com', 'email')}
${FIELD('Phone', '+1 555 123 4567', 'tel')}
${FIELD('Date of birth', 'MM / DD / YYYY')}
${FIELD('City, state / country', 'Brooklyn, NY')}
${FIELD('Time zone', 'Eastern Time')}
${FIELD('Social handles', '@yourname')}
<label style="display: block; margin-top: 14px"><span class="l">{{ap.whyLabel}}</span><textarea placeholder="A few lines is plenty" style="display: block; width: 100%; box-sizing: border-box; height: 88px; margin-top: 6px; padding: 12px; border: 1px solid var(--rule); border-radius: 8px; background: var(--panel); font-size: 16px; resize: none"></textarea></label>
</div>`)}
${IF('ap.is.creds', `<div>
${H2('Your credentials.')}
<label style="display: block; margin-top: 14px"><span class="l">Primary certification</span><input class="in" type="text" placeholder="NASM, ACE, CSCS, or your RD number"></label>
${FIELD('Expiration / renewal', 'MM / YYYY')}
${FIELD('Degree / school', 'Optional')}
${ASK('Years of professional experience', 'ap.years', 7)}
${ASK('Liability insurance', 'ap.insured', 3)}
${FIELD('Previous platforms', 'Where you have coached online')}
<div style="margin-top: 8px">
${TICK('ap.verify', 'I understand my credentials may be verified by Shape’s trust team.')}
</div>
</div>`)}
${IF('ap.is.docs', `<div>
${H2('Your documents.', 'Your resume, certificates and insurance, for the review to check.')}
<div style="margin-top: 14px">
${FOR('ap.docs', 'd', 5, `<div style="display: flex; align-items: center; gap: 10px; padding: 8px 0; border-top: 1px solid var(--rule)">
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{d.label}}</span><span style="display: block; font-size: 12px; color: var(--ink3)">{{d.sub}}</span></span>
<button class="c" onClick="{{d.add}}" style="border-color: {{d.bd}}; color: {{d.tone}}">{{d.act}}</button>
</div>`)}
</div>
<p style="margin: 10px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">PDF, DOC or image. Up to 10 MB a file and 75 MB in all.</p>
</div>`)}
${IF('ap.is.spec', `<div>
${H2('Your specialty.')}
${ASK('Primary specialty', 'ap.specs', 9)}
${ASK('Populations you work best with', 'ap.whos', 4)}
${ASK('Coaching style', 'ap.styles', 4)}
</div>`)}
${IF('ap.is.rates', `<div>
${H2('Your rates.', 'What you charge, and how many clients you take on.')}
<div style="margin-top: 18px">
<div class="l">{{ap.priceAsk}}</div>
<div style="display: flex; gap: 6px; margin-top: 8px">
${FOR('ap.prices', 'm', 3, `<button class="c" onClick="{{m.pick}}" style="flex: 1; font-weight: 600; border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>`)}
</div>
</div>
<div class="p" style="margin-top: 12px; padding: 12px 14px; border-color: var(--teal)">
<div style="display: flex; align-items: baseline; gap: 8px"><span class="l" style="color: var(--teal)">What you would keep</span><span style="margin-left: auto">${NEW}</span></div>
<div style="display: flex; align-items: baseline; gap: 8px; margin-top: 8px"><span class="n" style="font-size: 24px; font-weight: 600; line-height: 1">{{ap.keepBig}}</span><span style="color: var(--ink2)">a month, when full</span></div>
<div style="margin-top: 6px; font-size: 12.5px; line-height: 1.5; color: var(--ink2)">{{ap.keep}}</div>
</div>
<label style="display: block; margin-top: 14px"><span class="l">{{ap.sessionAsk}}</span><input class="in" type="text" inputmode="numeric" placeholder="55"></label>
${ASK('1-on-1 sessions', 'ap.oneOnOne', 2)}
${ASK('Free intro', 'ap.intros', 3)}
${ASK('Max clients', 'ap.caps', 4)}
${ASK('Accepting clients', 'ap.accepting', 3)}
${ASK('Response time', 'ap.replies', 3)}
</div>`)}
${IF('ap.is.review', `<div>
${H2('Review and send.')}
<div class="p" style="margin-top: 14px">
${FOR('ap.sections', 's', 6, `<div style="display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 4px 0 14px; border-top: 1px solid var(--rule)">
<span class="n" aria-hidden="true" style="flex: none; color: var(--teal)">✓</span>
<span style="flex: 1; min-width: 0; font-weight: 600">{{s.label}}</span>
<button class="c" onClick="{{s.edit}}" style="border: 0; color: var(--teal)">Edit</button>
</div>`)}
</div>
<div class="l" style="margin-top: 18px">Agreements</div>
<p style="margin: 6px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink2)">Background checks are required before a coach profile can go live. Shape uses Checkr; the review team sends the screening invite after reviewing your application.</p>
${TICK('ap.a1', 'I agree to the {{ap.agreeWord}} Agreement and Terms of Service.')}
${TICK('ap.a2', 'I agree to Shape’s code of conduct.')}
${TICK('ap.a3', 'I consent to a required background check through Shape’s screening partner before my coach profile can go live.')}
${IF('ap.nudge', `<div style="margin-top: 8px; font-size: 12.5px; color: var(--amber)">Tick all three to send.</div>`)}
</div>`)}
${EXAMPLE}
</div>
<div style="flex: none; padding: 10px 16px 14px; border-top: 1px solid var(--rule); background: var(--panel)">
<button class="cta" onClick="{{ap.next}}">{{ap.cta}}</button>
<div style="margin-top: 8px; text-align: center; font-size: 12.5px; color: var(--ink3)">{{ap.foot}}</div>
</div>`;

  const sent = `<div class="sc" style="${PAD}; padding-top: 44px">
${HL('Sent', 'Application', 'sent.', 'Thanks, Jordan. Here is where it stands.')}
<div class="p" style="margin-top: 18px">
${FOR('rd.stages', 's', 4, `<div style="display: flex; gap: 12px; padding: 12px 14px; border-top: 1px solid var(--rule)">
<span class="n" aria-hidden="true" style="flex: none; width: 24px; height: 24px; border: 1px solid {{s.tone}}; border-radius: 50%; display: grid; place-items: center; font-size: 12px; color: {{s.tone}}">{{s.mark}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600; color: {{s.ink}}">{{s.label}}</span><span style="display: block; margin-top: 1px; font-size: 12.5px; color: var(--ink3)">{{s.sub}}</span></span>
</div>`)}
</div>
<p style="margin: 14px 0 0; line-height: 1.5; color: var(--ink2)"><b style="font-weight: 600; color: var(--ink)">Usually 2–3 business days.</b> We’ll email you, and you can see where it stands in Settings, under Coach on Shape.</p>
<button class="cta" onClick="{{rd.done}}" style="margin-top: 18px">Done</button>
<span class="lk" style="margin-top: 4px; color: var(--ink2)">✦ Ask Nora a question</span>
<div class="p" style="margin-top: 16px; padding: 14px; border-style: dashed">
<div class="l">Only in this preview</div>
<button class="c" onClick="{{rd.approve}}" style="width: 100%; margin-top: 10px; color: var(--teal); border-color: var(--teal)">Skip ahead: Shape approved you →</button>
</div>
${EXAMPLE}
</div>`;

  const ready = `${backBar('Your practice')}
<div class="sc">
${IF('rd.waiting', `<div style="padding: 16px 16px 0">
<div class="l" style="color: var(--amber)">Not in the marketplace yet · {{rd.leftLine}}</div>
<h2 class="h2" style="margin-top: 6px; font-size: 22px; line-height: 1.2">You’re approved. Now get listed.</h2>
<p style="margin: 8px 0 0; line-height: 1.5; color: var(--ink2)">Members can’t find or subscribe to you until your listing has:</p>
</div>`, true)}
${IF('rd.live', `<div style="padding: 16px 16px 0">
<div class="l" style="color: var(--teal)">Live · on the Board, marked New</div>
<h2 class="h2" style="margin-top: 6px; font-size: 22px; line-height: 1.2">Your listing is in the marketplace.</h2>
<p style="margin: 8px 0 0; line-height: 1.5; color: var(--ink2)">{{rd.liveText}}</p>
</div>`)}
<div class="p" style="margin: 14px 16px 0">
${FOR('rd.rows', 't', 3, `<div style="display: flex; align-items: center; gap: 10px; padding: 10px 8px 10px 14px; border-top: 1px solid var(--rule)">
<span class="n" aria-hidden="true" style="flex: none; width: 22px; height: 22px; border: 1px solid {{t.tone}}; border-radius: 50%; display: grid; place-items: center; font-size: 12px; color: var(--teal)">{{t.mark}}</span>
<span style="flex: 1; min-width: 0"><span style="display: block; font-weight: 600">{{t.label}}</span><span style="display: block; font-size: 12.5px; color: var(--ink2)">{{t.sub}}</span></span>
${IF('t.hasAct', `<button class="c" onClick="{{t.go}}" style="color: {{t.actTone}}">{{t.act}}</button>`, true)}
</div>`)}
</div>
${IF('rd.live', `<div style="display: flex; flex-direction: column; gap: 8px; padding: 14px 16px 0">
<button class="cta" onClick="{{rd.toMyPage}}">Make it yours</button>
<button class="c" onClick="{{rd.toNew}}" style="width: 100%">See how a new coach’s page looks</button>
</div>`)}
<section class="p" style="margin: 14px 16px 0; padding: 14px">
<div class="l" style="color: var(--teal)">Your existing clients · 0% fee</div>
<p style="margin: 6px 0 0; line-height: 1.5; color: var(--ink2)">Clients you coached before Shape pay no Shape fee. List them by the email they use on Shape. You can add or remove people until 2 Feb 2027, 60 days from joining; after that the list is fixed.</p>
<button class="c" onClick="{{rd.toList}}" style="width: 100%; margin-top: 10px">List my existing clients</button>
</section>
${NOTE('Everyone else who signs up through Shape, from the Board, your link or an invite, pays Shape’s 15%.')}
${EXAMPLE}
</div>`;

  // ───────────────────────── Coach: Clients ─────────────────────────
  const clients = `${title('Clients', '38 of 42 spots')}
<div class="sc">
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding: 6px 16px 0">
${FOR('cl.stats', 's', 3, `<div class="p" style="padding: 10px 12px">
<div class="l">{{s.k}}</div>
<div class="n" style="margin-top: 5px; font-size: 20px; font-weight: 600; color: {{s.tone}}">{{s.v}}</div>
</div>`)}
</div>
<div class="hs" style="padding-top: 12px">
${CHIPS('cl.views', 4)}
</div>
<div style="display: flex; gap: 8px; padding: 10px 16px 12px">
<input class="in" type="search" placeholder="Search 38 clients" aria-label="Search clients" style="flex: 1; min-width: 0; margin-top: 0; min-height: 44px; font-size: 14px">
<button class="c" onClick="{{cl.add}}" aria-label="Add a client" style="color: var(--teal); border-color: var(--teal)">＋ Add</button>
</div>
${FOR('cl.rows', 'r', 12, `<div>
${IF('r.hasHead', `<div class="l" style="padding: 14px 16px 8px; color: var(--ink)">{{r.head}}</div>`, true)}
<button class="rw" onClick="{{r.open}}" style="align-items: flex-start; padding-top: 12px; padding-bottom: 12px">
<span aria-hidden="true" style="${AVATAR(36, 13)}">{{r.ini}}</span>
<span style="flex: 1; min-width: 0">
<span style="display: flex; align-items: baseline; gap: 8px"><span style="font-weight: 600">{{r.name}}</span><span class="l" style="color: {{r.tone}}">{{r.status}}</span></span>
<span style="display: block; margin-top: 3px; font-size: 12.5px; line-height: 1.4; color: var(--ink2)">{{r.why}}</span>
<span class="l" style="display: block; margin-top: 6px">{{r.plan}} · {{r.from}}</span>
</span>
<span style="flex: none; text-align: right"><span class="n" style="display: block; font-size: 14px; font-weight: 600; color: {{r.keptTone}}">{{r.kept}}</span><span class="l" style="display: block; margin-top: 2px">Kept</span></span>
</button>
</div>`)}
${IF('cl.more', NOTE('20 more on track, not listed in this example.'))}
${IF('cl.none', NOTE('Nobody has left in this example. Past clients show here, with what they did while they were with you.'))}
${EXAMPLE}
</div>
${coachTabs('clients')}`;

  const client = `${backBar('{{cx.name}}')}
<div class="sc">
<div style="${SECTION}">
<div class="l" style="color: {{cx.tone}}">{{cx.status}}</div>
<p style="margin: 6px 0 0; font-size: 16px; line-height: 1.45">{{cx.why}}</p>
</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; ${SECTION}">
${FOR('cx.stats', 's', 3, `<div>
<div class="l">{{s.k}}</div>
<div class="n" style="margin-top: 5px; font-size: 18px; font-weight: 600">{{s.v}}</div>
</div>`)}
</div>
<div style="${SECTION}">
<div class="l">Sessions kept · last six weeks</div>
<div role="img" aria-label="{{cx.barsLabel}}" style="display: flex; align-items: flex-end; gap: 4px; height: 72px; margin-top: 10px">
${FOR('cx.bars', 'b', 12, '<span style="flex: 1; height: {{b.h}}; border-radius: 2px; background: {{b.bg}}"></span>')}
</div>
</div>
<div style="padding: 6px 16px; border-bottom: 1px solid var(--rule)">
${KV('cx.lines')}
</div>
<div style="display: flex; flex-direction: column; gap: 8px; padding: 14px 16px 0">
<span class="cta" style="background: var(--teal)">Message {{cx.first}}</span>
<span class="c" style="width: 100%; color: var(--ink2)">Open the full profile · as today</span>
</div>
${EXAMPLE}
</div>`;

  const addclient = `${backBar('Add a client')}
<div class="sc" style="box-sizing: border-box; padding: 16px 16px 0">
<h2 class="h2" style="font-size: 24px">Add a client.</h2>
<p style="margin: 6px 0 0; line-height: 1.5; color: var(--ink2)">Clients join your roster by subscribing to you.</p>
<label style="display: block; margin-top: 16px"><span class="l">Invite a member on Shape</span><input class="in" type="search" placeholder="Search by name"></label>
<div class="l" style="margin-top: 16px">Send your link</div>
<div style="display: flex; gap: 6px; margin-top: 8px">
<span class="c" style="flex: 1">Email it</span>
<span class="c" style="flex: 1">Text it</span>
<span class="c" style="flex: 1">Share</span>
<button class="c" onClick="{{ad.copy}}" style="flex: 1; color: {{ad.copyTone}}">{{ad.copyLabel}}</button>
</div>
<div class="p" style="margin-top: 14px; padding: 12px 14px; border-color: var(--amber)">
<div class="l" style="color: var(--amber)">Shape’s fee</div>
<div style="margin-top: 4px; line-height: 1.5">Clients who sign up through Shape pay Shape’s 15%, whether they found you here or came from your invite or link. They join Shape as members at $5/mo. Clients you coached before Shape pay no Shape fee: list them below.</div>
</div>
<section class="p" style="margin-top: 14px; padding: 14px">
<div style="display: flex; align-items: baseline; gap: 8px"><h3 class="h2" style="font-size: 16px">Your existing clients</h3><span class="n" style="margin-left: auto; font-size: 13px; color: var(--teal)">{{ad.count}}</span></div>
<p style="margin: 6px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink2)">Clients you coached before Shape pay no Shape fee. List them by the email they use on Shape. You can add or remove people until 2 Feb 2027; after that the list is fixed.</p>
<label style="display: block; margin-top: 12px"><span class="l">Their emails</span><input class="in" type="text" placeholder="one@example.com, two@example.com"></label>
<button class="c" onClick="{{ad.add}}" style="width: 100%; margin-top: 10px; color: {{ad.addTone}}; border-color: {{ad.addBd}}">{{ad.addLabel}}</button>
</section>
${EXAMPLE}
</div>`;

  // ───────────────────────── Coach: Business ─────────────────────────
  const BARS = (list, n) => FOR(list, 'b', n, `<div style="padding-top: 10px">
<div style="display: flex; justify-content: space-between; gap: 10px"><span>{{b.k}}</span><span class="n" style="font-size: 13px">{{b.v}}</span></div>
<span aria-hidden="true" style="display: block; height: 4px; margin-top: 5px; border-radius: 2px; background: var(--seat); overflow: hidden"><span style="display: block; height: 100%; width: {{b.w}}; background: {{b.tone}}"></span></span>
</div>`);
  const business = `${backBar('Business', '<span class="l">Your practice</span>')}
<div class="sc">
<div style="display: flex; gap: 6px; padding: 12px 16px">
${FOR('bz.tabs', 'm', 3, `<button class="c" onClick="{{m.pick}}" style="flex: 1; font-weight: 600; border-color: {{m.bd}}; color: {{m.ink}}; background: {{m.bg}}">{{m.label}}</button>`)}
</div>
${IF('bz.money', `<div>
<section class="p" style="margin: 0 16px; padding: 14px">
<div class="l">You keep this month</div>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px"><span class="n" style="font-size: 32px; font-weight: 600; line-height: 1">$5,460</span><span class="n" style="font-size: 12px; color: var(--teal)">▲ $380 on last month</span></div>
<svg viewBox="0 0 330 96" preserveAspectRatio="none" role="img" aria-label="What you kept each month over the last twelve months, rising from $3,120 to $5,460" style="display: block; width: 100%; height: 96px; margin-top: 12px">
<polygon points="{{bz.area}}" style="fill: var(--wash)"></polygon>
<polyline points="{{bz.line}}" style="fill: none; stroke: var(--teal); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke"></polyline>
</svg>
<div class="l" style="display: flex; justify-content: space-between; margin-top: 6px"><span>12 months ago</span><span>This month</span></div>
</section>
<section class="p" style="margin: 12px 16px 0; padding: 14px">
<div class="l" style="color: var(--teal)">Next payout</div>
<div style="margin-top: 6px; font-size: 16px; line-height: 1.4">The next payout, <b class="n" style="font-weight: 600">$1,320</b>, lands Friday.</div>
<span class="c" style="width: 100%; margin-top: 12px; color: var(--ink2)">Open your Stripe ↗</span>
</section>
<section class="p" style="margin: 12px 16px 0; padding: 8px 14px">
${KV('bz.lines')}
<div style="display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid var(--rule); font-weight: 600"><span>You keep</span><span class="n">$5,460</span></div>
</section>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; padding: 12px 16px 0">
<div class="p" style="padding: 12px"><div class="l">Renewing this week</div><div class="n" style="margin-top: 6px; font-size: 22px; font-weight: 600">4</div><div style="margin-top: 2px; font-size: 12px; color: var(--ink3)">worth $720</div></div>
<div class="p" style="padding: 12px"><div class="l">Money at risk</div><div class="n" style="margin-top: 6px; font-size: 22px; font-weight: 600; color: var(--amber)">$360</div><div style="margin-top: 2px; font-size: 12px; color: var(--ink3)">2 clients gone quiet</div></div>
</div>
<div class="l" style="padding: 18px 16px 8px">Paid out</div>
${FOR('bz.payouts', 'p', 4, `<div style="display: flex; justify-content: space-between; gap: 12px; padding: 12px 16px; border-top: 1px solid var(--rule)"><span style="color: var(--ink2)">{{p.when}}</span><span class="n">{{p.v}}</span></div>`)}
</div>`, true)}
${IF('bz.plan', `<div>
<section class="p" style="margin: 0 16px; padding: 14px">
<div class="l">If you pull one lever</div>
<div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px"><span class="n" style="font-size: 32px; font-weight: 600; line-height: 1; color: var(--teal)">{{bz.planBig}}</span><span style="color: var(--ink2)">a month</span></div>
<p style="margin: 10px 0 0; line-height: 1.5; color: var(--ink2)">{{bz.planText}}</p>
<p style="margin: 6px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">{{bz.planBest}}</p>
</section>
<div style="display: flex; flex-direction: column; gap: 8px; padding: 12px 16px 0">
${FOR('bz.levers', 'v', 3, `<button class="c" onClick="{{v.pick}}" aria-pressed="{{v.on}}" style="width: 100%; min-height: 52px; justify-content: space-between; border-color: {{v.bd}}; color: {{v.ink}}; background: {{v.bg}}"><span style="font-weight: 600">{{v.label}}</span><span class="n" style="font-size: 13px">{{v.gain}}</span></button>`)}
</div>
${NOTE('The full planner stays as today: new clients a month, monthly churn, the rate for new clients, and a goal for what you net.')}
</div>`)}
${IF('bz.clients', `<div>
<section class="p" style="margin: 0 16px; padding: 14px">
<div class="l">Where your 38 clients came from</div>
${BARS('bz.sources', 5)}
<p style="margin: 12px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink3)">Clients with no Shape fee: 16 of your 38, the ones on your own list. The other 22 signed up through Shape and pay its 15%.</p>
</section>
<section class="p" style="margin: 12px 16px 0; padding: 14px">
<div class="l">From the Board to a client · this month</div>
${BARS('bz.funnel', 4)}
</section>
<section class="p" style="margin: 12px 16px 0; padding: 14px">
<div class="l" style="color: var(--teal)">On the leaderboard</div>
<div style="margin-top: 6px; font-size: 16px; line-height: 1.4">No. <span class="n" style="font-weight: 600">{{bz.rank}}</span> this week, by points gained. 2 clients found you there.</div>
</section>
</div>`)}
${EXAMPLE}
</div>
${coachTabs('me')}`;

  return { welcome, join1, join2, inbox, intent, coaching, health, login, coachdoor, apply, sent, ready, clients, client, addclient, business };
};

// Pasted before the logic's return. Reads st, set, go, top, chip, kv and the shared helpers.
export const LOGIC2 = `
    // ── First open, sign in ──
    const tk = st.tk || {};
    const tick = (id) => ({ mark: tk[id] ? '✓' : '', on: tk[id] ? 'true' : 'false', tone: tk[id] ? T : R, flip: () => set({ tk: Object.assign({}, tk, { [id]: !tk[id] }), nudge: false }) });
    const pickOf = (key, def, opts) => opts.map(([id, label]) => chip(label, id === (st[key] || def), () => set({ [key]: id })));
    const landOn = (extra) => set(Object.assign({ scr: 'coaches', hist: [], sort: 'fit', landed: true }, extra || {}));
    const IDENT = { fat_loss: 'someone who’s getting leaner', muscle: 'someone who builds muscle', recomp: 'someone reshaping their body', maintain: 'someone who keeps it dialed in', strength: 'someone who trains for strength', endurance: 'an endurance athlete in the making', mobility: 'someone who moves well for life', athletic: 'an athlete leveling up', health: 'someone investing in their health', tone: 'someone getting toned and strong', race: 'a runner with a race on the calendar', postpartum: 'someone rebuilding strength, step by step' };
    const WANT = { trainer: 'You asked for a trainer, so trainers get a small lift.', nutritionist: 'You asked for a nutritionist, so they get a small lift.', both: 'Trainers and nutritionists are ranked together.', none: 'No coach needed to use the app. They are here when you want one.' };
    const ob = {
      toJoin: go('join1'), toLogin: go('login'), toCoachDoor: go('coachdoor'), toJoin2: go('join2'), toInbox: go('inbox'),
      toIntent: () => set({ scr: 'intent', hist: [] }),
      resend: () => set({ resent: !st.resent }), resendLabel: st.resent ? '✓ Sent again' : 'Resend the email',
      goals: GOALS.map(([id, label]) => chip(label, id === st.goal, () => set({ goal: id }))),
      picked: !!goalRow, asking: !goalRow, goalLabel: myGoal, identity: goalRow ? IDENT[goalRow[0]] : '',
      fits: COACHES.slice().sort((a, b) => b.fit - a.fit).slice(0, 3).map((c) => ({ ini: inits(c.name), name: c.name, role: c.role + ' · ' + c.city, fit: c.fit + '%' })),
      clearGoal: () => set({ goal: '' }),
      toCoaching: go('coaching'),
      wants: [['trainer', 'Yes, a trainer'], ['nutritionist', 'Yes, a nutritionist'], ['both', 'Yes, both']].map(([id, label]) => ({ label, pick: go('health', { want: id }) })),
      notNow: () => landOn({ want: 'none' }),
      health: tick('health'), nudge: !!st.nudge && !tk.health,
      enter: () => (tk.health ? landOn() : set({ nudge: true })),
      signIn: () => set({ scr: 'board', hist: [] }),
    };
    const landing = {
      on: !!st.landed, title: 'You’re in. Best fit first.',
      sub: (goalRow ? 'Sorted for “' + myGoal + '”. ' : 'No goal picked yet, so this is a first guess. ') + (WANT[st.want] || ''),
      dismiss: () => set({ landed: false }),
    };
    const fitNote = 'Fit is how well a coach matches what you told us: ' + myGoal.toLowerCase() + ', up to $150 a session, mornings.';

    // ── Apply to coach ──
    const aRole = st.role || 'trainer', nutri = aRole === 'nutritionist';
    const aPrice = st.price || 150, aCap = st.cap || 20;
    const aStep = st.ap || 0;
    const AP = ['Role', 'You', 'Credentials', 'Documents', 'Specialty', 'Rates', 'Review'];
    const priceChips = [95, 150, 250].map((p) => chip('$' + p, p === aPrice, () => set({ price: p })));
    const cd = {
      prices: priceChips, big: '$' + fmt(aPrice * 10 + aPrice * 24 * 0.85),
      lines: [kv('10 clients from your own list · 0% fee', '$' + fmt(aPrice * 10)), kv('24 who found you on Shape', '$' + fmt(aPrice * 24)), kv('Shape’s 15% on those 24', '−$' + fmt(aPrice * 24 * 0.15))],
      asTrainer: go('apply', { role: 'trainer', ap: 0 }), asNutri: go('apply', { role: 'nutritionist', ap: 0 }),
    };
    const aDocs = st.docs || {};
    const agreed = !!(tk.a1 && tk.a2 && tk.a3);
    const apx = {
      n: String(aStep + 1), kind: nutri ? (st.kind === 'rd' ? 'Dietitian' : 'Nutritionist') : 'Trainer',
      segs: AP.map((_, i) => ({ bg: i <= aStep ? T : 'var(--seat)' })),
      is: { role: aStep === 0, you: aStep === 1, creds: aStep === 2, docs: aStep === 3, spec: aStep === 4, rates: aStep === 5, review: aStep === 6 },
      cta: aStep === 6 ? 'Send application' : aStep === 0 ? 'Continue' : 'Next: ' + AP[aStep + 1],
      foot: aStep === 6 ? 'We review in 2–3 business days' : 'Save and finish later',
      next: () => (aStep < 6 ? set({ ap: aStep + 1 }) : agreed ? set({ scr: 'sent', hist: [], nudge: false }) : set({ nudge: true })),
      nudge: aStep === 6 && !!st.nudge && !agreed,
      roles: [['trainer', 'Trainer', 'Training programs, sessions and check-ins.'], ['nutritionist', 'Nutritionist', 'Meal plans, consults and nutrition coaching.']].map(([id, label, sub]) => ({ label, sub, on: id === aRole ? 'true' : 'false', mark: id === aRole ? '✓' : '', bd: id === aRole ? T : R, bg: id === aRole ? 'var(--wash)' : 'transparent', pick: () => set({ role: id, spec: '' }) })),
      isNutri: nutri, kinds: pickOf('kind', 'nutritionist', [['nutritionist', 'Nutritionist'], ['rd', 'Dietitian (RD / RDN)']]),
      whyLabel: nutri ? 'Short bio: why nutrition' : 'Short bio: why coaching',
      years: pickOf('years', '5', [['0', 'Less than 1 year'], ['1', '1-2'], ['3', '3-4'], ['5', '5-7'], ['7', '7-10'], ['10', '10-15'], ['15', '15+ years']]),
      insured: pickOf('ins', 'yes', [['yes', 'Yes'], ['no', 'No'], ['wip', 'In progress']]),
      verify: tick('verify'),
      docs: [['cv', 'Resume / CV', 'Up to 2 files'], ['other', 'Other CV materials', 'Up to 6 files'], ['certs', 'Certifications and certificates', 'Up to 10 files'], ['desig', 'Designations and supporting paperwork', 'Up to 10 files'], ['ins', 'Insurance', 'Up to 2 files']].map(([id, label, sub]) => ({ label, sub, act: aDocs[id] ? '✓ 1 file' : '＋ Add', tone: aDocs[id] ? T : I, bd: aDocs[id] ? T : R, add: () => set({ docs: Object.assign({}, aDocs, { [id]: !aDocs[id] }) }) })),
      specs: pickOf('spec', '', nutri
        ? [['weight', 'Weight management'], ['sports', 'Sports nutrition'], ['plant', 'Plant-based'], ['gut', 'Gut health'], ['hormonal', 'Hormonal health'], ['natal', 'Pre/postnatal'], ['fuel', 'Endurance fueling'], ['clinical', 'Clinical / medical'], ['prep', 'Meal prep']]
        : [['strength', 'Strength & Powerlifting'], ['hiit', 'HIIT & Fat Loss'], ['home', 'At-home Workouts'], ['cardio', 'Cardio & Endurance'], ['marathon', 'Marathon'], ['functional', 'Functional Fitness'], ['bb', 'Bodybuilding'], ['sport', 'Sports Performance'], ['mobility', 'Mobility']]),
      whos: pickOf('who', '', [['new', 'Beginners'], ['athletes', 'Athletes'], ['over50', 'Over 50'], ['natal', 'Pre- and postnatal']]),
      styles: pickOf('style', '', [['plan', 'Structured'], ['flex', 'Flexible'], ['data', 'Led by the numbers'], ['warm', 'Encouraging']]),
      priceAsk: nutri ? 'Monthly plan $/mo' : 'Subscription $/mo', sessionAsk: nutri ? 'Single consult $' : 'Single session $',
      prices: priceChips, caps: [10, 20, 30, 40].map((n) => chip(String(n), n === aCap, () => set({ cap: n }))),
      keepBig: '$' + fmt(Math.round(aPrice * aCap * 0.85)),
      keep: aCap + ' clients at $' + aPrice + ', all found through Shape, after its 15%. Every client from your own list pays no fee, so you keep the full $' + aPrice + '.',
      oneOnOne: pickOf('one', 'yes', [['yes', 'Yes'], ['no', 'No']]),
      intros: pickOf('intro', '15', [['15', '15-minute'], ['30', '30-minute'], ['none', 'No free intro']]),
      accepting: pickOf('accept', 'yes', [['yes', 'Yes'], ['wait', 'Waitlist'], ['no', 'Not yet']]),
      replies: pickOf('reply', '24', [['12', 'Within 12 hours'], ['24', 'Within 24 hours'], ['48', 'Within 48 hours']]),
      sections: AP.slice(0, 6).map((label, i) => ({ label, edit: () => set({ ap: i }) })),
      a1: tick('a1'), a2: tick('a2'), a3: tick('a3'), agreeWord: nutri ? 'Nutritionist' : 'Trainer',
    };

    // ── Shape's review, then getting listed ──
    const hasPay = !!st.payouts, hasPhoto = !!st.photo;
    const todoLeft = (hasPay ? 0 : 1) + (hasPhoto ? 0 : 1);
    const rd = {
      stages: [['Submitted', 'We have your application and documents.', '✓', T, I], ['In review', 'Shape’s team reads every one.', '2', I, I], ['Background check', 'Checkr emails you a secure link.', '3', R, I2], ['Decision', 'We email you the decision.', '4', R, I2]].map(([label, sub, mark, tn, ink]) => ({ label, sub, mark, tone: tn, ink })),
      done: () => set({ scr: 'welcome', hist: [] }), approve: () => set({ scr: 'ready', hist: [] }),
      waiting: todoLeft > 0, live: todoLeft === 0, leftLine: todoLeft === 2 ? 'two things left' : 'one thing left',
      rows: [
        ['Your monthly rate', '$' + aPrice + ' a month, from your application', true, '', null],
        ['Payouts set up', hasPay ? 'Stripe is connected. Clients can pay you.' : 'Connect Stripe so clients can pay you.', hasPay, 'Set up payouts →', () => set({ payouts: !hasPay })],
        ['A photo', hasPhoto ? 'Your face is on your card.' : 'A page without a photo is not listed.', hasPhoto, 'Add a photo →', () => set({ photo: !hasPhoto })],
      ].map(([label, sub, on, act, run]) => ({ label, sub, mark: on ? '✓' : '', tone: on ? T : R, hasAct: !!run, act: on ? 'Undo' : act, actTone: on ? I2 : T, go: run || (() => {}) })),
      liveText: 'Members can find you and subscribe. You take up to ' + aCap + ' clients at $' + aPrice + ' a month.',
      toMyPage: () => set({ scr: 'mypage', hist: ['dash'] }), toNew: go('coach', { coach: 'nadia' }), toList: go('addclient'),
    };

    // ── The coach's Clients ──
    const CL = [
      ['dana', 'Dana K.', '4 mo', 58, 'Monthly coaching', '6 days ago', 180, true, 'need', 'Gone quiet', 'No session logged in 6 days, and no reply to your last message.'],
      ['jo', 'Jo R.', '9 mo', 96, 'Monthly coaching', '3 hours ago', 180, false, 'need', 'Waiting on you', 'Asked about knee pain 3 hours ago. Jo squatted 100 kg this week.'],
      ['morgan', 'Morgan L.', '6 wk', 50, 'Hypertrophy 8', '9 days ago', 49, true, 'need', 'Gone quiet', 'Stopped at week 5 of 8. Nothing logged in 9 days.'],
      ['riley', 'Riley P.', '2 mo', 67, 'Monthly coaching', '4 days ago', 180, true, 'need', 'Missed 2 sessions', 'Missed both sessions this week after a good first month.'],
      ['sam', 'Sam T.', '11 mo', 91, 'Monthly coaching', 'Yesterday', 180, false, 'watch', 'Renews in 3 days', 'Renews in 3 days. On a 31-week streak.'],
      ['lena', 'Lena F.', '5 mo', 74, 'Monthly coaching', '2 days ago', 180, true, 'watch', 'Slipping', 'Sessions kept fell from 92% to 74% over three weeks.'],
      ['omar', 'Omar H.', '7 mo', 88, 'Monthly coaching', 'Yesterday', 180, true, 'watch', 'Card expires', 'The card on file expires before the next renewal.'],
      ['tess', 'Tess W.', '8 wk', 90, 'Strength Block 3', 'Today', 59, true, 'watch', 'Program ends', 'Finishes Strength Block 3 this week. Nothing lined up after it.'],
      ['ines', 'Ines G.', '1 yr', 81, '1:1 sessions', '3 days ago', 240, false, 'watch', 'Travelling', 'Away for two weeks. Asked for hotel-gym sessions.'],
      ['chris', 'Chris B.', '1 wk', 67, 'Monthly coaching', 'Yesterday', 180, true, 'fresh', 'New this week', 'Joined after an intro on Saturday. One session done of three.'],
      ['noor', 'Noor A.', '5 days', 100, 'Monthly coaching', 'Today', 180, true, 'fresh', 'New this week', 'Found you on the leaderboard. First session done.'],
      ['ben', 'Ben C.', '3 days', 0, 'Hypertrophy 8', '—', 49, true, 'fresh', 'New this week', 'Bought Hypertrophy 8 from “See the program”. Has not started.'],
      ['priya', 'Priya S.', '3 wk', 100, 'Strength Block 3', 'Today', 59, true, 'ok', 'On track', 'Every session kept since she started.'],
      ['alex', 'Alex M.', '2 yr', 94, '1:1 sessions', '2 days ago', 240, false, 'ok', 'On track', 'Two years in. A 9-week streak.'],
      ['kai', 'Kai D.', '14 mo', 92, 'Monthly coaching', 'Yesterday', 180, false, 'ok', 'On track', 'Steady. Up 5 kg on the squat this month.'],
      ['mia', 'Mia V.', '6 mo', 97, 'Monthly coaching', 'Today', 180, true, 'ok', 'On track', 'Best month so far.'],
      ['theo', 'Theo N.', '10 mo', 86, 'Monthly coaching', '2 days ago', 180, false, 'ok', 'On track', 'Steady.'],
      ['ana', 'Ana L.', '4 mo', 93, 'Monthly coaching', 'Yesterday', 180, true, 'ok', 'On track', 'Steady.'],
    ].map(([id, name, since, kept, plan, last, pay, shape, bucket, status, why]) => ({ id, name, since, kept, plan, last, pay, shape, bucket, status, why }));
    const BK = { need: ['Reach out today', A], watch: ['This week', I2], fresh: ['New clients', T], ok: ['On track', G] };
    const cview = st.cview || 'need';
    const shownC = CL.filter((c) => (cview === 'all' ? true : cview === 'ok' ? c.bucket === 'ok' : cview === 'past' ? false : c.bucket !== 'ok'));
    let lastB = '';
    const cl = {
      stats: [['Need you', '12', A], ['Avg adherence', '86%', I], ['Active', '38', I]].map(([k, v, tn]) => ({ k, v, tone: tn })),
      views: [['need', 'Needs you · 12'], ['ok', 'On track · 26'], ['past', 'Past'], ['all', 'All · 38']].map(([id, label]) => chip(label, id === cview, () => set({ cview: id }))),
      rows: shownC.map((c) => {
        const hasHead = c.bucket !== lastB && cview !== 'ok';
        lastB = c.bucket;
        return { hasHead, head: BK[c.bucket][0], ini: inits(c.name), name: c.name, status: c.status, tone: BK[c.bucket][1], why: c.why, plan: c.plan, from: c.shape ? 'Shape · 15%' : 'Your list · 0%', kept: c.kept + '%', keptTone: c.kept >= 80 ? T : A, open: go('client', { csel: c.id }) };
      }),
      more: cview === 'ok' || cview === 'all', none: cview === 'past', add: go('addclient'),
    };
    const cs = CL.find((c) => c.id === st.csel) || CL[0];
    const cBars = [];
    { const r = rng(seed(cs.id + 'bars')); for (let i = 0; i < 12; i++) { const drift = cs.bucket === 'need' && i > 8 ? 0.35 : 1; const v = Math.max(0.08, Math.min(1, (cs.kept / 100) * (0.75 + r() * 0.4) * drift)); cBars.push({ h: Math.round(v * 100) + '%', bg: i === 11 ? (cs.kept >= 80 ? T : A) : 'var(--seat)' }); } }
    const cx = {
      name: cs.name, first: cs.name.split(' ')[0], status: cs.status, tone: BK[cs.bucket][1], why: cs.why,
      stats: [['Kept', cs.kept + '%'], ['A month', '$' + cs.pay], ['Shape fee', cs.shape ? '15%' : '0%']].map(([k, v]) => ({ k, v })),
      bars: cBars, barsLabel: cs.name + ' kept ' + cs.kept + '% of sessions over the last six weeks',
      lines: [kv('Plan', cs.plan), kv('With you', cs.since), kv('Last contact', cs.last), kv('Came from', cs.shape ? 'Shape · 15% fee' : 'Your own list · 0% fee')],
    };
    const ad = {
      copy: () => set({ copied: !st.copied }), copyLabel: st.copied ? '✓ Copied' : 'Copy', copyTone: st.copied ? T : I,
      count: (st.listed ? 17 : 16) + ' listed · 0% fee',
      add: () => set({ listed: !st.listed }), addLabel: st.listed ? '✓ Added to your list' : 'Add to my list', addTone: st.listed ? T : I, addBd: st.listed ? T : R,
    };

    // ── The coach's Business ──
    const btab = st.btab || 'money';
    const NET = [3120, 3340, 3390, 3610, 3870, 4020, 4230, 4410, 4690, 4880, 5080, 5460];
    const bLine = plot(NET, 3120, 5460, 330, 96, 6);
    const LEVERS = {
      fill: ['Fill your 4 open spots', 612, 'Four more clients at $180 a month, all from Shape, so 15% comes off: 4 × $180 × 0.85.'],
      price: ['Raise your price $10', 347, '$10 more from all 38 clients is $380. The 15% on the 22 from Shape takes $33 of it.'],
      spots: ['Open 8 more spots', 1224, 'Going from 42 spots to 50, once they fill: 8 × $180 × 0.85. At your pace that takes about five weeks.'],
    };
    const lever = st.lever || 'fill';
    const bestLever = Object.keys(LEVERS).sort((a, b) => LEVERS[b][1] - LEVERS[a][1])[0];
    const bars = (rows, topN) => rows.map(([k, n, tn, unit]) => ({ k, v: fmt(n) + (unit || ''), w: Math.max(2, Math.round((Math.sqrt(n) / Math.sqrt(topN)) * 100)) + '%', tone: tn || T }));
    const bz = {
      tabs: [['money', 'Money'], ['plan', 'Plan'], ['clients', 'Clients']].map(([id, label]) => chip(label, id === btab, () => set({ btab: id }))),
      money: btab === 'money', plan: btab === 'plan', clients: btab === 'clients',
      line: bLine, area: fill(bLine, 96),
      lines: [kv('Billed to 22 clients from Shape', '$4,080'), kv('Shape’s fee · 15%', '−$612'), kv('Billed to 16 on your own list · 0%', '$1,992')],
      payouts: [['Last Friday', '$1,290'], ['Two Fridays ago', '$1,410'], ['Three Fridays ago', '$1,180'], ['Four Fridays ago', '$1,580']].map(([when, v]) => ({ when, v })),
      levers: Object.keys(LEVERS).map((id) => ({ label: LEVERS[id][0], gain: '+$' + fmt(LEVERS[id][1]), on: id === lever ? 'true' : 'false', bd: id === lever ? T : R, ink: id === lever ? T : I, bg: id === lever ? 'var(--wash)' : 'transparent', pick: () => set({ lever: id }) })),
      planBig: '$' + fmt(5460 + LEVERS[lever][1]), planText: LEVERS[lever][2],
      planBest: lever === bestLever ? 'This is the lever that moves it most.' : 'The lever that moves it most is “' + LEVERS[bestLever][0] + '”.',
      sources: bars([['Your own list', 16, 'var(--ink3)', ' clients'], ['The Board', 9, T, ' clients'], ['All coaches and search', 7, T, ' clients'], ['Challenges', 4, T, ' clients'], ['The leaderboard', 2, T, ' clients']], 16),
      funnel: bars([['Saw you on the Board', 1940], ['Opened your page', 212], ['Booked an intro', 9], ['Became a client', 3]], 1940),
      rank: String(board('week', 'score', 'all').find((x) => x.c.id === 'maya').rank),
    };
`;

export const RETURN2 = 'ob, landing, fitNote, cd, ap: apx, rd, cl, cx, ad, bz';
