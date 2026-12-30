// Opticos: interactive product screens. Design mock-ups with made-up patients (brief: "use clearly labelled design
// mock-ups and replace them before launch"). Behaviour: lib/site/behaviour.js, found by data-attribute.
// Every screen that shows a finding says right eye or left eye in words.
import type { CSSProperties, ReactNode } from "react";
import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import type { IconName } from "@/components/core/icons";
import { DEMOS } from "@/lib/site/demos";
import { Eye, Mirror, Rings, Scan, TrendLine } from "./Eyes";

const css = (o: Record<string, string | number>) => o as CSSProperties;
const CLINIC = "Ellerby Eye Clinic"; // made up
type Tone = "ok" | "warn" | "info" | "grey";
const Pill = ({ tone, children }: { tone: Tone; children: ReactNode }) => <span className={`pill pill-${tone}`}>{tone === "warn" ? <Icon name="alert" /> : null}{children}</span>;

const Screen = ({ app, meta, children, className = "", ...rest }: { app: string; meta: string; children: ReactNode; className?: string } & Record<`data-${string}`, string>) => (
  <div className={`screen ${className}`} {...rest}>
    <div className="scr-bar"><span className="app"><i aria-hidden="true"></i>{app}</span><span className="meta">{meta}</span></div>
    <div className="scr-body">{children}</div>
    <p className="scr-note">Design mock-up. Made-up patients and figures.</p>
  </div>
);
/** Tabs: buttons and panels are paired by position (behaviour: data-tabset) */
const TabBar = ({ id, label, items }: { id: string; label: string; items: ReactNode[] }) => (
  <div className="seg" role="tablist" aria-label={label}>
    {items.map((t, i) => <button key={i} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>{t}</button>)}
  </div>
);
const Panel = ({ id, i, children }: { id: string; i: number; children: ReactNode }) => <div role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== 0}>{children}</div>;
const Filter = ({ items }: { items: [string, string][] }) => (
  <div className="seg" role="group" aria-label="Show">{items.map(([f, t], i) => <button key={f} type="button" data-f={f} aria-pressed={i === 0}>{t}</button>)}</div>
);
const Tick = ({ on = false, children }: { on?: boolean; children: ReactNode }) => (
  <button type="button" className="tick-row" data-tick="" aria-pressed={on}><i aria-hidden="true"><Icon name="check" /></i><span>{children}</span></button>
);
const Do = ({ say, icon, ghost = false, children }: { say: string; icon: IconName; ghost?: boolean; children: ReactNode }) => (
  <div className="scr-foot"><button type="button" className={`mini-btn${ghost ? " ghost" : ""}`} data-do={say}><Icon name={icon} /><span>{children}</span></button><p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p></div>
);
/** Rows with a status that the buttons above can filter */
type Row = [status: string, a: string, sub: string, b: ReactNode, pill: Tone, text: string];
const Rows = ({ rows }: { rows: Row[] }) => (
  <ul className="rv">{rows.map(([s, a, sub, b, tone, t]) => <li key={`${a}-${sub}`} data-s={s}><span className="rv-n"><b>{a}</b><small>{sub}</small></span><span className="rv-w">{b}</span><Pill tone={tone}>{t}</Pill></li>)}</ul>
);

/* 1. Two-eye clinical record, by specialty template */
const Drawing = ({ e, kind }: { e: "R" | "L"; kind: "lens" | "disc" | "macula" }) => (
  <svg className={`draw draw-${e.toLowerCase()}`} viewBox="0 0 120 84" role="img" aria-label={`${e === "R" ? "Right" : "Left"} eye drawing, ${kind}`}>
    <circle cx="60" cy="42" r="36" className="d-o" />
    {kind === "lens" ? <><circle cx="60" cy="42" r="17" className="d-i" />{e === "R" ? <path d="M60 27v9M73 34l-7 5M73 50l-7-4M60 57v-9M47 50l7-4M47 34l7 5" className="d-m" /> : <circle cx="60" cy="42" r="4" className="d-f" />}</> : null}
    {kind === "macula" ? <><circle cx={e === "R" ? 80 : 40} cy="40" r="7" className="d-i" /><circle cx={e === "R" ? 54 : 66} cy="43" r="3" className="d-f" />{e === "R" ? <path d="M46 36l3 2M61 50l2 2M50 51l2-2M58 35l2-2" className="d-m" /> : null}</> : null}
    {kind === "disc" ? <><circle cx="60" cy="42" r="19" className="d-i" /><circle cx="60" cy="42" r={e === "R" ? 9 : 13} className="d-f soft" /></> : null}
  </svg>
);
export function RecordScreen() {
  const T: [string, "lens" | "disc" | "macula", [string, string, string][], string][] = [
    ["Cataract", "lens", [["Vision, corrected", "6/18", "6/9"], ["Pressure", "16 mmHg", "17 mmHg"], ["Lens", "Cortical cataract", "Early cataract"], ["Plan", "Listed for surgery", "Review in 6 months"]], "Letter to GP and optometrist drafted"],
    ["Medical retina", "macula", [["Vision, corrected", "6/18", "6/9"], ["Macula", "Drusen, no fluid", "Healthy"], ["Scan", "Today, 09:20", "Today, 09:21"], ["Plan", "Watch, 3 months", "Routine"]], "Scans filed against each eye"],
    ["Glaucoma", "disc", [["Pressure", "16 mmHg", "17 mmHg"], ["Target", "18 mmHg", "16 mmHg"], ["Disc ratio", "0.5", "0.7"], ["Plan", "No change", "Repeat field test"]], "Field test requested for the left eye"],
  ];
  return (
    <Screen app="Clinical record" meta="Margaret Ellis, 71" data-tabset="">
      <TabBar id="rec" label="Specialty template" items={T.map((t) => t[0])} />
      {T.map(([t, kind, rows, note], i) => (
        <Panel key={t} id="rec" i={i}>
          <Mirror caption={`${t} template, right and left eye`} rows={[["Drawing", <Drawing key="r" e="R" kind={kind} />, <Drawing key="l" e="L" kind={kind} />], ...rows]} />
          <p className="scr-line"><Icon name="mail" />{note}</p>
        </Panel>
      ))}
    </Screen>
  );
}

