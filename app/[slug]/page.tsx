import { notFound } from "next/navigation";
import { Icon } from "@/components/core/Icon";
import { CtaBand, FaqBlock, Features, Page, PageHero, Related, SecHead, Stage, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { CallScreen, FLAT, SCREENS } from "@/components/site/Screens";
import { HeroPhoto, hasPhoto } from "@/components/site/Photo";
import { INNER, PAGE_PHOTOS, type Block } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

// The 11 product pages share one template: hero with one made-up patient's two eyes, a real problem and the
// screen that answers it, features, a second screen, related pages, FAQs. Data: lib/site/content.ts.
const bySlug = (slug: string) => INNER.find((p) => p.slug === `/${slug}/`);

export const dynamicParams = false;
export function generateStaticParams() {
  return INNER.map((p) => ({ slug: p.slug.replace(/\//g, "") }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = bySlug((await params).slug);
  return p ? pageMeta({ path: p.slug, title: p.title, description: p.meta }) : {};
}

function SplitBlock({ b, id, dark = false }: { b: Block; id: string; dark?: boolean }) {
  const Screen = SCREENS[b.screen];
  return (
    <section className={`sec${dark ? " sec-dark on-dark" : ""}`} aria-labelledby={id}><div className={`wrap split${dark ? " rev" : ""}${b.wide ? " portal-split" : ""}`}>
      <div className="prose reveal"><h2 id={id}>{b.h2}</h2>
        {b.p.map((x, i) => <p key={i} className="lead" style={i === 0 ? { marginTop: 18 } : undefined}>{x}</p>)}
        {b.ticks ? <ul className="ticks">{b.ticks.map((x) => <li key={x}>{x}</li>)}</ul> : null}
        {b.callout ? <p className="callout">{b.callout}</p> : null}
        {dark ? null : <div className="btn-row"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a></div>}</div>
      <div className="reveal" style={vars({ "--d": 1 })}>{FLAT.has(b.screen) ? <Screen /> : <Stage ry={dark ? 4 : -4}><Screen /></Stage>}</div>
    </div></section>
  );
}

export default async function InnerPage({ params }: Props) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const photo = PAGE_PHOTOS[p.slug];
  return (
    <Page path={p.slug} schema={[crumbSchema(p.slug, p.h1), faqSchema(p.faqs)]}>
      <PageHero h1={p.h1} group={p.group} lead={p.lead} pair={p.pair} media={photo && hasPhoto(photo) ? <HeroPhoto src={photo} /> : null} />
      <SplitBlock b={p.main} id="s-h" />
      <section className="sec sec-pale" aria-labelledby="f-h"><div className="wrap">
        <SecHead h2={p.features.h2} id="f-h" />
        <Features items={p.features.items} />
      </div></section>
      {p.slug === "/ai-business-management/" ? (
        <section className="sec" aria-labelledby="rx-h"><div className="wrap split rev">
          <div className="prose reveal"><h2 id="rx-h">A receptionist who can answer at 18:42</h2>
            <p className="lead" style={{ marginTop: 18 }}>People often ring after work, when the desk has closed. The AI receptionist says it is an AI, asks whether anything is urgent, then books, moves or answers.</p>
            <p className="lead">It never gives clinical advice. If a caller describes urgent symptoms, or a problem after surgery, the call goes to your on-call team or NHS 111.</p></div>
          <div className="reveal" style={vars({ "--d": 1 })}><Stage ry={4}><CallScreen /></Stage></div>
        </div></section>
      ) : null}
      <SplitBlock b={p.second} id="s2-h" dark />
      <Related slugs={p.related} />
      <FaqBlock idx={p.faqs} h2="Common questions" />
      <CtaBand />
    </Page>
  );
}
