import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import { Eye } from "@/components/site/Eyes";
import { Photo, hasPhoto } from "@/components/site/Photo";
import { DEMOS, type Demo } from "@/lib/site/demos";
import { pageMeta } from "@/lib/site/meta";
import "@/styles/site/demo.css";

// Demo clinic websites: noindex, out of the sitemap, a banner on every page, nothing sent or charged.
// Everything typed or chosen here stays in the visitor's browser (behaviour: lib/site/demo.js).
export const dynamicParams = false;
export const generateStaticParams = () => DEMOS.map((d) => ({ clinic: d.id }));
type Props = { params: Promise<{ clinic: string }> };
const find = async (p: Props["params"]) => { const { clinic } = await p; return DEMOS.find((d) => d.id === clinic); };

export async function generateMetadata({ params }: Props) {
  const d = await find(params);
  return d ? pageMeta({ path: `/demo/${d.id}/`, title: `${d.name} | Opticos demo website`, description: `An Opticos demo website for an imaginary clinic. ${d.card}`, noindex: true }) : {};
}

const money = (n: number) => (n ? `£${n}` : "Free");
const initials = (n: string) => n.replace(/^(Mr|Miss|Mrs|Ms|Dr) /, "").split(/[ -]/).map((x) => x[0]).slice(0, 2).join("");