/* 2. Clinic flow board. A patient's button moves them to the next stage */
export function FlowScreen() {
  const COLS: [string, [string, string][]][] = [["Waiting", [["P. Lister", "10:20"], ["J. Amadi", "10:30"]]], ["Vision checked", [["R. Costa", "10:10"]]], ["Dilating", [["M. Ellis", "Drops at 09:52"], ["S. Wu", "Drops at 10:01"]]], ["With the doctor", [["D. Hart", "Room 2"]]], ["Ready to leave", [["A. Noor", "Letter sent"]]]];
  return (
    <Screen app="Clinic flow" meta="Tuesday morning" data-flow="">
      <p className="scr-sub">Select a patient to move them to the next stage.</p>
      <div className="flow">{COLS.map(([t, people]) => (
        <section key={t} data-stage={t} aria-label={t}><h3>{t}<b data-n="">{people.length}</b></h3>
          {people.map(([n, s]) => <button key={n} type="button" data-pt={n}><b>{n}</b><small>{s}</small></button>)}</section>
      ))}</div>
      <p className="sr" role="status" data-flow-live=""></p>
    </Screen>
  );
}

/* 3. OCT comparison: one eye at a time, an earlier visit beside today's */
export function OctScreen() {
  const E: { e: "R" | "L"; today: [number, number, number]; um: number; past: [string, number, number, number, number][] }[] = [
    { e: "R", today: [13, 3, 0], um: 268, past: [["12 March", 9, 12, 5, 341], ["10 June", 11, 8, 3, 306], ["9 September", 12, 4, 0, 279]] },
    { e: "L", today: [17, 0, 0], um: 254, past: [["12 March", 17, 0, 0, 255], ["10 June", 17, 0, 0, 253], ["9 September", 16, 1, 0, 256]] },
  ];
  return (
    <Screen app="Imaging" meta="David Hart, 66" data-tabset="">
      <TabBar id="oct" label="Eye" items={[<Eye key="r" e="R" />, <Eye key="l" e="L" />]} />
      {E.map((x, i) => (
        <Panel key={x.e} id="oct" i={i}>
          <div data-oct="">
            <div className="oct-pick" role="group" aria-label="Compare with">{x.past.map(([d], k) => <button key={d} type="button" data-oct-btn={k} aria-pressed={k === 0}>{d}</button>)}</div>
            <div className="oct">
              <div>{x.past.map(([d, dip, sw, fl, um], k) => <figure key={d} data-oct-past={k} hidden={k !== 0}><Scan dip={dip} swell={sw} fluid={fl} label={`${x.e === "R" ? "Right" : "Left"} eye scan from ${d}, illustration`} /><figcaption><b>{d}</b><span>{um} µm</span></figcaption></figure>)}</div>
              <figure><Scan dip={x.today[0]} swell={x.today[1]} fluid={x.today[2]} label={`${x.e === "R" ? "Right" : "Left"} eye scan from today, illustration`} /><figcaption><b>Today</b><span>{x.um} µm</span></figcaption></figure>
            </div>
            <p className="oct-diff" aria-live="polite">{x.past.map(([d, , , , um], k) => <span key={d} data-oct-text={k} hidden={k !== 0}>Central thickness, {x.e === "R" ? "right" : "left"} eye: <b>{Math.abs(x.um - um)} µm {x.um < um ? "thinner" : "thicker"}</b> than {d}</span>)}</p>
          </div>
        </Panel>
      ))}
      <p className="scr-sub">Scans are illustrations, not patient images.</p>
    </Screen>
  );
}

