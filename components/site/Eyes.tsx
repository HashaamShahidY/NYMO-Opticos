// The two-eye record: the signature of the Opticos site (brief: "build the two-eye record as a reusable
// component"). Right eye on the left, left eye on the right, as clinicians draw them. Always named in words;
// the right eye is a solid iris line and the left a dashed teal line, so colour is never the only difference.
import type { CSSProperties, ReactNode } from "react";

const css = (o: Record<string, string | number>) => o as CSSProperties;
const f1 = (n: number) => n.toFixed(1); // fixed decimals: the server and the browser must print the same text

/** Right / left marker, always with the word beside it */
export const Eye = ({ e, children }: { e: "R" | "L"; children?: ReactNode }) => (
  <span className={`eye eye-${e.toLowerCase()}`}><i aria-hidden="true">{e}</i>{children ?? (e === "R" ? "Right eye" : "Left eye")}</span>
);

/* ---------------- twin rings: the R and L device ----------------
   Two lens-axis scales, the kind used to record an axis in degrees. Drawn, never a photo of an eye. */
export function Rings({ className = "", needle = [35, 145] }: { className?: string; needle?: [number, number] }) {
  const ring = (cx: number, k: 0 | 1) => {
    const ticks = Array.from({ length: 72 }, (_, i) => {
      const a = (i * 5 * Math.PI) / 180, big = i % 6 === 0, r1 = 150, r2 = big ? 132 : i % 2 ? 145 : 141;
      return `M${f1(cx + Math.cos(a) * r1)} ${f1(170 + Math.sin(a) * r1)}L${f1(cx + Math.cos(a) * r2)} ${f1(170 + Math.sin(a) * r2)}`;
    }).join("");
    return (
      <g className={k ? "ring-l" : "ring-r"}>
        <circle cx={cx} cy={170} r={150} className="ring-o" pathLength={100} /><circle cx={cx} cy={170} r={112} className="ring-i" />
        <path d={ticks} className="ring-t" />
        <g className="ring-n" style={css({ "--a": `${needle[k]}deg`, transformOrigin: `${cx}px 170px` })}><path d={`M${cx - 126} 170H${cx - 18}M${cx + 18} 170H${cx + 126}`} /><circle cx={cx - 126} cy={170} r={4} /><circle cx={cx + 126} cy={170} r={4} /></g>
        <text x={cx} y={180} textAnchor="middle">{k ? "L" : "R"}</text>
      </g>
    );
  };
  return <svg className={`rings ${className}`} viewBox="0 0 580 340" aria-hidden="true">{ring(170, 0)}{ring(410, 1)}</svg>;
}

/* ---------------- scan thumbnail ----------------
   An illustration of the layers in a cross-section scan. Not a real patient's image (brief: sample scans only). */
export function Scan({ dip = 16, swell = 0, fluid = 0, label }: { dip?: number; swell?: number; fluid?: number; label: string }) {
  const xs = Array.from({ length: 41 }, (_, i) => i * 6);
  const g = (x: number, w: number) => Math.exp(-(((x - 120) / w) ** 2));
  // top surface first, then deeper layers; the dip fades with depth and swelling lifts the upper layers
  const layer = (n: number) => xs.map((x) => {
    const bow = ((x - 120) / 120) ** 2 * -7, wob = Math.sin(x / 13 + n * 1.7) * 0.7;
    return [x, 34 + n * 7.4 + bow + wob + dip * g(x, 26) * Math.max(0, 1 - n * 0.24) - swell * g(x, 62) * Math.max(0, 1 - n * 0.17)] as const;
  });
  const L = Array.from({ length: 8 }, (_, n) => layer(n)), line = (p: readonly (readonly [number, number])[]) => p.map(([x, y]) => `${x} ${f1(y)}`).join("L");
  const tone = [0.78, 0.34, 0.58, 0.24, 0.5, 0.2, 0.95];
  return (
    <svg className="scan" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width="240" height="120" fill="#070D1C" />
      {tone.map((o, i) => <path key={i} d={`M${line(L[i])}L${line([...L[i + 1]].reverse())}Z`} fill="#DFE3FF" opacity={o} />)}
      <path d={`M${line(L[7])}L240 120L0 120Z`} fill="#DFE3FF" opacity=".16" />
      {fluid ? <><ellipse cx="112" cy="58" rx={9 + fluid} ry={4 + fluid * 0.6} fill="#070D1C" opacity=".88" /><ellipse cx="136" cy="61" rx={5 + fluid * 0.7} ry={3 + fluid * 0.4} fill="#070D1C" opacity=".8" /></> : null}
    </svg>
  );
}

