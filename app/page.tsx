import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import { AssuranceStrip, CardLink, CtaBand, FaqBlock, Orbs, Page, Pathway, SecHead, SetupSteps, Stage, faqSchema, vars } from "@/components/core/Sections";
import { EyeRecord, Rings } from "@/components/site/Eyes";
import { DemoCards } from "@/components/site/DemoCards";
import { HeroBackdrop, Photo, hasHeroPhoto, hasPhoto } from "@/components/site/Photo";
import { CallScreen, GlaucomaScreen, InjectionScreen, OctScreen, OutcomesScreen, PortalScreen, RecordScreen, ScribeScreen, SurgeryScreen } from "@/components/site/Screens";
import { Soon } from "@/components/site/Soon";
import { AUDIENCES, BUSINESS, HERO_PHOTO, HOME_FAQS, MOVE_PHOTO, PORTAL_LIST, SITE } from "@/lib/site/content";
import { shown } from "@/lib/site/features";
import { pageMeta } from "@/lib/site/meta";

// Copy is from the brief, section by section, word for word.
export const metadata = pageMeta({
  path: "/",
  title: "Ophthalmology Software UK | Two-Eye EMR | Opticos by NYMO",
  description: "Ophthalmology software built around both eyes: two-eye clinical records, imaging, cataract and refractive surgery, injection clinics, glaucoma and outcomes.",
});

const faqIdx = Array.from({ length: HOME_FAQS }, (_, i) => i);
const d1 = vars({ "--d": 1 });
const mt18 = { marginTop: 18 };
const More = ({ href, children }: { href: string; children: string }) => <A className="link-arrow" href={href}>{children}<Icon name="arrow" /></A>;