/* 4. Virtual clinic */
export const VirtualScreen = () => (
  <Screen app="Virtual clinic" meta="8 to review" data-filter="">
    <Filter items={[["all", "All"], ["todo", "To review"], ["late", "Overdue"], ["done", "Done"]]} />
    <Rows rows={[
      ["late", "Joan Pryce", "Scans, 21 November", "Right and left eye", "warn", "5 days late"],
      ["todo", "Samuel Oyelaran", "Fields and pressure, 1 December", "Right and left eye", "info", "To review"],
      ["todo", "David Hart", "Scan, 2 December", "Right eye", "info", "To review"],
      ["done", "Priti Lal", "Photos, 28 November", "Left eye", "ok", "Letter sent"],
    ]} />
    <Do icon="eye" say="Next review opened: Joan Pryce, right eye first">Start reviewing</Do>
  </Screen>
);

/* 5. Injection list */
export function InjectionScreen() {
  const L: [string, "R" | "L" | "B", string, string, boolean][][] = [
    [["09:00", "R", "Joan Pryce", "Every 8 weeks", true], ["09:15", "L", "Peter Lister", "Every 12 weeks", true], ["09:30", "B", "Rosa Costa", "Every 6 weeks", true], ["09:45", "R", "Stan Webb", "First treatment", false]],
    [["09:00", "L", "Amina Noor", "Every 10 weeks", true], ["09:15", "R", "Mei Wu", "Every 8 weeks", true], ["09:30", "L", "Colin Dray", "Every 4 weeks", true]],
  ];
  return (
    <Screen app="Injection list" meta="Wednesday 14 January" data-tabset="">
      <TabBar id="inj" label="Room" items={["Room 1", "Room 2"]} />
      {L.map((rows, i) => (
        <Panel key={i} id="inj" i={i}>
          <ul className="inj">{rows.map(([t, e, n, p, ok]) => (
            <li key={n}><time>{t}</time><span className="inj-e">{e === "L" ? null : <Eye e="R" />}{e === "R" ? null : <Eye e="L" />}</span><span className="rv-n"><b>{n}</b><small>{p}</small></span><Pill tone={ok ? "ok" : "warn"}>{ok ? "Checks done" : "Consent to record"}</Pill></li>
          ))}</ul>
          <Do icon="calendar" say={i ? "Amina Noor, left eye: 25 March, 09:00" : "Joan Pryce, right eye: 11 March, 09:00"}>Book next date</Do>
        </Panel>
      ))}
    </Screen>
  );
}

/* 6. Two eyes on two timetables. Behaviour: data-gap */
export function IntervalScreen() {
  const rows: ["R" | "L", number[], number][] = [["R", [0, 4, 8, 14, 22], 8], ["L", [0, 4, 10, 20], 12]];
  return (
    <Screen app="Treatment plan" meta="Joan Pryce, 78">
      {rows.map(([e, wk, gap]) => {
        const last = wk[wk.length - 1];
        return (
          <section key={e} className={`gap gap-${e.toLowerCase()}`} data-gap={JSON.stringify({ last, gap })} aria-label={e === "R" ? "Right eye plan" : "Left eye plan"}>
            <header><Eye e={e} /><p>Next interval: <b data-gap-text="" aria-live="polite">{gap} weeks</b></p></header>
            <div className="gap-line" aria-hidden="true">
              {wk.map((x) => <i key={x} style={css({ left: `${(x / 38) * 100}%` })} />)}
              {wk.slice(1).map((x, i) => <small key={x} style={css({ left: `${((x + wk[i]) / 76) * 100}%` })}>{x - wk[i]}</small>)}
              <i className="next" data-gap-next="" style={css({ left: `${((last + gap) / 38) * 100}%` })} />
            </div>
            <div className="gap-btns"><button type="button" className="mini-btn ghost" data-gap-by="-2">Shorten</button><button type="button" className="mini-btn ghost" data-gap-by="2">Extend</button></div>
          </section>
        );
      })}
      <p className="scr-sub">Numbers show weeks between visits. The clinician sets each interval.</p>
    </Screen>
  );
}

