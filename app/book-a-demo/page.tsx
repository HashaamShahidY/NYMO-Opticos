import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import { FaqBlock, Orbs, Page, crumbSchema, faqSchema } from "@/components/core/Sections";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Rings } from "@/components/site/Eyes";
import { SITE } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/book-a-demo/",
  title: "Book a Demo | Opticos by NYMO",
  description: "Book a demo of Opticos, ophthalmology software for UK consultants, eye clinics and surgical providers. Call 0330 088 7169 or send us four details.",
});

const FAQ_IDX = [22, 2, 26, 8];

export default function BookDemo() {
  return (
    <Page path="/book-a-demo/" demoPage schema={[crumbSchema("/book-a-demo/", "Book a demo"), faqSchema(FAQ_IDX)]}>
      <section className="phero demo on-dark" aria-labelledby="h1"><Rings /><Orbs /><div className="wrap">
        <div className="phero-copy">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><A href="/">Home</A></li><li aria-current="page">Book a demo</li></ol></nav>
          <h1 id="h1" className="rise">See your clinic, <em>both eyes at a time</em></h1>
          <p className="lead rise r2">Tell us what you treat and where you work. We will show you a referral, a two-eye assessment, surgical planning, consent, the operation record and the outcome.</p>
          <ul className="tick-chips rise r3">{["Consultants and clinics", "Hospitals and groups", "Made-up patients only", "UK-based team"].map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
          <ol className="next-steps rise r3">
            <li><span><b>Send your details</b>Four fields. We may send a code to check your phone and email.</span></li>
            <li><span><b>We call you</b>A member of our UK team calls to find a time that suits you.</span></li>
            <li><span><b>Your demo</b>We follow one made-up patient through Opticos, and answer questions about your devices, sites and data.</span></li>
          </ol>
          <div className="call-box rise r4"><span className="ic"><Icon name="phone" /></span><div><small>Prefer to talk now?</small><a href={`tel:${SITE.tel}`} data-loc="demo-page">{SITE.phone}</a></div></div>
        </div>
        <EnquiryForm />
      </div></section>
      <FaqBlock idx={FAQ_IDX} h2="Before you book" />
    </Page>
  );
}
