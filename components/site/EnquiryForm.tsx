import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import { PRACTICE_TYPES, SITE } from "@/lib/site/content";

const WAYS = [["sms", "mobile", "Text message"], ["whatsapp", "chat", "WhatsApp"], ["call", "phone", "Phone call"]] as const;
const HIDDEN = ["website", "source_page", "source_button", "intent", "campaign", "demo"];

type FieldProps = { id: string; label: string; type: string; ac: string; ph: string; inputMode?: "tel" };
function Field({ id, label, type, ac, ph, inputMode }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} type={type} autoComplete={ac} required aria-describedby={`${id}-err`} placeholder={ph} inputMode={inputMode} />
      <p className="err" id={`${id}-err`}><Icon name="alert" className="inl" /><span></span></p>
    </div>
  );
}

/** The one enquiry form: four fields, then a code to check the phone and email when that is switched on.
    Pricing adds the optional type of practice (brief). Behaviour: lib/core/behaviour.js and lib/core/verify.js. */
export function EnquiryForm({ quote = false }: { quote?: boolean }) {
  const page = quote ? "/pricing/" : "/book-a-demo/";
  return (
    <div className="form-card rise r2" id={quote ? "quote" : undefined}>
      <h2 {...(quote ? {} : { "data-intent-text": '{"demo":"Book a demo","quote":"Request a quote","speak":"Speak to our team"}' })}>{quote ? "Get a quote for your practice" : "Book a demo"}</h2>
      {/* Patients search similar words, so this sits above the form */}
      <p className="form-warn" role="note"><Icon name="alert" />For eye care providers only. If you are a patient, please contact your clinic, or NHS 111 for urgent advice.</p>
      {/* data-endpoint receives the form; data-verify checks the phone and email first. Next API routes here, PHP in the WordPress theme.
          method="post": if the script never loads, details must not end up in the page address. The action is
          this page, never /thank-you/: without the script nothing is sent, so nobody may be thanked */}
      <noscript><p className="form-warn form-warn-text">This form needs JavaScript, so we cannot receive your details here. Please call us on <a href={`tel:${SITE.tel}`}>{SITE.phone}</a>.</p></noscript>
      <form data-demo-form={quote ? "quote" : ""} noValidate data-endpoint={process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "/api/enquiry/"} data-verify={process.env.NEXT_PUBLIC_VERIFY_BASE ?? "/api/verify/"} method="post" action={page}>
        <div className="err-summary" tabIndex={-1} role="alert"><b>There is a problem</b><ul></ul></div>
        <Field id="name" label="Full name" type="text" ac="name" ph="Dr Alex Morgan" />
        <Field id="business" label="Business name" type="text" ac="organization" ph="Your clinic or hospital" />
        <Field id="phone" label="Telephone number" type="tel" ac="tel" ph="07700 900123" inputMode="tel" />
        <Field id="email" label="Email address" type="email" ac="email" ph="alex@yourclinic.co.uk" />
        <p className="field-hint" data-email-hint="" role="status" hidden>Did you mean <button type="button"></button>?</p>
        {quote ? (
          <div className="field"><label htmlFor="package">Type of practice <small>(optional)</small></label>
            <select id="package" name="package" defaultValue=""><option value="">Choose if you know</option>{PRACTICE_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
        ) : <input type="hidden" name="package" />}
        {HIDDEN.map((n) => <input key={n} type="hidden" name={n} />)}
        <div className="form-foot"><button type="submit" className="btn btn-primary" disabled><span>{quote ? "Request my quote" : "Send my details"}</span><Icon name="arrow" /></button>
          <p className="privacy-note"><Icon name="lock" /><span>We only use your details to contact you about Opticos. See our <A href="/privacy-policy/">privacy policy</A> and <A href="/terms/">website terms</A>.</span></p></div>
      </form>
      {/* Second step, shown by lib/core/verify.js when code verification is switched on */}
      <form className="verify" data-verify-panel="" noValidate hidden method="post" action={page}>
        <p className="verify-step" data-v="step"></p>
        <h3 tabIndex={-1} data-v="title"></h3>
        <p data-v="text"></p>
        <div className="verify-ways" role="group" aria-label="How to send the code" data-v="ways">
          {WAYS.map(([id, icon, label]) => <button key={id} type="button" className="btn btn-outline" data-way={id}><Icon name={icon} />{label}</button>)}
        </div>
        <div data-v="entry">
          <div className="field">
            <label htmlFor="code">Enter the code</label>
            <input id="code" name="code" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={12} aria-describedby="code-err" />
          </div>
          <button type="submit" className="btn btn-primary"><span>Confirm</span><Icon name="arrow" /></button>
          <div className="verify-more"><button type="button" data-v="again"></button><button type="button" data-v="other">Send it another way</button></div>
        </div>
        <p className="verify-msg" id="code-err" role="status" data-v="msg"></p>
        <p className="verify-help"><button type="button" data-v="back">Change my details</button><span>No code? Call <a href={`tel:${SITE.tel}`} data-loc="demo-verify">{SITE.phone}</a></span></p>
      </form>
    </div>
  );
}