/* 7. Glaucoma trends for each eye */
const Field = ({ e, bad }: { e: "R" | "L"; bad: number[] }) => {
  const dots: [number, number, number][] = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const d = Math.hypot(r - 3.5, c - 3.5); if (d < 4.3) dots.push([c, r, bad.includes(r * 8 + c) ? 0.85 : 0.12 + ((r * 3 + c * 5) % 4) * 0.03]); }
  return <svg className="field" viewBox="0 0 132 132" role="img" aria-label={`${e === "R" ? "Right" : "Left"} eye field test: ${bad.length} reduced points`}><path d="M66 4v124M4 66h124" className="f-ax" />{dots.map(([c, r, o]) => <rect key={`${c}-${r}`} x={c * 15 + 7} y={r * 15 + 7} width="13" height="13" rx="2" opacity={o.toFixed(2)} />)}</svg>;
};
export function GlaucomaScreen() {
  const X = ["2022", "", "2023", "", "2024", "", "2025", ""];
  return (
    <Screen app="Glaucoma" meta="Samuel Oyelaran, 59" data-tabset="">
      <TabBar id="gla" label="Measurement" items={["Pressure", "Visual fields"]} />
      <Panel id="gla" i={0}>
        <div className="duo">
          <figure><figcaption><Eye e="R" /><b>15 mmHg</b></figcaption><TrendLine e="R" v={[22, 20, 18, 17, 16, 16, 15, 15]} min={10} max={24} target={16} h={150} labels={X} unit=" mmHg" /><Pill tone="ok">At target</Pill></figure>
          <figure><figcaption><Eye e="L" /><b>17 mmHg</b></figcaption><TrendLine e="L" v={[23, 21, 18, 16, 15, 15, 16, 17]} min={10} max={24} target={14} h={150} labels={X} unit=" mmHg" /><Pill tone="warn">Above target</Pill></figure>
        </div>
      </Panel>
      <Panel id="gla" i={1}>
        <div className="duo">
          <figure><figcaption><Eye e="R" /><b>2 points reduced</b></figcaption><Field e="R" bad={[13, 14]} /><Pill tone="ok">No change since May</Pill></figure>
          <figure><figcaption><Eye e="L" /><b>7 points reduced</b></figcaption><Field e="L" bad={[9, 10, 11, 17, 18, 19, 26]} /><Pill tone="warn">3 more since May</Pill></figure>
        </div>
      </Panel>
      <p className="scr-line"><Icon name="calendar" />Next review: 7 April, set by the clinician</p>
    </Screen>
  );
}

/* 8. Glaucoma follow-up list */
export const FollowUpScreen = () => (
  <Screen app="Follow-up list" meta="Glaucoma, both sites" data-filter="">
    <Filter items={[["all", "All"], ["late", "Overdue"], ["due", "Due this month"], ["shared", "Shared care"]]} />
    <Rows rows={[
      ["late", "Irene Foss", "High risk, left eye", "Due 11 November", "warn", "Overdue, called once"],
      ["late", "Tom Aldous", "Medium risk, both eyes", "Due 20 November", "warn", "Overdue, text sent"],
      ["due", "Samuel Oyelaran", "Medium risk, left eye", "Due 16 December", "info", "Booked"],
      ["shared", "Bev Mallory", "Low risk, both eyes", "Seen by optometrist", "ok", "Readings in"],
    ]} />
    <Do icon="mail" say="Invitations sent to 2 patients">Invite overdue patients</Do>
  </Screen>
);

/* 9. Surgical planning: biometry, lens, target and consent, for one named eye */
export const SurgeryScreen = () => (
  <Screen app="Surgical plan" meta="Margaret Ellis, 71" className="surg">
    <div className="surg-top"><Eye e="R">Right eye, planned</Eye><Eye e="L">Left eye, not listed</Eye></div>
    <div className="surg-in">
      <figure><Axis /><figcaption>Lens axis 12°, right eye</figcaption></figure>
      <dl className="kv rows">
        <div><dt>Axial length</dt><dd>23.41 mm</dd></div>
        <div><dt>Corneal power</dt><dd>43.25 / 44.00 D</dd></div>
        <div><dt>Chosen lens</dt><dd>+21.5 D, single focus</dd></div>
        <div><dt>Target refraction</dt><dd>−0.25 D</dd></div>
        <div><dt>Consent</dt><dd>Recorded 2 December</dd></div>
      </dl>
    </div>
    <Do icon="check" say="Second check recorded, right eye">Record second check</Do>
  </Screen>
);
const Axis = () => {
  const t = Array.from({ length: 19 }, (_, i) => { const a = Math.PI - (i * Math.PI) / 18, r = i % 3 ? 82 : 76; return `M${(100 + Math.cos(a) * 90).toFixed(1)} ${(100 - Math.sin(a) * 90).toFixed(1)}L${(100 + Math.cos(a) * r).toFixed(1)} ${(100 - Math.sin(a) * r).toFixed(1)}`; }).join("");
  return (
    <svg viewBox="0 0 200 122" className="axis" role="img" aria-label="Axis scale from 0 to 180 degrees with the lens at 12 degrees">
      <path d="M10 100A90 90 0 0 1 190 100" className="ax-o" /><path d={t} className="ax-t" /><circle cx="100" cy="100" r="3" />
      <path d={`M${(100 - Math.cos(0.209) * 72).toFixed(1)} ${(100 + Math.sin(0.209) * 72).toFixed(1)}L${(100 + Math.cos(0.209) * 72).toFixed(1)} ${(100 - Math.sin(0.209) * 72).toFixed(1)}`} className="ax-n" />
      <text x="176" y="116">0</text><text x="100" y="40" textAnchor="middle">90</text><text x="8" y="116">180</text>
    </svg>
  );
};

