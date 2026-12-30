// Page sections for Opticos: section heads, cards, 3D stage, the two-line patient pathway,
// FAQ, CTA band, page hero and JSON-LD. The R and L rings take the place of the globe on NYMO's other sites.
import type { CSSProperties, ReactNode } from "react";
import { A } from "./A";
import { Icon } from "./Icon";
import { Footer, Header } from "./Chrome";
import { Photo, hasPhoto } from "@/components/site/Photo";
import type { IconName } from "./icons";
import { EyePair, Rings } from "@/components/site/Eyes";
import { Soon } from "@/components/site/Soon";
import { shown, type Feature } from "@/lib/site/features";
import { ASSURANCE, FAQS, INTEGRATIONS, NAV, PATHWAY, SECURITY, SETUP, SITE, type Card, type Item } from "@/lib/site/content";

/** Inline CSS custom properties, e.g. vars({ "--d": 2 }) */
export const vars = (o: Record<string, string | number>, extra: CSSProperties = {}) => ({ ...o, ...extra }) as CSSProperties;
const strip = (s: string) => s.replace(/<[^>]+>/g, "");

/* ---------------- page shell ---------------- */
type Schema = Record<string, unknown>;
export function JsonLd({ schema = [] }: { schema?: Schema[] }) {
  const org = { "@type": "Organization", "@id": SITE.origin + "/#org", name: SITE.name, parentOrganization: { "@type": "Organization", name: SITE.company }, url: SITE.origin, telephone: "+44 330 088 7169", logo: SITE.origin + "/logo.svg" };
  const ld = { "@context": "https://schema.org", "@graph": [org, ...schema] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />;
}

export function Page({ path, demoPage = false, schema, children }: { path: string; demoPage?: boolean; schema?: Schema[]; children: ReactNode }) {
  return (
    <>
      <JsonLd schema={schema} />
      <Header path={path} demoPage={demoPage} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}

/* ---------------- small parts ---------------- */
export const Eyebrow = ({ children }: { children: ReactNode }) => <p className="eyebrow">{children}</p>;

export function SecHead({ eb, h2, id, lead, center = false }: { eb?: string; h2: ReactNode; id?: string; lead?: ReactNode; center?: boolean }) {
  const title = <h2>{id ? <span id={id}>{h2}</span> : h2}</h2>;
  if (center) return <div className="sec-head center reveal">{eb ? <Eyebrow>{eb}</Eyebrow> : null}{title}{lead ? <p className="lead">{lead}</p> : null}</div>;
  return <div className="sec-head reveal"><div>{eb ? <Eyebrow>{eb}</Eyebrow> : null}{title}</div>{lead ? <p className="lead">{lead}</p> : null}</div>;
}

export function CardLink({ c, i }: { c: Card; i: number }) {
  const img = c.img && hasPhoto(c.img) ? c.img : null;
  return (
    <article className={`card card-link reveal${img ? " has-photo" : ""}`} style={vars({ "--d": i })}>
      {img ? <Photo src={img} className="card-photo" sizes="(max-width: 560px) 92vw, (max-width: 1180px) 46vw, 290px" /> : null}
      {c.icon ? <span className="ic"><Icon name={c.icon} /></span> : null}
      <h3><A href={c.l[1]}>{c.t}</A></h3><p>{c.p}</p>
      <span className="link-arrow" aria-hidden="true">{c.l[0]}<Icon name="arrow" /></span>
    </article>
  );
}

export function FeatureCard({ icon, t, p, i, f }: { icon: IconName; t: string; p: string; i: number; f?: Feature }) {
  return (
    <article className="card reveal" style={vars({ "--d": i % 3 })}>
      <span className="ic"><Icon name={icon} /></span>
      <h3>{t} <Soon f={f} /></h3><p>{p}</p>
    </article>
  );
}
/** Feature cards, leaving out anything planned or not supported (lib/site/features.ts) */
export const Features = ({ items }: { items: Item[] }) => <div className="g3">{items.filter((x) => shown(x[3])).map(([icon, t, x, f], i) => <FeatureCard key={t} icon={icon} t={t} p={x} i={i} f={f} />)}</div>;

/** Brief section 2: three assurances and, once confirmed, the marks */
export const AssuranceStrip = () => (
  <section className="assure-strip" aria-label="Security and assurance"><div className="wrap"><ul>{ASSURANCE.map((t) => <li key={t}><A href="/security-compliance-integrations/">{t}</A></li>)}</ul></div></section>
);

/** 3D stage: the screen floats in perspective, follows the pointer and casts a soft floor shadow. */
export function Stage({ children, ry = -4, rx = 2, max = 2 }: { children: ReactNode; ry?: number; rx?: number; max?: number }) {
  return (
    <div className="stage3d" data-tilt={max} data-rx={rx} data-ry={ry}>
      <div className="tilt" style={vars({ "--rx": `${rx}deg`, "--ry": `${ry}deg` })}>{children}</div>
      <div className="stage-floor" aria-hidden="true"></div>
    </div>
  );
}

export const Orbs = () => (
  <>
    <div className="orb a" data-parallax=".12" style={{ left: -160, top: "30%" }} aria-hidden="true"></div>
    <div className="orb b" data-parallax=".22" style={{ right: "8%", top: -60 }} aria-hidden="true"></div>
  </>
);

/* ---------------- patient pathway: two parallel lines, R and L, that join at each step ---------------- */
export function Pathway({ h2 = "From referral to report, one connected record", at = 2 }: { h2?: string; at?: number }) {
  const n = PATHWAY.length, x = (i: number) => 100 + i * 200;
  const wave = (s: 1 | -1) => `M0 ${80 + s * 26}C40 ${80 + s * 26} 60 80 ${x(0)} 80` + PATHWAY.slice(1).map((_, i) => `C${x(i) + 50} ${80 + s * 74} ${x(i + 1) - 50} ${80 + s * 74} ${x(i + 1)} 80`).join("") + `C${x(n - 1) + 40} 80 ${n * 200 - 40} ${80 + s * 26} ${n * 200} ${80 + s * 26}`;
  return (
    <section className="sec sec-dark on-dark pathway" aria-labelledby="pw-h"><div className="wrap">
      <SecHead h2={h2} id="pw-h" />
      <p className="pw-key" aria-hidden="true"><span className="k-r">R, right eye</span><span className="k-l">L, left eye</span></p>
      <div className="pw reveal">
        <svg viewBox={`0 0 ${n * 200} 160`} preserveAspectRatio="none" aria-hidden="true"><path className="pw-r" d={wave(-1)} pathLength={100} /><path className="pw-l" d={wave(1)} /></svg>
        <ol>{PATHWAY.map(([t, p], i) => <li key={t} className={i === at ? "meet" : undefined}><span className="pw-n" aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>)}</ol>
      </div>
    </div></section>
  );
}

/* ---------------- moving to Opticos ---------------- */
export const SetupSteps = () => <ol className="setup">{SETUP.map(([t, p], i) => <li key={t} className="reveal" style={vars({ "--d": i })}><span aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>)}</ol>;

/* ---------------- FAQ ---------------- */
export function FaqBlock({ idx, h2 = "Questions eye clinics ask us", first = true }: { idx: number[]; h2?: string; first?: boolean }) {
  return (
    <section className="sec" aria-labelledby="faq-h"><div className="wrap">
      <SecHead h2={h2} id="faq-h" center />
      <div className="faq reveal">
        {idx.map((n, i) => {
          const open = first && i === 0;
          // Answers are trusted site copy; links inside closed answers are taken out of the tab order.
          const html = open ? FAQS[n][1] : FAQS[n][1].replace(/<a /g, '<a tabindex="-1" ');
          return (
            <div key={n} className={`faq-item${open ? " open" : ""}`}>
              <h3><button type="button" aria-expanded={open} aria-controls={`faq-${n}`} id={`faq-b-${n}`}>{FAQS[n][0]}<span className="pm" aria-hidden="true"><Icon name="plus" /></span></button></h3>
              <div className="ans" id={`faq-${n}`} role="region" aria-labelledby={`faq-b-${n}`} aria-hidden={!open}><div><p dangerouslySetInnerHTML={{ __html: html }} /></div></div>
            </div>
          );
        })}
      </div>
    </div></section>
  );
}
export const faqSchema = (idx: number[]) => ({ "@type": "FAQPage", mainEntity: idx.map((n) => ({ "@type": "Question", name: FAQS[n][0], acceptedAnswer: { "@type": "Answer", text: strip(FAQS[n][1]) } })) });
export const crumbSchema = (path: string, name: string) => ({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.origin + "/" }, { "@type": "ListItem", position: 2, name, item: SITE.origin + path }] });

