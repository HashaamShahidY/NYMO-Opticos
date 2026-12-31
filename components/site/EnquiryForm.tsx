import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import { PRACTICE_TYPES, SITE } from "@/lib/site/content";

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

/** The one enquiry form: four fields checked as people type, and an "I am not a robot" box. No codes and no highlighted note (NYMO, 31 December 2026).
    Pricing adds the optional type of practice (brief). Behaviour: lib/core/behaviour.js and lib/core/captcha.js. */
export function EnquiryForm({ quote = false }: { quote?: boolean }) {
  const page = quote ? "/pricing/" : "/book-a-demo/";
  return (
    <div className="form-card rise r2" id={quote ? "quote" : undefined}>
      <h2 {...(quote ? {} : { "data-intent-text": '{"demo":"Book a demo","quote":"Request a quote","speak":"Speak to our team"}' })}>{quote ? "Get a quote for your practice" : "Book a demo"}</h2>
      {/* data-endpoint receives the form; data-checks answers the phone, email and robot checks. Next API routes here, PHP in the WordPress theme.
          method="post": if the script never loads, details must not end up in the page address. The action is
          this page, never /thank-you/: without the script nothing is sent, so nobody may be thanked */}
      <noscript><p className="form-warn form-warn-text">This form needs JavaScript, so we cannot receive your details here. Please call us on <a href={`tel:${SITE.tel}`}>{SITE.phone}</a>.</p></noscript>
      <form data-demo-form={quote ? "quote" : ""} noValidate data-endpoint={process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "/api/enquiry/"} data-checks={process.env.NEXT_PUBLIC_FORM_CHECKS ?? "/api/form/"} method="post" action={page}>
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
        {/* A trap for spam programs: people cannot see or reach it */}
        <div className="trap" aria-hidden="true"><label htmlFor="extra_details">Leave this empty</label><input id="extra_details" name="extra_details" type="text" tabIndex={-1} autoComplete="off" /></div>
        <div className="field">
          <div className="captcha" data-captcha="" data-state="idle">
            <label htmlFor="human"><span className="captcha-box"><input id="human" type="checkbox" required aria-describedby="human-err" /><i aria-hidden="true"><Icon name="check" /></i></span>I am not a robot</label>
            <span className="captcha-note" role="status" data-captcha-note=""></span>
            <Icon name="shield" />
          </div>
          <p className="err" id="human-err"><Icon name="alert" className="inl" /><span></span></p>
        </div>
        <div className="form-foot"><button type="submit" className="btn btn-primary" disabled><span>{quote ? "Request my quote" : "Send my details"}</span><Icon name="arrow" /></button>
          <p className="privacy-note"><Icon name="lock" /><span>We only use your details to contact you about Opticos. See our <A href="/privacy-policy/">privacy policy</A> and <A href="/terms/">website terms</A>.</span></p></div>
      </form>
    </div>
  );
}