/* 10. Theatre check: the eye has to match the plan. Behaviour: data-eyecheck */
export const TheatreScreen = () => (
  <Screen app="Theatre check" meta="Theatre 1, case 3">
    <p className="scr-title">Before the operation starts</p>
    <div className="tick-list" style={{ marginTop: 12 }}><Tick on>Patient confirmed: Margaret Ellis</Tick><Tick on>Procedure confirmed: cataract surgery</Tick><Tick>Lens on the trolley matches the plan: +21.5 D</Tick></div>
    <div className="eyecheck" data-eyecheck="R" role="group" aria-label="Which eye is marked?">
      <p>Which eye is marked?</p>
      <div><button type="button" data-eye-btn="R" aria-pressed="false"><Eye e="R" /></button><button type="button" data-eye-btn="L" aria-pressed="false"><Eye e="L" /></button></div>
      <p className="eyecheck-msg" role="status" data-eye-msg="">Waiting for the team to confirm the eye</p>
    </div>
  </Screen>
);

/* 11. Refractive suitability and cooling-off. Behaviour: data-cool */
export const SuitabilityScreen = () => (
  <Screen app="Suitability" meta="Aisha Rahman, 34" data-cool="2025-12-02">
    <Mirror caption="Refractive suitability, right and left eye" rows={[["Refraction", "−3.25 D", "−3.00 D"], ["Stable for", "2 years", "2 years"], ["Corneal thickness", "548 µm", "551 µm"], ["Clinician’s decision", <Pill key="r" tone="ok">Suitable</Pill>, <Pill key="l" tone="ok">Suitable</Pill>]]} />
    <div className="cool">
      <p>Cooling-off period your clinic sets</p>
      <div className="seg" role="group" aria-label="Cooling-off period">{[7, 14, 28].map((n) => <button key={n} type="button" data-days={n} aria-pressed={n === 14}>{n} days</button>)}</div>
      <p className="cool-out">Earliest date to confirm: <b aria-live="polite" data-cool-out="">Tuesday 16 December</b></p>
    </div>
  </Screen>
);

/* 12. Surgery enquiries */
export const EnquiriesScreen = () => (
  <Screen app="Surgery enquiries" meta="14 open" data-filter="">
    <Filter items={[["all", "All"], ["quote", "Quote sent"], ["think", "Deciding"], ["date", "Date booked"]]} />
    <Rows rows={[
      ["quote", "Hugo Lane", "Both eyes", "Quote sent 1 December", "info", "Opened twice"],
      ["think", "Aisha Rahman", "Both eyes", "Cooling-off to 16 December", "grey", "Still deciding"],
      ["think", "Nina Brandt", "Right eye", "Asked for a second visit", "grey", "Call on Friday"],
      ["date", "Owen Pike", "Both eyes", "Surgery 13 January", "ok", "Deposit received"],
    ]} />
  </Screen>
);

/* 13. Outcomes dashboard, by surgeon. Behaviour: data-pick */
export function OutcomesScreen() {
  const S: [string, Record<string, string>, number[]][] = [
    ["All surgeons", { ops: "222", rev: "94%", comp: "1.4%" }, [6, 21, 48, 25]],
    ["Mr Vance", { ops: "91", rev: "96%", comp: "1.1%" }, [5, 19, 50, 26]],
    ["Miss Adeyemi", { ops: "78", rev: "95%", comp: "1.3%" }, [6, 20, 47, 27]],
    ["Mr Kowal", { ops: "53", rev: "89%", comp: "1.9%" }, [8, 25, 46, 21]],
  ];
  return (
    <Screen app="Outcomes" meta="Cataract, October to December" data-pick="">
      <div className="seg wrap-seg" role="group" aria-label="Surgeon">{S.map(([n, v, b], i) => <button key={n} type="button" data-pick-btn={JSON.stringify({ ...v, ...Object.fromEntries(b.map((x, k) => [`b${k}`, `${x}%`])) })} aria-pressed={i === 0}>{n}</button>)}</div>
      <div className="stat3">{([["ops", "Operations"], ["rev", "Reviews completed"], ["comp", "Complications recorded"]] as const).map(([k, t]) => <p key={k}><b data-out={k}>{S[0][1][k]}</b><span>{t}</span></p>)}</div>
      <p className="scr-title">Vision at the final review, share of eyes</p>
      <ul className="hbars">{["Worse than 6/18", "6/18 to 6/12", "6/9", "6/6 or better"].map((t, k) => <li key={t}><span>{t}</span><i><em data-bar={`b${k}`} style={css({ width: `${S[0][2][k]}%` })} /></i><b data-out={`b${k}`}>{S[0][2][k]}%</b></li>)}</ul>
      <p className="scr-line"><Eye e="R">118 right eyes</Eye><Eye e="L">104 left eyes</Eye></p>
    </Screen>
  );
}