/* ---------------- CTA band: the R and L device behind the brief's final call to action ---------------- */
export function CtaBand({ h2 = <>See a cataract patient&rsquo;s journey in Opticos</>, p = "We will show you a referral, a two-eye assessment, surgical planning, consent, the operation record and the outcome." }: { h2?: ReactNode; p?: string }) {
  return (
    <section className="cta-band on-dark" aria-labelledby="cta-h">
      <Rings />
      <div className="wrap"><div className="reveal"><h2 id="cta-h">{h2}</h2><p className="lead">{p}</p>
        <div className="btn-row">
          <a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a>
          <A className="btn btn-ghost" href="/#demos">View Demo Websites</A>
          <p className="call">Call <a href={`tel:${SITE.tel}`} data-loc="cta">{SITE.phone}</a></p>
        </div></div></div>
    </section>
  );
}

export const SecurityBlocks = () => (
  <div className="g4">
    {SECURITY.map((s, i) => <article key={s.t} className="card sec-block reveal" style={vars({ "--d": i })}><span className="ic"><Icon name={s.icon} /></span><h3>{s.t}</h3><p>{s.p}</p></article>)}
  </div>
);

export const IntegrationLogos = () => (
  <div className="logos reveal">
    <span id="works-with">Works with</span>
    <ul aria-labelledby="works-with">
      {INTEGRATIONS.map(([name, logo]) => (
        // The name is written beside the logo, so the image itself needs no description
        <li key={name} className={logo ? undefined : "text"}>{logo ? <img src={`${process.env.NEXT_PUBLIC_ASSET_BASE ?? ""}/integrations/${logo}.svg`} alt="" width={30} height={30} loading="lazy" decoding="async" /> : null}{name}</li>
      ))}
    </ul>
  </div>
);