export default function Home() {
  const heroPhoto = hasHeroPhoto(HERO_PHOTO);
  return (
    <Page path="/" schema={[
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(faqIdx),
    ]}>
      {/* 1. Hero: a real cataract theatre, with the two-eye record in front of it */}
      <section className={`hero on-dark${heroPhoto ? " has-photo" : ""}`} aria-labelledby="h1">
        {heroPhoto ? <HeroBackdrop src={HERO_PHOTO} /> : null}
        <Rings className="hero-rings" /><Orbs />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="h1" className="rise">Ophthalmology software built around <em>both eyes</em></h1>
            <p className="lead rise r2">From first referral to surgical outcome, Opticos brings clinical records, imaging, surgery, injection clinics, audit and billing together in one secure platform.</p>
            <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/#demos">View Demo Websites</A></div>
            <p className="small rise r4">For consultant ophthalmologists, private eye clinics and surgical providers. Opticos is made by NYMO.</p>
          </div>
          <div className="hero-visual rise r3"><Stage ry={-7} rx={3} max={2}><EyeRecord dark /></Stage></div>
        </div>
      </section>

      {/* 2. Security and assurance */}
      <AssuranceStrip />

      {/* 3. Who we support */}
      <section className="sec" aria-labelledby="who-h"><div className="wrap">
        <SecHead h2="For every kind of private eye care provider" id="who-h" />
        <div className="g4 who">{AUDIENCES.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 4. The patient pathway */}
      <Pathway />

      {/* 5. The two-eye clinical record */}
      <section className="sec" aria-labelledby="rec-h"><div className="wrap split">
        <div className="prose reveal"><h2 id="rec-h">A clinical record designed for eyes</h2>
          <p className="lead" style={mt18}>Every finding, diagnosis, treatment and outcome is recorded against the right or left eye. Specialty templates, eye drawings and a clinic flow board help busy sessions run smoothly, and the AI clinical scribe drafts notes and letters for the clinician to check and approve.</p>
          <More href="/ophthalmology-emr/">Explore the two-eye EMR</More></div>
        <div className="reveal" style={d1}><Stage><RecordScreen /></Stage></div>
      </div></section>

      {/* 6. Imaging and diagnostics */}
      <section className="sec sec-dark on-dark" aria-labelledby="img-h"><Orbs /><div className="wrap split rev">
        <div className="prose reveal"><h2 id="img-h">Imaging connected to the clinical record</h2>
          <p className="lead" style={mt18}>Bring OCT scans, fundus photos, visual fields and biometry from supported devices into the record. Compare them over time for each eye, track investigations, and run virtual clinics.</p>
          <More href="/ophthalmic-imaging/">Explore imaging and diagnostics</More></div>
        <div className="reveal" style={d1}><Stage ry={4}><OctScreen /></Stage></div>
      </div></section>

      {/* 7. Cataract and refractive surgery */}
      <section className="sec after-dark" aria-labelledby="sur-h"><div className="wrap">
        <SecHead h2="Surgical workflows, from assessment to outcome" id="sur-h" />
        <div className="split surgery-split">
          <div className="reveal"><Stage ry={-4}><SurgeryScreen /></Stage></div>
          <dl className="three reveal" style={d1}>
            <div><dt>Planning</dt><dd>Record biometry, the chosen lens implant and target refraction for each eye, with a second check.</dd></div>
            <div><dt>Consent</dt><dd>Record the benefits, risks and alternatives discussed and the time the patient had to decide. Patients can complete forms in the portal.</dd></div>
            <div><dt>Theatre</dt><dd>Run lists and safety checklists with a right-eye or left-eye check, and record the operation and lens batch.</dd></div>
          </dl>
        </div>
        <div className="link-row reveal"><More href="/cataract-surgery-software/">Explore cataract surgery</More><More href="/refractive-surgery-software/">Explore refractive surgery</More></div>
      </div></section>

      {/* 8. Surgical outcomes and audit */}
      <section className="sec sec-pale" aria-labelledby="out-h"><div className="wrap split">
        <div className="prose reveal"><h2 id="out-h">Understand and report surgical outcomes</h2>
          <p className="lead" style={mt18}>Track visual results and complications by surgeon, procedure and site, and collect patient-reported outcomes through the portal.</p>
          <p className="callout">National Ophthalmology Database audit export: subject to confirmation.</p>
          <More href="/surgical-outcomes-audit/">Explore outcomes and audit</More></div>
        <div className="reveal" style={d1}><Stage><OutcomesScreen /></Stage></div>
      </div></section>

      {/* 9. Medical retina and injection clinics */}
      <section className="sec" aria-labelledby="ret-h"><div className="wrap split rev">
        <div className="prose reveal"><h2 id="ret-h">Keep injection clinics running to schedule</h2>
          <p className="lead" style={mt18}>Set treatment plans for each eye, extend or shorten intervals, book the next date at checkout and see which patients are overdue. Record the treatment, batch and eye for every visit.</p>
          <More href="/medical-retina-injection-clinics/">Explore medical retina and injection clinics</More></div>
        <div className="reveal" style={d1}><Stage ry={4}><InjectionScreen /></Stage></div>
      </div></section>

      {/* 10. Glaucoma monitoring */}
      <section className="sec sec-dark on-dark" aria-labelledby="gla-h"><Orbs /><div className="wrap">
        <SecHead h2="Keep glaucoma follow-ups on track" id="gla-h" lead="Chart pressures, fields and nerve scans over time for each eye, set target pressures and work from clear follow-up lists. Share care with community optometrists where your area allows." />
        <div className="reveal wide-screen"><GlaucomaScreen /></div>
        <p className="reveal"><More href="/glaucoma-monitoring/">Explore glaucoma monitoring</More></p>
      </div></section>

      {/* 11. Patient portal and clinic websites */}
      <section className="sec after-dark" aria-labelledby="por-h"><div className="wrap split portal-split">
        <div className="prose reveal"><h2 id="por-h">A better experience for every patient</h2>
          <ul className="ticks plain">{PORTAL_LIST.filter((x) => shown(x[2])).map(([t, p, f]) => <li key={t}><span><b>{t}{t.startsWith("Video") ? " " : ": "}</b>{p} <Soon f={f} quiet /></span></li>)}</ul>
          <More href="/patient-portal-clinic-websites/">Explore the patient portal and clinic websites</More></div>
        <div className="reveal" style={d1}><PortalScreen /></div>
      </div></section>

      {/* 12. AI scribe and AI receptionist */}
      <section className="sec sec-pale" aria-labelledby="ai-h"><div className="wrap">
        <SecHead h2="Less admin in the clinic and on the phone" id="ai-h" />
        <div className="g2 ai-duo">
          <div className="reveal"><h3>AI clinical scribe <Soon f="scribe" quiet /></h3><p>Drafts consultation notes, summaries and letters for the clinician to check, edit and approve. It doesn&rsquo;t diagnose or decide on treatment.</p><ScribeScreen /></div>
          <div className="reveal" style={d1}><h3>AI receptionist <Soon f="receptionist" quiet /></h3><p>Answers calls and chat 24/7, books appointments, answers questions about prices and consultants, captures surgery enquiries, and passes urgent calls straight to your team. It tells callers it is an AI assistant.</p><CallScreen /></div>
        </div>
        <p className="reveal center-link"><More href="/ai-business-management/">Explore AI and business management</More></p>
      </div></section>

      {/* 13. Demo websites */}
      <section className="sec sec-dark on-dark" id="demos" aria-labelledby="dem-h"><Orbs /><div className="wrap">
        <SecHead h2="See Opticos working on a real eye clinic website" id="dem-h" />
        <DemoCards />
      </div></section>

      {/* 14. Practice, billing and business management */}
      <section className="sec after-dark" aria-labelledby="biz-h"><div className="wrap">
        <SecHead h2="Run the business side with less effort" id="biz-h" />
        <ul className="biz">{BUSINESS.filter((x) => shown(x[4])).map(([icon, t, p, href, f], i) => <li key={t} className="reveal" style={vars({ "--d": i % 3 })}><Icon name={icon} /><div><h3><A href={href}>{t}</A> <Soon f={f} quiet /></h3><p>{p}</p></div></li>)}</ul>
      </div></section>

      {/* 15. Switching and security */}
      <section className="sec sec-pale" aria-labelledby="mov-h"><div className="wrap">
        <div className={`move reveal${hasPhoto(MOVE_PHOTO) ? "" : " bare"}`}>
          {hasPhoto(MOVE_PHOTO) ? <Photo src={MOVE_PHOTO} sizes="(max-width: 960px) 94vw, 1200px" /> : null}
          <div><h2 id="mov-h">Move to Opticos with confidence</h2>
            <p className="lead">We plan your move, import your data, set up your templates and train your team. Data is held in the UK, access is controlled by role and every action is recorded.</p>
            <a className="btn btn-primary" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a></div>
        </div>
        <SetupSteps />
      </div></section>

      {/* 16. FAQs */}
      <FaqBlock idx={faqIdx} />
      {/* 17. Final call to action */}
      <CtaBand />
    </Page>
  );
}