/* 14. Patient-reported outcomes. Behaviour: data-prom */
export const PromsScreen = () => (
  <Screen app="Patient questionnaire" meta="Six weeks after surgery" data-prom="">
    <p className="scr-title">How much does your sight get in the way of reading?</p>
    <div className="prom" role="group" aria-label="Answer">{["Not at all", "A little", "Quite a bit", "A lot"].map((t, i) => <button key={t} type="button" data-prom-btn={[12, 34, 62, 88][i]} aria-pressed={i === 1}>{t}</button>)}</div>
    <ul className="hbars"><li><span>Before surgery</span><i><em style={css({ width: "74%" })} /></i><b>Quite a bit</b></li><li><span>Today</span><i><em data-prom-bar="" style={css({ width: "34%" })} /></i><b data-prom-text="" aria-live="polite">A little</b></li></ul>
    <p className="scr-sub">A longer bar means more difficulty. Answers go to the record for the clinician to read.</p>
  </Screen>
);

/* 15. Shared diary: people, rooms and machines */
export function ScheduleScreen() {
  const T = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];
  const S: [string, [string, [number, number, string, string][]][]][] = [
    ["Ellerby", [["Vision room", [[1, 1, "M. Ellis", "a"], [3, 1, "D. Hart", "b"], [5, 1, "J. Amadi", "c"]]], ["Scanner", [[2, 1, "M. Ellis", "a"], [4, 1, "D. Hart", "b"], [6, 1, "J. Amadi", "c"]]], ["Mr Vance", [[1, 2, "Ward round", "x"], [4, 1, "M. Ellis", "a"], [6, 1, "D. Hart", "b"]]], ["Injection room", [[1, 4, "Injection list", "x"]]]]],
    ["Northgate", [["Vision room", [[2, 1, "I. Foss", "a"], [4, 1, "T. Aldous", "b"]]], ["Scanner", [[3, 1, "I. Foss", "a"], [5, 1, "T. Aldous", "b"]]], ["Miss Adeyemi", [[1, 1, "Letters", "x"], [5, 1, "I. Foss", "a"], [6, 1, "T. Aldous", "b"]]], ["Theatre 1", [[1, 6, "Cataract list, 6 patients", "x"]]]]],
  ];
  return (
    <Screen app="Diary" meta="Tuesday 13 January" data-tabset="">
      <TabBar id="sch" label="Site" items={S.map((s) => s[0])} />
      {S.map(([n, rooms], i) => (
        <Panel key={n} id="sch" i={i}>
          <div className="diary" role="table" aria-label={`Diary for ${n}`}>
            <div role="row" className="diary-h"><span role="columnheader">Room or person</span>{T.map((t) => <span key={t} role="columnheader">{t}</span>)}</div>
            {rooms.map(([r, slots]) => <div key={r} role="row"><b role="rowheader">{r}</b>{slots.map(([a, w, who, k]) => <span key={who} role="cell" className={`slot s-${k}`} style={css({ gridColumn: `${a + 1} / span ${w}` })}>{who}<span className="sr"> at {T[a - 1]}</span></span>)}</div>)}
          </div>
        </Panel>
      ))}
      <p className="scr-sub">The same patient keeps the same shade from room to room.</p>
    </Screen>
  );
}

/* 16. Workforce and compliance */
export function TeamScreen() {
  const T: [string, Row[]][] = [
    ["Registrations", [["x", "Mr A. Vance", "Consultant", "Renews 1 March", "ok", "Up to date"], ["x", "L. Marsh", "Ophthalmic nurse", "Renews 31 January", "warn", "Due soon"], ["x", "K. Osei", "Orthoptist", "Renews 30 September", "ok", "Up to date"]]],
    ["Policies", [["x", "Correct eye checks", "Version 4", "11 of 12 have read it", "info", "One to go"], ["x", "Urgent calls", "Version 2", "Everyone has read it", "ok", "Complete"]]],
    ["Equipment", [["x", "Scanner, Ellerby", "Serviced yearly", "Next: 9 February", "info", "Booked"], ["x", "Pressure device 2", "Checked monthly", "Next: 5 December", "warn", "Overdue"]]],
  ];
  return (
    <Screen app="Team and compliance" meta={CLINIC} data-tabset="">
      <TabBar id="tea" label="Show" items={T.map((t) => t[0])} />
      {T.map(([t, rows], i) => <Panel key={t} id="tea" i={i}><Rows rows={rows} /></Panel>)}
    </Screen>
  );
}

/* 17. Self-pay quote. Behaviour: data-pick */
export const QuoteScreen = () => (
  <Screen app="Quote" meta="Made-up prices" data-pick="">
    <div className="seg" role="group" aria-label="Eyes to treat">
      {([["Right eye", "£2,600", "£400", "Cataract surgery, right eye"], ["Left eye", "£2,600", "£400", "Cataract surgery, left eye"], ["Both eyes", "£5,000", "£800", "Cataract surgery, both eyes on separate days"]] as const).map(([t, a, b, c], i) => <button key={t} type="button" data-pick-btn={JSON.stringify({ total: a, dep: b, what: c })} aria-pressed={i === 0}>{t}</button>)}
    </div>
    <div className="quote-sum"><p data-out="what">Cataract surgery, right eye</p><b data-out="total">£2,600</b></div>
    <ul className="ticks small">{["Assessment and biometry", "Lens and theatre fees", "Consultant’s fee", "Two reviews after surgery"].map((t) => <li key={t}>{t}</li>)}</ul>
    <p className="scr-line"><Icon name="card" /><span>Deposit to book: <b data-out="dep">£400</b></span></p>
    <Do icon="mail" say="Quote sent to the patient’s portal">Send quote</Do>
  </Screen>
);