/* ---------------- inner-page hero + related ---------------- */
/** media: a framed photo in front of the R and L rings. pair: one made-up patient, a line for each eye */
export function PageHero({ h1, group, lead, children, media, pair }: { h1: string; group?: string | null; lead: string; children?: ReactNode; media?: ReactNode; pair?: [string, string, string] }) {
  return (
    <section className="phero on-dark" aria-labelledby="h1">
      <Orbs />
      <div className="wrap">
        <div className="phero-copy">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><A href="/">Home</A></li>{group ? <li>{group}</li> : null}<li aria-current="page">{h1}</li></ol></nav>
          <h1 id="h1" className="rise">{h1}</h1><p className="lead rise r2">{lead}</p>
          {children ?? (
            <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/#demos">View Demo Websites</A></div>
          )}
        </div>
        <div className={`phero-art rise r3${media ? " has-photo" : ""}`}><Rings />{media || pair ? <figure className="phero-fig">{media}{pair ? <EyePair title={pair[0]} r={pair[1]} l={pair[2]} /> : null}</figure> : null}</div>
      </div>
    </section>
  );
}

const NAV_DESC: Record<string, [string, string, string]> = Object.fromEntries(NAV.flatMap((g) => g.items.map((i) => [i[1], [i[0], i[1], i[2]]])));
NAV_DESC["/security-compliance-integrations/"] = ["Security", "/security-compliance-integrations/", "Data protection, connected systems and moving to Opticos"];
NAV_DESC["/pricing/"] = ["Pricing", "/pricing/", "Four types of practice, and what affects the price"];

export function Related({ slugs }: { slugs: string[] }) {
  return (
    <section className="sec sec-pale" aria-labelledby="rel-h"><div className="wrap">
      <SecHead h2="Explore more of Opticos" id="rel-h" />
      <div className="g3">
        {slugs.map((s, i) => {
          const n = NAV_DESC[s];
          return <article key={s} className="card card-link reveal" style={vars({ "--d": i })}><h3><A href={n[1]}>{n[0]}</A></h3><p>{n[2]}.</p><span className="link-arrow" aria-hidden="true">Read more<Icon name="arrow" /></span></article>;
        })}
      </div>
    </div></section>
  );
}

/** Short dark hero for legal, utility and 404 pages */
export function CompactHero({ h1, lead, crumbs = true, children }: { h1: string; lead: string; crumbs?: boolean; children?: ReactNode }) {
  return (
    <section className="phero compact on-dark">
      <Rings />
      <div className="wrap">
        {crumbs ? <nav aria-label="Breadcrumb"><ol className="crumbs"><li><A href="/">Home</A></li><li aria-current="page">{h1}</li></ol></nav> : null}
        <h1 id="h1">{h1}</h1><p className="lead">{lead}</p>{children}
      </div>
    </section>
  );
}