export default async function DemoSite({ params }: Props) {
  const d = await find(params);
  if (!d) notFound();
  const nav: [string, string][] = [["Treatments", "#treatments"], ["Consultants", "#team"], ["Prices", "#prices"], ["Your portal", "#portal"]];
  return (
    <div className={`dm dm-${d.id}`} style={{ "--m": d.c.main, "--md": d.c.dark, "--ms": d.c.soft, "--mp": d.c.pop, "--mr": `${d.radius}px` } as CSSProperties} data-demo-site={d.id}>
      <a className="skip" href="#main">Skip to main content</a>
      <aside className="dm-banner" aria-label="About this demo">
        <p>This is an Opticos demo website. <span>The clinic, people and prices are made up.</span></p>
        <a href={`/book-a-demo/?demo=${d.id}`} data-demo-cta="">Make it yours<Icon name="arrow" /></a>
        <A className="dm-back" href="/#demos">All demos</A>
      </aside>
      <header className="dm-hdr"><div className="dm-w">
        <a className="dm-logo" href="#main"><Mark d={d} /><span><b>{d.name}</b><small>{d.tag}</small></span></a>
        <nav aria-label="Clinic">{nav.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a className="dm-btn" href="#book">Book online</a>
      </div></header>

      <main id="main" tabIndex={-1}>
        <section className="dm-hero"><div className="dm-w">
          <div><h1>{d.h1}</h1><p>{d.lead}</p>
            <div className="dm-row"><a className="dm-btn" href="#book">See appointment times</a><a className="dm-btn line" href="#prices">See prices</a></div>
            <dl>{d.facts.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl></div>
          {hasPhoto(d.photo) ? <figure><Photo src={d.photo} priority sizes="(max-width: 900px) 94vw, 560px" /></figure> : <figure className="dm-art" aria-hidden="true"><Mark d={d} /></figure>}
        </div></section>

        <section id="treatments" className="dm-sec"><div className="dm-w"><h2>{d.treat.h}</h2>
          <div className="dm-cards">{d.treat.items.map(([t, p, c]) => <article key={t}><h3>{t}</h3><p>{p}</p><b>{c}</b></article>)}</div>
        </div></section>

        <section id="book" className="dm-sec dm-tint"><div className="dm-w dm-book-w">
          <div><h2>Book online</h2><p>Choose what you need, then a day and a time. You will see the price before you confirm.</p>
            <ul className="dm-sites">{d.sites.map(([n, w]) => <li key={n}><Icon name="clinic" /><span><b>{n}</b>{w}</span></li>)}</ul></div>
          <form className="dm-book" data-book="" noValidate>
            <fieldset><legend>1. What do you need?</legend>{d.book.services.map(([n, l, c], i) => <label key={n}><input type="radio" name="s" value={n} data-cost={c} defaultChecked={i === 0} /><span><b>{n}</b><small>{l}</small></span><em>{money(c)}</em></label>)}</fieldset>
            <fieldset className="dm-pick"><legend>2. Which day in January?</legend>{d.book.days.map((x, i) => <label key={x}><input type="radio" name="d" value={x} defaultChecked={i === 0} /><span>{x}</span></label>)}</fieldset>
            <fieldset className="dm-pick"><legend>3. What time?</legend>{d.book.times.map((x, i) => <label key={x}><input type="radio" name="t" value={x} defaultChecked={i === 0} /><span>{x}</span></label>)}</fieldset>
            <p className="dm-sum"><span data-book-sum="">{d.book.services[0][0]}, {d.book.days[0]} January at {d.book.times[0]}</span><b data-book-cost="">{money(d.book.services[0][2])}</b></p>
            <button type="submit" className="dm-btn" data-book-go="">{d.book.services[0][2] ? "Continue to payment" : "Confirm booking"}</button>
            <div className="dm-pay" data-pay="" hidden tabIndex={-1}><p><b>Payment step</b>On a real clinic website the patient pays here. This is a demo, so there is no card form and nothing is charged.</p><button type="button" className="dm-btn" data-pay-go="">Pretend to pay</button></div>
            <div className="dm-done" data-done="" role="status" hidden><Icon name="check" /><p><b data-done-text=""></b>Demo booking only. No appointment has been made and no money has been taken.</p><button type="button" data-book-reset="">Start again</button></div>
          </form>
        </div></section>

        <section id="team" className="dm-sec"><div className="dm-w"><h2>{d.team.h}</h2>
          <ul className="dm-team">{d.team.people.map(([n, r, t]) => <li key={n}><i aria-hidden="true">{initials(n)}</i><div><h3>{n}</h3><b>{r}</b><p>{t}</p></div></li>)}</ul>
        </div></section>

        <section id="prices" className="dm-sec dm-tint"><div className="dm-w"><h2>Prices</h2>
          <table className="dm-prices"><caption className="sr">Prices at {d.name}</caption><thead className="sr"><tr><th scope="col">Service</th><th scope="col">What it includes</th><th scope="col">Price</th></tr></thead>
            <tbody>{d.prices.map(([n, c, w]) => <tr key={n}><th scope="row">{n}</th><td>{w}</td><td><b>{c}</b></td></tr>)}</tbody></table>
          <p className="dm-note">{d.priceNote}</p>
        </div></section>

        <section id="portal" className="dm-sec dm-dark"><div className="dm-w dm-portal-w">
          <div><h2>Your patient portal</h2><p>After booking, patients sign in to see their dates, letters and what is happening with each eye. This sample belongs to {d.portal.who}, who does not exist.</p></div>
          <div className="dm-portal" data-tabset="">
            <div role="tablist" aria-label="Sample portal">{["Next visit", "My eyes", "Letters"].map((t, i) => <button key={t} type="button" role="tab" id={`po-t${i}`} aria-controls={`po-p${i}`} aria-selected={i === 0} tabIndex={i ? -1 : 0}>{t}</button>)}</div>
            <div role="tabpanel" id="po-p0" aria-labelledby="po-t0"><p className="dm-big">{d.portal.next}</p><p>We will text you two days before. You can change the time until noon the day before.</p></div>
            <div role="tabpanel" id="po-p1" aria-labelledby="po-t1" hidden><div className="dm-eyes"><p><Eye e="R" />{d.portal.right}</p><p><Eye e="L" />{d.portal.left}</p></div></div>
            <div role="tabpanel" id="po-p2" aria-labelledby="po-t2" hidden><ul>{d.portal.letters.map((l) => <li key={l}><Icon name="mail" />{l}</li>)}</ul></div>
          </div>
        </div></section>
      </main>

      <section className="dm-chat" data-chat="" aria-label="AI receptionist">
        <button type="button" className="dm-chat-tog" aria-expanded="false" aria-controls="dm-chat-in" data-chat-tog=""><Icon name="chat" />Ask our AI receptionist</button>
        <div id="dm-chat-in" hidden>
          <header><b>AI receptionist</b><button type="button" aria-label="Close chat" data-chat-close=""><Icon name="x" /></button></header>
          <div className="dm-log" data-chat-log="" role="log" aria-live="polite" tabIndex={0}><p>Hello, I’m an AI assistant for {d.name}. I can help with bookings, prices and locations. I can’t give medical advice. What would you like to know?</p></div>
          <div className="dm-qs" role="group" aria-label="Choose a question">{d.chat.map((c) => <button key={c.q} type="button" data-q={c.a}>{c.q}</button>)}</div>
          <p className="dm-chat-note">Scripted demo. Real clinics can switch on live answers.</p>
        </div>
      </section>

      <footer className="dm-ftr"><div className="dm-w">
        <p><b>{d.name}</b><br />{d.phone} (made-up number)</p>
        <p>Website, booking and portal by <A href="/">Opticos by NYMO</A>. Emergency? Call 999. For urgent advice, call NHS 111.</p>
      </div></footer>
    </div>
  );
}

/** Each imaginary clinic has its own simple mark */
function Mark({ d }: { d: Demo }) {
  return (
    <svg viewBox="0 0 40 40" className="dm-mark" aria-hidden="true">
      {d.id === "consultant" ? <><path d="M20 3v34M3 20h34" /><circle cx="20" cy="20" r="10" /></> : null}
      {d.id === "clinic" ? <><path d="M6 27c4-14 24-14 28 0" /><path d="M11 31c4-8 14-8 18 0" /><circle cx="20" cy="11" r="3" /></> : null}
      {d.id === "hospital" ? <><rect x="5" y="16" width="8" height="19" /><rect x="16" y="6" width="8" height="29" /><rect x="27" y="12" width="8" height="23" /></> : null}
    </svg>
  );
}