/* 18. Claims */
export const ClaimsScreen = () => (
  <Screen app="Claims" meta="December" data-filter="">
    <Filter items={[["all", "All"], ["act", "Needs action"], ["wait", "With insurer"], ["paid", "Paid"]]} />
    <Rows rows={[
      ["act", "Claim 2041", "R. Costa, right eye", "Authorisation missing", "warn", "Call insurer"],
      ["act", "Claim 2038", "S. Webb, left eye", "Code to check", "warn", "Check code"],
      ["wait", "Claim 2035", "M. Ellis, right eye", "Sent 28 November", "info", "With insurer"],
      ["paid", "Claim 2029", "P. Lister, left eye", "£610 received", "ok", "Paid"],
    ]} />
    <p className="scr-line"><Icon name="users" />Consultant fees this month: Ellerby £8,420, Northgate £3,150</p>
  </Screen>
);

/* 19. Clinic website on a laptop, portal on a phone with a drop schedule */
export const PortalScreen = () => (
  <div className="devices" role="group" aria-label="A clinic website on a laptop and the patient portal on a phone, design mock-up">
    <div className="laptop"><div className="lap-in">
      <div className="lap-nav"><b>{CLINIC}</b><span>Treatments</span><span>Consultants</span><span>Prices</span><em>Book online</em></div>
      <div className="lap-hero"><div><strong>Eye care in Ellerby, from consultants you can talk to</strong><p>Cataract, retina and glaucoma clinics, six days a week.</p><em>See appointment times</em></div><Rings needle={[20, 160]} /></div>
      <ul className="lap-row"><li><b>Cataract assessment</b>£180</li><li><b>Glaucoma check</b>£160</li><li><b>Retina clinic</b>£195</li></ul>
    </div></div>
    <div className="phone"><div className="phone-in">
      <div className="phone-notch"></div>
      <div className="ph-body" data-drops="">
        <p className="ph-hi">Hello Margaret</p><p className="scr-sub">Day 2 after your right eye surgery</p>
        <p className="ph-h"><Eye e="R">Right eye drops</Eye><small data-drops-n="">1 of 4</small></p>
        <div className="drops">{["8 am", "Midday", "4 pm", "8 pm"].map((t, i) => <button key={t} type="button" data-drop="" aria-pressed={i === 0}><i aria-hidden="true"><Icon name="check" /></i>{t}</button>)}</div>
        <p className="ph-h"><Eye e="L" /><small>No drops</small></p>
        <div className="ph-card"><Icon name="calendar" /><span><b>Review, 16 January</b>10:20, Ellerby clinic</span></div>
        <div className="ph-card"><Icon name="mail" /><span><b>Letter from Mr Vance</b>Ready to read</span></div>
        <p className="ph-warn">Pain or sudden loss of sight? Call the clinic now, or 111 when we are closed.</p>
      </div>
    </div></div>
  </div>
);

/* 20. The three demo websites */
export const DemoLinks = () => (
  <ul className="demo-links">{DEMOS.map((d) => <li key={d.id}><A href={`/demo/${d.id}/`} data-demo={d.id}><i style={css({ background: d.c.main })} aria-hidden="true"></i><span><b>{d.kind}</b><small>{d.name}, made up</small></span><Icon name="arrow" /></A></li>)}</ul>
);

/* 21. AI scribe: a draft until the clinician approves. Behaviour: data-ai */
export function ScribeScreen() {
  return (
    <Screen app="AI clinical scribe" meta="Margaret Ellis, 71" data-ai="" className="is-waiting">
      <p className="as-h"><span className="scr-title">Consultation note</span><span className="pill pill-info" data-ai-state="">Draft, not approved</span></p>
      <div className="note">
        <p>Reports glare when driving at night, worse in the right eye over six months.</p>
        <p><Eye e="R" />Cortical cataract. Vision 6/18. Surgery discussed, patient would like to go ahead.</p>
        <p><Eye e="L" />Early cataract. Vision 6/9. No treatment needed now.</p>
        <p>Plan: biometry today, right eye. Consent form sent to the portal.</p>
      </div>
      <p className="scr-title note-h">Letter to GP and optometrist</p>
      <div className="note">
        <p>Thank you for referring Mrs Ellis, who notices glare when driving at night.</p>
        <p>Her right eye has a cataract that limits her vision to 6/18. We discussed surgery, including the risks and the option to wait. She would like to go ahead.</p>
        <p>Her left eye has an early cataract. I will review it in six months.</p>
      </div>
      <div className="ai-tools" data-ai-wait=""><button type="button" className="mini-btn" data-approve=""><Icon name="check" />Approve</button><span className="scr-sub">Check and edit before you approve</span></div>
      <div className="stamp" data-approved="" hidden><Icon name="shield" /><div><b>Approved by Mr Vance</b><small data-approved-time=""></small></div><button type="button" className="mini-btn ghost" data-ai-reset="">Start again</button></div>
    </Screen>
  );
}

