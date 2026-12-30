import { Icon } from "@/components/core/Icon";
import type { IconName } from "@/components/core/icons";
import { CtaBand, FaqBlock, Orbs, Page, PageHero, SecHead, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Soon } from "@/components/site/Soon";
import { PRACTICE_TYPES } from "@/lib/site/content";
import { shown, type Feature } from "@/lib/site/features";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/pricing/",
  title: "Ophthalmology Software Pricing | Opticos by NYMO",
  description: "Ophthalmology software pricing for consultants, eye clinics, groups and hospitals. See what is typically included, what affects the price, and request a quote.",
});

// Brief: four customer types. "Until then, each card says Request a quote": add a starting price here once agreed.
const TYPES: [text: string, list: string[]][] = [
  ["One consultant working across one or more private hospitals.", ["Two-eye EMR", "AI scribe and letters", "Patient portal", "Billing and consultant fees across hospitals"]],
  ["One site with clinics, imaging and possibly a treatment room.", ["Everything for consultants", "Scheduling for rooms and imaging", "Injection clinics", "Glaucoma monitoring", "Clinic website and AI receptionist"]],
  ["Several clinics under one organisation.", ["Everything for a single clinic", "Multi-site scheduling", "Shared records", "Group reporting", "NYMO Compliance and NYMO Workforce"]],
  ["Theatres, surgical lists and high volumes.", ["Everything for a group", "Surgical workflows and theatre lists", "Outcomes dashboards", "Audit (subject to confirmation)", "Integrations"]],
];
const AFFECTS: [IconName, string, string][] = [
  ["users", "Users", "The number of clinicians and staff"], ["clinic", "Locations", "The number of sites and hospitals"],
  ["link", "Integrations", "Imaging devices, laboratories and other connected systems"], ["eye", "Specialist modules", "Surgery, injection clinics, glaucoma, outcomes and audit"],
  ["layout", "Digital options", "Branded clinic website, AI receptionist and online payments"], ["box", "Implementation", "Data import, template set-up and training"],
];
const ADDONS: [string, string, Feature?][] = [
  ["AI receptionist", "Answers calls and website chat day and night, and books appointments.", "receptionist"],
  ["Branded website", "Your clinic’s own site, built and hosted by NYMO.", "websites"],
  ["NYMO Workforce", "Rotas, attendance, training and registrations.", "workforce"],
  ["NYMO Compliance", "Policies, incidents, audits and equipment checks.", "compliance"],
  ["Extra integrations", "More devices, laboratories or systems, once we confirm they are supported."],
];
const FAQ_IDX = [27, 28, 29, 30];

export default function Pricing() {
  return (
    <Page path="/pricing/" schema={[crumbSchema("/pricing/", "Pricing"), faqSchema(FAQ_IDX)]}>
      <PageHero h1="Pricing for eye clinics and hospitals" lead="Four types of practice, one clear quote. Find the one closest to yours, see what is typically included and tell us what you need.">
        <div className="btn-row rise r3"><a className="btn btn-primary" href="#quote">Get a quote<Icon name="arrow" /></a><a className="btn btn-ghost" href="/book-a-demo/">Book a Demo</a></div>
      </PageHero>

      <section className="sec" aria-labelledby="plans-h"><div className="wrap">
        <SecHead h2="Which is closest to you?" id="plans-h" />
        <div className="g4 plan-cards">
          {TYPES.map(([text, list], i) => (
            <article key={text} id={`type-${i + 1}`} className="card reveal" style={vars({ "--d": i })}>
              <h3>{PRACTICE_TYPES[i]}</h3><p>{text}</p><p className="plan-inc">Typically included</p>
              <ul>{list.map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul>
              <a className="btn btn-outline" href="#quote" data-plan={PRACTICE_TYPES[i]}>Request a quote<span className="sr"> for {PRACTICE_TYPES[i]}</span></a>
            </article>
          ))}
        </div>
      </div></section>

      <section className="sec sec-pale" aria-labelledby="aff-h"><div className="wrap">
        <SecHead h2="What affects the price" id="aff-h" />
        <ul className="biz affects">{AFFECTS.map(([icon, t, p], i) => <li key={t} className="reveal" style={vars({ "--d": i % 3 })}><Icon name={icon} /><div><h3>{t}</h3><p>{p}</p></div></li>)}</ul>
      </div></section>

      <section className="sec" aria-labelledby="add-h"><div className="wrap split addon-split">
        <div className="prose reveal"><h2 id="add-h">Add what you need, when you need it</h2><p className="lead" style={{ marginTop: 18 }}>Start with the clinical record and add the rest later. Each add-on is priced separately, so you can see what it costs before you decide.</p></div>
        <dl className="addons reveal">{ADDONS.filter((x) => shown(x[2])).map(([t, p, f]) => <div key={t}><dt>{t} <Soon f={f} quiet /></dt><dd>{p}</dd></div>)}</dl>
      </div></section>

      <section className="sec sec-dark on-dark quote-sec" aria-labelledby="q-h"><Orbs /><div className="wrap split">
        <div className="prose reveal"><h2 id="q-h">Tell us about your practice</h2>
          <p className="lead" style={{ marginTop: 18 }}>We will call to ask about your users, sites and devices, then send a written quote. It will show the monthly cost, any set-up fee and what each part covers.</p>
          <ul className="ticks">{["No obligation to go ahead", "Your devices checked before you commit", "A demo first, if you would like one"].map((t) => <li key={t}>{t}</li>)}</ul></div>
        <EnquiryForm quote />
      </div></section>

      <FaqBlock idx={FAQ_IDX} h2="Pricing questions" />
      <CtaBand />
    </Page>
  );
}
