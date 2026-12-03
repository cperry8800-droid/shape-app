// radio.jsx — Shape Radio: one page, one station.
//
// ⚠ THIS PAGE USED TO BE THE MARKETING PAGE FOR A PLAYER THAT LIVED SOMEWHERE ELSE.
// The app has ONE Radio screen; the web had two — a page that could not play and a
// player that could not sell — and a member was sent from one to the other. The
// instrument is at the top of this page now: it plays for a member and rests
// honestly for a visitor. What went with the old hero is everything it had no
// evidence for — forty-eight bar heights rolled from Math.random() at render, a
// scrubber reading 28:14 / 48:30 over a stream with no position, "◉ Live" over a
// station that is not broadcasting, and five sections (RadioStations, RadioShows,
// RadioPitch, RadioCoachPlaylists, RadioInClientApp) that were defined and mounted
// by nothing, carrying typed BPMs, "1,284 listening" and downloads that do not
// exist one render call from the page.
//
// ⚠ AND THE SETS CARD STOPPED CLAIMING A BROADCAST. It pulsed a teal dot beside
// "Live from Club Shape" unconditionally — directly above its own COMING SOON.
// It reads "On Shape Radio" now; the schedule under it is real, out of nora_sets.

function RdReveal({ children, delay = 0, style = {} }) {
  const ref = React.useRef(null);
  const [on, setOn] = React.useState(RD_REDUCED);
  React.useEffect(() => {
    if (RD_REDUCED || !ref.current) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }), { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(30px)", transition: `opacity .7s ease ${delay}ms, transform .7s ease ${delay}ms`, ...style }}>{children}</div>;
}

function RdSetsComingUp() {
  // ⚠ THREE STATES, NOT TWO — `null` is "not resolved yet" and renders nothing,
  // `false` is "we could not read the schedule", and an array is a MEASURED answer.
  // All three of this component's failure doors used to publish `[]`, which renders
  // "Schedule lands with the first broadcast." — a claim about the STATION made out
  // of a failure of OUR OWN: a Supabase client that never loaded, a query that
  // faulted, a request that never landed. That is the same class as the "No station
  // on the air yet" this page took four rounds to close at its three doors, sitting
  // one component below it the whole time, and this PR's own description asserts that
  // "the schedule under it is real". A schedule we could not read is not a schedule
  // that is empty.
  const [rows, setRows] = React.useState(null);
  React.useEffect(() => {
    let on = true;
    const db = window.shapeDb && window.shapeDb.client;
    const lib = window.ShapeSetsLib;
    // Guard BOTH exports: a browser holding an older cached copy of the module
    // would have bsSetsNow but not bsSetsWindow, and calling through would
    // throw rather than degrade (the module-cache lesson from #1772).
    if (!db || !lib || !lib.bsSetsNow || !lib.bsSetsWindow) { setRows(false); return undefined; }
    // The SAME window the app queries, from the same canonical definition —
    // recomputing it here is how the two surfaces drift (review: CodeRabbit).
    // No row limit: a limit could truncate away the set that is on air, and the
    // window is already the bound.
    const { from, to } = lib.bsSetsWindow(Date.now());
    db.from("nora_sets").select("*").eq("published", true)
      .gte("starts_at", from).lte("starts_at", to)
      .order("starts_at", { ascending: true })
      .then((res) => {
        if (!on) return;
        // A query fault resolves rather than throws, so this arm is where most
        // unreadable answers land — and it is the one that used to coerce them to [].
        if (!res || res.error || !Array.isArray(res.data)) { setRows(false); return; }
        // UPCOMING ONLY — deliberately no live/"Now" row, and the REASON has changed
        // even though the behaviour has not. It used to read "the website has no
        // player and no stream gate", and this PR put both at the top of this page.
        // What still holds is narrower and better: `nora_sets` is a SCHEDULE, and a
        // start time that has passed is not a measurement that anything is being
        // transmitted. The instrument above can tell whether audio is arriving; this
        // table cannot, so a "Now" row here would be a broadcast claim derived from a
        // calendar. A set already under way simply isn't "coming up".
        setRows(lib.bsSetsNow(res.data, Date.now()).upcoming);
      })
      .catch(() => { if (on) setRows(false); });
    return () => { on = false; };
  }, []);
  if (rows === null) return null;
  const fmt = (iso) => {
    const d = new Date(iso);
    if (!isFinite(d.getTime())) return "";
    try { return new Intl.DateTimeFormat(undefined, { weekday: "short", hour: "numeric", minute: "2-digit" }).format(d); }
    catch (e) { return ""; }
  };
  return (
    <div style={{ marginTop: 40, textAlign: "left", maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
      <div style={{ fontFamily: RD_NUM, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: RD_TEAL, marginBottom: 10 }}>Coming up</div>
      {rows === false ? (
        <div style={{ fontFamily: RD_NUM, fontSize: 12, letterSpacing: "0.06em", color: "rgba(242,237,228,0.55)" }}>Couldn&rsquo;t read the schedule just now.</div>
      ) : rows.length === 0 ? (
        <div style={{ fontFamily: RD_NUM, fontSize: 12, letterSpacing: "0.06em", color: "rgba(242,237,228,0.55)" }}>Schedule lands with the first broadcast.</div>
      ) : rows.map((s, i) => (
        <div key={s.id} style={{ display: "flex", alignItems: "baseline", gap: 14, padding: "12px 0", borderTop: i ? "1px solid rgba(242,237,228,0.14)" : "none" }}>
          <span style={{ flex: "0 0 auto", minWidth: 96, fontFamily: RD_NUM, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(242,237,228,0.7)", fontWeight: 500 }}>
            {fmt(s.starts_at)}
          </span>
          <span style={{ flex: 1, minWidth: 0, fontFamily: RD_DISP, fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em", color: RD_CREAM, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.title}</span>
          <span style={{ flex: "0 0 auto", fontFamily: RD_NUM, fontSize: 10.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(242,237,228,0.55)" }}>{s.dj}</span>
        </div>
      ))}
    </div>
  );
}

// ⚠ SHAPE SETS IS THE SERIES, ON ITS OWN. It was what was on at Club Shape, the block under the
// venue's rooms, and its copy named the club as where it was broadcast from. The club left the
// website and the app (owner, 2026-12-03: "remove club shape from website and app"), so the series
// stands as the page's own section (RadioSets, below) and says only what is true of it: a concert
// series on Shape Radio, "Coming soon" until a set is published, its schedule read out of nora_sets.
// It keeps the #sets anchor the instrument's strip links to.
function RdWhatsOn() {
  return (
    <div id="sets" style={{ textAlign: "center" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: RD_NUM, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: RD_TEAL, marginBottom: 16 }}>
        On Shape Radio
      </div>
      <h3 style={{ fontFamily: RD_DISP, fontSize: "clamp(36px, 4.6vw, 56px)", letterSpacing: "-0.04em", fontWeight: 300, margin: 0, lineHeight: 0.95 }}>
        Shape <em style={{ fontStyle: "italic", fontWeight: 600, color: RD_TEAL }}>Sets.</em>
      </h3>
      <p style={{ fontFamily: RD_SANS, fontSize: 16, fontWeight: 500, color: "rgba(242,237,228,0.9)", margin: "20px auto 0", maxWidth: 620, lineHeight: 1.55 }}>
        A virtual concert series. DJs and live acts, streamed through Shape Radio.
      </p>
      <div style={{ marginTop: 30, fontFamily: RD_NUM, fontSize: 22, letterSpacing: "0.28em", textTransform: "uppercase", color: RD_TEAL, fontWeight: 500 }}>
        Coming soon
      </div>
      <RdSetsComingUp />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Below the instrument
// ---------------------------------------------------------------------------

// Shape Sets, the one section between the instrument and the pitch. Club Shape stood here (the
// door, the rooms as pictures, the tour and the live 3D room), with Shape Sets under its rooms.
function RadioSets() {
  return (
    <section data-radio-sets style={{ padding: "80px 24px 0" }}>
      <RdReveal>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <RdWhatsOn />
        </div>
      </RdReveal>
    </section>
  );
}

// The pitch, only to an account without the station (owner, 2026-11-10: an account is free, and
// Shape Radio is part of the $5 membership). A member, a coach or an admin already has it and sees
// none; a free account is offered the membership, back to this page; a renewal that failed is told
// its card didn't go through, with the billing portal; a visitor is sent to make an account. Nothing
// while the answer is read, or if it never comes: a member is never pitched what they pay for.
function RadioJoin() {
  const m = window.useShapeMembership ? window.useShapeMembership() : null;
  const plans = window.useShapePlans ? window.useShapePlans() : null;
  const [busy, setBusy] = React.useState(false);
  const [err, setErr] = React.useState("");
  const kind = m && window.ShapeMembership ? window.ShapeMembership.lockKind(m) : null;
  if (!kind) return null;
  const M = window.ShapeMembership;
  const go = async (plan) => {
    if (busy) return;
    setBusy(true); setErr("");
    const r = kind === "pastdue" ? await M.portal("/newdesign/Radio.html") : await M.start("/newdesign/Radio.html", plan ? { plan } : undefined);
    if (r && r.code === "already_member" && !r.includedWithCoach) { window.location.reload(); return; }
    if (r && r.error) setErr(r.error);
    if (r) setBusy(false);
  };
  // Monthly, and yearly where it is set up (/api/membership/plans), at their real prices.
  const money = (c) => (M && M.money ? M.money(c) : "$" + c / 100);
  const annual = plans && plans.annual;
  const saving = annual && M && M.annualSaving ? M.annualSaving(plans) : null;
  const cta = { display: "inline-flex", alignItems: "center", height: 46, padding: "0 24px", marginTop: 26, border: 0, background: RD_TEAL, color: "#04110f", fontFamily: RD_SANS, fontWeight: 700, fontSize: 14.5, textDecoration: "none", cursor: busy ? "default" : "pointer", opacity: busy ? 0.65 : 1, clipPath: "polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 0 100%)" };
  const alt = { ...cta, marginLeft: 10, background: "transparent", color: RD_CREAM, border: "1px solid rgba(238,243,240,0.3)" };
  return (
    <section data-radio-join={kind} style={{ padding: "0 24px 110px" }}>
      <RdReveal>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(32px,4vw,56px)", border: "1px solid rgba(238,243,240,0.14)", background: "rgba(6,9,15,0.6)", textAlign: "center", clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)" }}>
          <h2 style={{ fontFamily: RD_DISP, fontWeight: 500, fontVariationSettings: "'wdth' 105", fontSize: "clamp(26px,3vw,38px)", letterSpacing: "-0.02em", margin: 0, color: RD_CREAM }}>
            {kind === "pastdue" ? "Your payment didn’t go through." : "Part of Shape membership."}
          </h2>
          <p style={{ fontFamily: RD_SANS, fontSize: 15, color: "rgba(238,243,240,0.7)", margin: "16px auto 0", maxWidth: 480, lineHeight: 1.6 }}>
            {kind === "pastdue"
              ? "Update your card to get Shape Radio and Nora back. Your account stays as it is."
              : "One live channel, no ads, and the coach playlists that ride on your own sessions. " + (annual ? money(plans.monthly.priceCents) + " a month or " + money(annual.priceCents) + " a year" : "$5 a month") + ", cancel any time. Your Shape account stays free without it, and membership is included while you’re coached on Shape."}
          </p>
          {kind === "signin"
            ? <a href="/newdesign/Landing.html" style={cta}>Join Shape</a>
            : <button type="button" onClick={() => go(annual && kind !== "pastdue" ? "monthly" : null)} disabled={busy} style={cta}>{busy ? (kind === "pastdue" ? "Opening billing…" : "Opening checkout…") : kind === "pastdue" ? "Update your card" : annual ? "Join · " + money(plans.monthly.priceCents) + "/mo" : "Join · $5/month"}</button>}
          {kind === "join" && annual && !busy ? <button type="button" data-plan="annual" onClick={() => go("annual")} style={alt}>{money(annual.priceCents) + "/yr" + (saving ? " · save " + saving + "%" : "")}</button> : null}
          {err ? <p role="alert" style={{ fontFamily: RD_SANS, fontSize: 13.5, color: RD_HOT, margin: "12px 0 0" }}>{err}</p> : null}
        </div>
      </RdReveal>
    </section>
  );
}

function RadioPage() {
  return (
    <div className="radio-page" style={{ color: RD_CREAM, minHeight: "100vh", background: "#06090f" }}>
      <Header active="Radio" />
      <RadioInstrument />
      <RadioSets />
      <div style={{ height: 96 }} />
      <RadioJoin />
      <Footer />
      <style>{`
        html, body { background: #06090f !important; }
        .radio-page ::selection { background: #34d6c5; color: #04110f; }
      `}</style>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<RadioPage />);