/* 22. AI receptionist transcript. It types out once when it comes into view. Behaviour: data-call */
export function CallScreen() {
  const T: ["ai" | "me", string][] = [
    ["ai", "Hello, Ellerby Eye Clinic. I’m an AI assistant. How can I help?"],
    ["me", "My optician says I have a cataract. Can I see someone?"],
    ["ai", "Yes. Do you have any pain, or a sudden change in your sight?"],
    ["me", "No, nothing like that."],
    ["ai", "Thank you. Mr Vance has Thursday at 14:00. An assessment is £180. Shall I book it?"],
    ["me", "Yes please."],
  ];
  return (
    <Screen app="AI receptionist" meta="Call, 18:42" data-call="">
      <div className="chat">{T.map(([w, t], i) => <p key={i} className={w === "me" ? "me" : undefined}><b>{w === "me" ? "Caller" : "AI receptionist"}</b><span>{t}</span></p>)}</div>
      <p className="booked"><Icon name="calendar" /><b>Booked: Thursday 14:00, cataract assessment</b></p>
      <div className="scr-foot"><button type="button" className="mini-btn ghost" data-call-again=""><Icon name="repeat" />Play again</button></div>
    </Screen>
  );
}

/* 23. Business intelligence. Behaviour: data-pick */
export function BiScreen() {
  const M: [string, string, string, number[]][] = [
    ["Waiting time", "19 days", "From referral to first appointment, down from 26 in July", [96, 90, 81, 78, 72, 70]],
    ["Conversion", "41%", "Consultations that led to surgery, up from 37% in July", [70, 72, 74, 73, 78, 80]],
    ["Activity", "1,284", "Patients seen in December, both sites", [68, 74, 77, 85, 88, 92]],
    ["Income", "£214k", "December, both sites and all payers", [62, 66, 70, 74, 79, 86]],
  ];
  const mo = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return (
    <Screen app="Business intelligence" meta="July to December" data-pick="">
      <div className="seg wrap-seg" role="group" aria-label="Measure">{M.map(([t, n, s, b], i) => <button key={t} type="button" data-pick-btn={JSON.stringify({ n, s, ...Object.fromEntries(b.map((x, k) => [`b${k}`, `${x}%`])) })} aria-pressed={i === 0}>{t}</button>)}</div>
      <p className="bi-n"><b data-out="n">{M[0][1]}</b><span data-out="s">{M[0][2]}</span></p>
      <ul className="vbars" aria-hidden="true">{mo.map((m, k) => <li key={m}><i><em data-bar={`b${k}`} data-bar-h="" style={css({ height: `${M[0][3][k]}%` })} /></i>{m}</li>)}</ul>
    </Screen>
  );
}

/* 24. Audit trail */
export const AuditScreen = () => (
  <Screen app="Audit trail" meta="Margaret Ellis, 71" data-filter="">
    <Filter items={[["all", "All"], ["view", "Viewed"], ["change", "Changed"], ["ok", "Approved"]]} />
    <Rows rows={[
      ["ok", "Mr A. Vance", "2 December, 10:52", "Approved AI draft note", "ok", "Approved"],
      ["change", "L. Marsh", "2 December, 10:06", "Added pressure, left eye", "info", "Changed"],
      ["view", "K. Osei", "2 December, 09:31", "Opened scan, right eye", "grey", "Viewed"],
      ["change", "Mr A. Vance", "2 December, 10:48", "Listed right eye for surgery", "info", "Changed"],
    ]} />
  </Screen>
);

export const SCREENS = {
  record: RecordScreen, flow: FlowScreen, oct: OctScreen, virtual: VirtualScreen, injections: InjectionScreen, intervals: IntervalScreen,
  glaucoma: GlaucomaScreen, followup: FollowUpScreen, surgery: SurgeryScreen, theatre: TheatreScreen, suitability: SuitabilityScreen, enquiries: EnquiriesScreen,
  outcomes: OutcomesScreen, proms: PromsScreen, schedule: ScheduleScreen, team: TeamScreen, quote: QuoteScreen, claims: ClaimsScreen,
  portal: PortalScreen, demos: DemoLinks, scribe: ScribeScreen, call: CallScreen, bi: BiScreen, audit: AuditScreen,
};
export type ScreenName = keyof typeof SCREENS;
/** Shown flat, not in the angled 3D stage */
export const FLAT = new Set<ScreenName>(["portal", "demos"]);
