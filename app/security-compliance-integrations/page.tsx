import { Icon } from "@/components/core/Icon";
import type { IconName } from "@/components/core/icons";
import { CtaBand, FaqBlock, IntegrationLogos, Page, PageHero, Related, SecHead, SecurityBlocks, SetupSteps, Stage, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { HeroPhoto, hasPhoto } from "@/components/site/Photo";
import { AuditScreen } from "@/components/site/Screens";
import { MARKS, PAGE_PHOTOS, SECURITY_PAGE as P } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({ path: P.slug, title: P.title, description: P.meta });
const FAQ_IDX = [25, 2, 26, 24];
const DEVICES: [IconName, string, string][] = [
  ["layout", "OCT scans", "Filed against the right or left eye, ready to compare."],
  ["eye", "Fundus photos", "Beside the findings from the same visit."],
  ["chart", "Visual fields", "Charted over time with pressures."],
  ["pulse", "Biometry", "Brought into the surgical plan."],
];

export default function Security() {
  const photo = PAGE_PHOTOS[P.slug];
  return (
    <Page path={P.slug} schema={[crumbSchema(P.slug, P.h1), faqSchema(FAQ_IDX)]}>
      <PageHero h1={P.h1} lead={P.lead} pair={["Every change, on the record", "Listed for surgery, 2 December, 10:48", "Pressure added, 2 December, 10:06"]} media={hasPhoto(photo) ? <HeroPhoto src={photo} /> : null} />
      <section className="sec" aria-labelledby="s-h"><div className="wrap">
        <SecHead h2="How your records are protected" id="s-h" />
        <SecurityBlocks />
        {/* Brief: show only the marks confirmed as covering Opticos. MARKS in lib/site/content.ts is empty until NYMO confirms them */}
        <p className="reveal marks-note">{MARKS.length ? `Assurance marks held for Opticos: ${MARKS.join(", ")}.` : <>Need our current certificates for your own checks? <a href="/book-a-demo/" data-intent="speak">Ask our team</a> and we will tell you exactly what covers Opticos today.</>}</p>
      </div></section>
      <section className="sec sec-dark on-dark" aria-labelledby="au-h"><div className="wrap split rev">
        <div className="prose reveal"><h2 id="au-h">Who changed it, for which eye, and when</h2><p className="lead" style={{ marginTop: 18 }}>A question about a record can come months later. Opticos keeps the name, the time, the eye and the change, so you can answer it with facts.</p></div>
        <div className="reveal" style={vars({ "--d": 1 })}><Stage ry={4}><AuditScreen /></Stage></div>
      </div></section>
      <section className="sec sec-pale after-dark" aria-labelledby="dev-h"><div className="wrap">
        <SecHead h2="Your imaging devices" id="dev-h" lead="Opticos connects to supported devices. Send us the make and model of each one, and we will tell you what works before you sign anything." />
        <div className="g4">{DEVICES.map(([icon, t, p], i) => <article key={t} className="card reveal" style={vars({ "--d": i })}><span className="ic"><Icon name={icon} /></span><h3>{t}</h3><p>{p}</p></article>)}</div>
      </div></section>
      <section className="sec" aria-labelledby="int-h"><div className="wrap">
        <SecHead h2="The everyday systems around it" id="int-h" lead="Diaries, video calls, accounts and payments. Tell us what your team uses, and we will confirm how it connects." />
        <IntegrationLogos />
      </div></section>
      <section className="sec sec-pale" aria-labelledby="mv-h"><div className="wrap">
        <SecHead h2="Moving to Opticos" id="mv-h" />
        <SetupSteps />
        <div className="btn-row reveal"><a className="btn btn-outline" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a></div>
      </div></section>
      <Related slugs={["/ophthalmology-emr/", "/ophthalmic-imaging/", "/pricing/"]} />
      <FaqBlock idx={FAQ_IDX} h2="Common questions" />
      <CtaBand />
    </Page>
  );
}