/* ---------------- trend line for one eye ---------------- */
type Trend = { e: "R" | "L"; v: number[]; min: number; max: number; target?: number; w?: number; h?: number; at?: number; labels?: string[]; unit?: string };
export function TrendLine({ e, v, min, max, target, w = 280, h = 64, at = v.length - 1, labels, unit = "" }: Trend) {
  const P = 8, B = labels ? 20 : 0, x = (i: number) => P + (i * (w - P * 2)) / (v.length - 1), y = (n: number) => P + ((max - n) * (h - P * 2 - B)) / (max - min);
  const pts = v.map((n, i) => [x(i), y(n)] as const);
  return (
    <svg className={`trend trend-${e.toLowerCase()}`} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${e === "R" ? "Right" : "Left"} eye: ${v.map((n) => `${n}${unit}`).join(", ")}${target ? `. Target ${target}${unit}` : ""}`}>
      {target ? <><line className="t-target" x1={P} x2={w - P} y1={f1(y(target))} y2={f1(y(target))} /><text className="t-tl" x={P} y={f1(y(target) + 14)}>Target {target}</text></> : null}
      <path className="t-line" d={`M${pts.map(([a, b]) => `${f1(a)} ${f1(b)}`).join("L")}`} pathLength={100} />
      {pts.map(([a, b], i) => <circle key={i} className="t-dot" cx={f1(a)} cy={f1(b)} r={2.6} />)}
      <circle className="t-now" data-er-dot={e} data-pts={JSON.stringify(pts.map(([a, b]) => [+f1(a), +f1(b)]))} cx={f1(pts[at][0])} cy={f1(pts[at][1])} r={5.5} />
      {labels ? labels.map((t, i) => <text key={i} className="t-x" x={f1(x(i))} y={h - 4} textAnchor={i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"}>{t}</text>) : null}
    </svg>
  );
}

/* ---------------- the record itself: hero (dark) and light screens ----------------
   Behaviour: data-er in lib/site/behaviour.js. Choosing a visit moves both eyes to that date. */
export const VISITS = ["12 Mar", "10 Jun", "9 Sep", "2 Dec"];
const DATA = {
  R: { va: ["6/12", "6/12", "6/18", "6/18"], iop: [18, 17, 17, 16], find: ["Cataract, early", "Cataract, watch", "Cataract, discuss", "Listed for surgery"] },
  L: { va: ["6/9", "6/9", "6/9", "6/9"], iop: [17, 18, 16, 17], find: ["Clear lens", "Clear lens", "Early cataract", "Review in 6 months"] },
};
export function EyeRecord({ dark = false }: { dark?: boolean }) {
  const last = VISITS.length - 1;
  const col = (e: "R" | "L") => {
    const d = DATA[e], w = e === "R" ? "Right" : "Left";
    return (
      <section className={`er-eye er-${e.toLowerCase()}`} aria-label={`${w} eye`}>
        <p className="er-h"><Eye e={e} /><span data-er-t={JSON.stringify(d.find)}>{d.find[last]}</span></p>
        <div className="er-row">
          <dl><div><dt>Vision</dt><dd data-er-t={JSON.stringify(d.va)}>{d.va[last]}</dd></div><div><dt>Pressure</dt><dd><span data-er-t={JSON.stringify(d.iop)}>{d.iop[last]}</span><small> mmHg</small></dd></div></dl>
          <Scan dip={e === "R" ? 15 : 17} label={`${w} eye scan, illustration`} />
        </div>
        <p className="er-cap">Pressure since March</p>
        <TrendLine e={e} v={d.iop} min={14} max={20} h={56} />
      </section>
    );
  };
  return (
    <div className={`er${dark ? " er-dark" : ""}`} data-er="" role="group" aria-label="Two-eye clinical record, example with a made-up patient">
      <div className="er-top">
        <p><b>Margaret Ellis</b><small>71 · made-up patient</small></p>
        <div className="er-visits" role="group" aria-label="Visit">{VISITS.map((t, i) => <button key={t} type="button" data-er-visit={i} aria-pressed={i === last}>{t}</button>)}</div>
      </div>
      <div className="er-cols">{col("R")}{col("L")}</div>
    </div>
  );
}

/** One patient, one line for each eye: sits under the photo on product pages */
export const EyePair = ({ title, r, l }: { title: string; r: string; l: string }) => (
  <figcaption className="pair"><b>{title}</b><span className="pair-in"><span><Eye e="R" /><em>{r}</em></span><span><Eye e="L" /><em>{l}</em></span></span></figcaption>
);

/** Small record preview inside the Clinics menu */
export const MenuEyes = () => (
  <div className="menu-eyes" aria-hidden="true">
    {(["R", "L"] as const).map((e) => <div key={e}><Eye e={e} /><strong>{DATA[e].va[3]}</strong><TrendLine e={e} v={DATA[e].iop} min={14} max={20} w={120} h={40} /></div>)}
  </div>
);

/** Mirrored rows: the label sits in the middle, right eye to its left and left eye to its right */
export const Mirror = ({ rows, caption }: { rows: [label: string, r: ReactNode, l: ReactNode][]; caption: string }) => (
  <table className="mirror"><caption className="sr">{caption}</caption>
    <thead><tr><th scope="col"><Eye e="R" /></th><td></td><th scope="col"><Eye e="L" /></th></tr></thead>
    <tbody>{rows.map(([t, r, l]) => <tr key={t}><td>{r}</td><th scope="row">{t}</th><td>{l}</td></tr>)}</tbody>
  </table>
);
