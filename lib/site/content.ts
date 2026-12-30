// Opticos by NYMO: all page content in one file. The homepage copy is the brief's, word for word (app/page.tsx).
// Rules from the brief: no absolute promises, never "guaranteed" or "safer"; the audit export is always "subject to
// confirmation"; no visual outcomes promised; no medicine, implant or device brands; the software never diagnoses;
// the AI drafts and a clinician approves; no optician or eyewear retail words (that is NYMO Optical).
import type { IconName } from "@/components/core/icons";
import type { PhotoRef } from "@/components/site/Photo";
import type { ScreenName } from "@/components/site/Screens";
import type { Feature } from "./features";

export type NavItem = [name: string, href: string, text: string, main: Feature];
export type NavGroup = { id: string; label: string; promo?: { title: string; text: string; href: string; cta: string }; items: NavItem[] };
export type Card = { t: string; p: string; l: [label: string, href: string]; icon?: IconName; img?: PhotoRef };
export type Item = [icon: IconName, title: string, text: string, feature?: Feature];
export type Block = { h2: string; p: string[]; ticks?: string[]; callout?: string; screen: ScreenName; wide?: true };
export type InnerPage = {
  slug: string; group: string; h1: string; title: string; meta: string; lead: string;
  pair: [title: string, r: string, l: string]; // one made-up patient, one line for each eye
  main: Block; features: { h2: string; lead?: string; items: Item[] }; second: Block; related: string[]; faqs: number[];
};

export const SITE = {
  name: "Opticos by NYMO",
  short: "Opticos",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://opticos.co.uk", // proposed in the brief: NYMO to confirm
  phone: "0330 088 7169",
  tel: "+443300887169",
  email: "", // to be confirmed by NYMO
  login: "https://app.nymoclinic.co.uk/login", // existing NYMO login: brief says URL to be confirmed
  company: "Nymo Health Ltd",
  // Companies House record; the address is also on NYMO's own Neuro policy pages
  companyNo: "16492528",
  address: "The Exchange, 26 Haslucks Green Road, Shirley, B90 2EL",
  year: 2026,
  strap: "Ophthalmology software built around both eyes",
  notice: "Opticos is software made by NYMO for eye care providers.",
};

// Footer column 6. No link yet = the site is not confirmed as live, so there is never a dead link.
export const FAMILY: [string, string | null][] = [
  ["NYMO Optical, for opticians", null],
  ["NYMO Clinic", "https://www.nymoclinic.co.uk/"],
  ["NYMO Care", "https://www.nymocare.co.uk/"],
];

/** Brief: "only the assurance marks confirmed as covering Opticos". None are confirmed yet: add their names here when they are. */
export const MARKS: string[] = [];
export const ASSURANCE: string[] = ["UK data hosting", "Role-based access", "Full audit trail", ...MARKS];

// Header menu, in the order the brief sets. The fourth value is each page's main feature: if it is in
// development, a "Coming soon" tag appears beside the item (lib/site/features.ts)
export const NAV: NavGroup[] = [
  {
    id: "clinics", label: "Clinics",
    items: [
      ["Two-eye ophthalmology EMR", "/ophthalmology-emr/", "Separate right and left eye records, letters and clinic flow", "two-eye"],
      ["Imaging and diagnostics", "/ophthalmic-imaging/", "Scans, photos and fields beside the record, compared over time", "imaging"],
      ["Medical retina and injection clinics", "/medical-retina-injection-clinics/", "Treatment plans, injection lists and overdue alerts", "injection-lists"],
      ["Glaucoma monitoring", "/glaucoma-monitoring/", "Pressure, field and nerve trends with follow-up lists", "trends"],
    ],
  },
  {
    id: "surgery", label: "Surgery",
    promo: { title: "One eye at a time, checked twice", text: "Biometry, the chosen lens and the operation, each tied to the right or left eye.", href: "/cataract-surgery-software/", cta: "Follow a cataract" },
    items: [
      ["Cataract surgery", "/cataract-surgery-software/", "Assessment, lens planning, consent, theatre and reviews", "planning"],
      ["Refractive surgery", "/refractive-surgery-software/", "Suitability, quotes, cooling-off and aftercare", "suitability"],
      ["Surgical outcomes and audit", "/surgical-outcomes-audit/", "Results and complications by surgeon, procedure and site", "outcomes"],
    ],
  },
  {
    id: "practice", label: "Practice and Patients",
    promo: { title: "See it as a patient would", text: "Three demo clinic websites, with booking, a sample portal and an AI receptionist chat.", href: "/#demos", cta: "View demo websites" },
    items: [
      ["Practice management", "/ophthalmology-practice-management/", "Clinics, theatres, rooms and staff across every site", "scheduling"],
      ["Billing and payments", "/ophthalmology-billing-payments/", "Self-pay packages, insurer claims and consultant fees", "packages"],
      ["Patient portal and clinic websites", "/patient-portal-clinic-websites/", "Booking, letters, drop schedules and your own website", "portal"],
      ["AI and business management", "/ai-business-management/", "Clinical scribe, receptionist, marketing and reporting", "scribe"],
    ],
  },
];
export const NAV_LINKS: [string, string][] = [["Security", "/security-compliance-integrations/"], ["Pricing", "/pricing/"]];

// FAQs. 0-8: the brief's homepage questions, word for word. 9 on: product and pricing pages.
export const HOME_FAQS = 9;
export const FAQS: [question: string, answerHtml: string][] = [
  ["What is Opticos?", "Specialist ophthalmology software made by NYMO, built around a two-eye clinical record."],
  ["Does it record each eye separately?", "Yes. Every finding, treatment and outcome is linked to the right or left eye."],
  ["Does it connect to our imaging devices?", "It connects to supported devices. Tell us what you use and we will confirm."],
  ["Does it support national cataract audit?", "Audit export is subject to confirmation. Ask us for the latest position."],
  ["Can we run injection clinics?", "Yes, with treatment plans for each eye, lists and overdue alerts."],
  ["Does it work across several hospitals?", "Yes. Consultants see patients, diaries and billing across every site."],
  ["What do the AI tools do?", "The scribe drafts notes and letters for approval. The receptionist answers calls and books appointments. Neither gives clinical advice."],
  ["How is Opticos different from NYMO Optical?", "Opticos is for ophthalmology. NYMO Optical is for high-street opticians."],
  ["How much does it cost?", "It depends on your type of practice, users, locations and modules. See our <a href=\"/pricing/\">pricing page</a>."],
  // product pages
  ["Can we use our own clinical templates?", "Yes. Opticos starts with templates for cataract, medical retina, glaucoma, cornea, oculoplastics, paediatrics and general clinics. We adjust them with your clinicians before you go live."],
  ["What happens when a finding is the same in both eyes?", "You can record it once and apply it to both eyes. It is still stored as two entries, one for each eye, so later changes in one eye stay separate."],
  ["Can we review images without the patient in the room?", "Yes. In a virtual clinic, a clinician reviews the images and results that were collected earlier, records a decision for each eye and sends a letter."],
  ["Who decides the injection interval?", "Your clinician does, for each eye. Opticos keeps the plan, books the next date and shows who is overdue. It does not recommend an interval."],
  ["Does Opticos diagnose glaucoma or say when to treat?", "No. It charts the readings your team records against the target your clinician sets. The diagnosis and the treatment plan stay with your clinicians."],
  ["Can community optometrists send us their readings?", "Where your area allows shared care, yes. You choose what each optometrist can see and add, and your clinicians review what comes in."],
  ["How does Opticos help us check the right eye is treated?", "The eye is shown in words on the plan, the consent record, the theatre list and the operation note, and your team confirms it at each check. Your own safety procedures still apply."],
  ["Can patients complete consent forms before the day?", "Yes, through the patient portal. Your clinician still has the consent conversation, and records the benefits, risks and alternatives discussed."],
  ["Can we record a cooling-off period?", "Yes, where your clinic sets one. Opticos shows the earliest date surgery can be confirmed, based on the period you choose."],
  ["Can each surgeon see only their own results?", "Yes. You decide who sees surgeon-level figures. Many teams let surgeons see their own, and the clinical lead see everyone’s."],
  ["Can we schedule theatres and injection rooms as well as clinics?", "Yes. Clinics, theatres, injection rooms and imaging share one diary, so your team can see when a room, a machine or a person is already booked."],
  ["Do you take card payments?", "Payments run through NYMO Pay / XEPAY, with card terminals, online payments and payment plans. We explain the set-up and fees in your quote."],
  ["Will the clinic website be ours?", "It carries your name, branding and web address. NYMO builds and hosts it, and treatment pages are written to follow the advertising rules set by the ASA."],
  ["Can we try the demo websites?", "Yes. There are three, for a consultant, a cataract and laser clinic, and an eye hospital. <a href=\"/#demos\">Open a demo website</a>. Nothing you book or pay for in a demo is real."],
  ["Does the AI receptionist tell callers it is an AI?", "Yes, at the start of every call and chat. It never gives clinical advice. Urgent symptoms, or problems after surgery, go straight to your on-call team or NHS 111."],
  ["Can the AI scribe send a letter by itself?", "No. It writes a draft. A clinician checks it, edits it and approves it before anything is saved to the record or sent."],
  ["Where is our data held?", "In the UK. Access is controlled by role, and every action is recorded in an audit trail."],
  ["Can you move our existing records across?", "Yes. We agree what to move, test the import with you, and set up your templates and train your team before you go live."],
  // pricing
  ["How long is the contract?", "Your quote sets out the contract length and how to end it, so you can compare it before you decide."],
  ["Is there a set-up fee?", "Set-up depends on how much data you are moving, the templates you need and the devices to connect. If there is a fee, your quote shows it separately."],
  ["What is included in support?", "Phone and email support from our UK team, plus training for new starters. Your quote confirms the support hours."],
  ["What happens to the price as we grow?", "You can add users, sites and modules when you need them. We tell you what each one costs before you add it."],
];

/* ---------- patient pathway (brief section 4) ---------- */
export const PATHWAY: [title: string, text: string][] = [
  ["Refer", "Receive referrals from optometrists, GPs, insurers and patients."],
  ["Assess", "Record findings and imaging for each eye."],
  ["Decide", "Agree treatment and record consent."],
  ["Treat", "Manage injections and surgery."],
  ["Review", "Track outcomes and complications."],
  ["Report", "Send letters, report outcomes and bill the right payer."],
];

/* ---------- real-life photos ----------
   Brief: avoid close-up eyeballs, laser beams, blurry-to-sharp effects and generic doctor stock photos.
   So these show real eye clinics: a cataract theatre, slit lamps, microscopes, and people at home and at work.
   Files: public/images, credits: public/images/CREDITS.md. A photo that is not there is left out. */
const PH = {
  emr: ["eye-examination", "An eye doctor looks into a patient’s eye with an ophthalmoscope"],
  consultant: ["slit-lamp-consultation", "A consultant examines a young patient at a slit lamp"],
  room: ["eye-exam-room", "A quiet eye examination room with a slit lamp and testing equipment"],
  building: ["curved-hospital-building", "A round, modern building with coloured panels under a blue sky"],
  theatre: ["operating-theatre", "An empty modern operating theatre with a table, lights and screens"],
  imaging: ["imaging-devices", "A slit lamp beside an eye measuring device against a white wall"],
  retina: ["imaging-chin-rest", "The chin rest and lens of an eye imaging device, ready for the next patient"],
  glaucoma: ["pressure-check-room", "Eye testing devices side by side in a bright clinic room"],
  cataract: ["surgical-microscope", "A surgical microscope on its arm in an eye theatre"],
  refractive: ["treatment-microscope", "The twin eyepieces of a treatment microscope"],
  outcomes: ["results-conversation", "Two colleagues talk through results at a high desk by a window"],
  practice: ["clinic-coordinator", "A clinic coordinator takes a phone call behind two monitors"],
  billing: ["paying-by-phone", "A smiling woman pays with a bank card and her phone at home"],
  portal: ["couple-with-phone", "An older couple look at a phone together on the sofa"],
  ai: ["calling-the-clinic", "A woman talks on the phone in her kitchen"],
  corridor: ["hospital-corridor", "A bright, curved hospital corridor with teal chairs"],
} satisfies Record<string, PhotoRef>;

export const HERO_PHOTO: PhotoRef = ["hero-cataract-theatre", "A surgical team at work around an operating microscope in an eye theatre"];
export const MOVE_PHOTO: PhotoRef = PH.corridor;
export const PAGE_PHOTOS: Record<string, PhotoRef> = {
  "/ophthalmology-emr/": PH.emr, "/ophthalmic-imaging/": PH.imaging, "/medical-retina-injection-clinics/": PH.retina,
  "/glaucoma-monitoring/": PH.glaucoma, "/cataract-surgery-software/": PH.cataract, "/refractive-surgery-software/": PH.refractive,
  "/surgical-outcomes-audit/": PH.outcomes, "/ophthalmology-practice-management/": PH.practice, "/ophthalmology-billing-payments/": PH.billing,
  "/patient-portal-clinic-websites/": PH.portal, "/ai-business-management/": PH.ai, "/security-compliance-integrations/": PH.corridor,
};
export const DEMO_PHOTOS = { consultant: PH.consultant, clinic: PH.room, hospital: PH.building };

// Who we support (brief section 3): four cards, matching the four pricing types
export const PRACTICE_TYPES = ["Independent consultant", "Single ophthalmology clinic", "Multi-site ophthalmology group", "Private hospital or surgical provider"] as const;
export const AUDIENCES: Card[] = [
  { t: "Independent consultants", p: "One record across every hospital you work at.", l: ["What’s included", "/pricing/#type-1"], img: PH.consultant },
  { t: "Single ophthalmology clinics", p: "Clinics, imaging, theatre and billing in one place.", l: ["What’s included", "/pricing/#type-2"], img: PH.room },
  { t: "Multi-site ophthalmology groups", p: "Shared records, scheduling and reporting across sites.", l: ["What’s included", "/pricing/#type-3"], img: PH.building },
  { t: "Private hospitals and surgical providers", p: "Theatre workflows, outcomes and audit at scale.", l: ["What’s included", "/pricing/#type-4"], img: PH.theatre },
];

export const PORTAL_LIST: [title: string, text: string, f: Feature][] = [
  ["Branded clinic website", "built and hosted by NYMO, with treatment pages, consultant profiles, online booking and payments", "websites"],
  ["Patient portal and app", "appointments, letters, results the clinician has released, consent forms, eye drop schedules and secure messages", "portal"],
  ["Video consultations", "for suitable follow-ups", "video"],
];

// Business side (brief section 14): six small cards
export const BUSINESS: [icon: IconName, title: string, text: string, href: string, f: Feature][] = [
  ["calendar", "Scheduling", "Clinics, theatres, injection rooms and imaging across sites", "/ophthalmology-practice-management/", "scheduling"],
  ["doc", "Billing", "Self-pay packages, insurer claims and consultant fees", "/ophthalmology-billing-payments/", "packages"],
  ["card", "NYMO Pay / XEPAY", "Card terminals, online payments and payment plans", "/ophthalmology-billing-payments/", "pay"],
  ["mail", "Marketing automation", "Quote follow-ups and patient updates, for patients who have opted in", "/ai-business-management/", "marketing"],
  ["clipboard", "NYMO Compliance and Workforce", "Policies, incidents, audits, rotas, training and registrations", "/ophthalmology-practice-management/", "compliance"],
  ["chart", "Business intelligence", "Activity, waiting times, conversion and income by consultant and site", "/ai-business-management/", "bi"],
];

// "Works with": everyday systems the other NYMO products connect to. NYMO to confirm the list for Opticos.
// Imaging devices are never named here (brief: supported devices are confirmed with each clinic).
export const INTEGRATIONS: [name: string, logo: string | null][] = [
  ["Google Calendar", "google-calendar"], ["Outlook", "outlook"], ["Zoom", "zoom"], ["Xero", "xero"], ["QuickBooks", "quickbooks"], ["Stripe", "stripe"],
];

export const SECURITY: { icon: IconName; t: string; p: string }[] = [
  { icon: "server", t: "UK data hosting", p: "Records, images and letters are held in the UK." },
  { icon: "key", t: "Role-based access", p: "Clinical, theatre, front desk and finance staff each see what their job needs." },
  { icon: "history", t: "Full audit trail", p: "Every view, change and approval is recorded, with the person, date and time." },
  { icon: "shield", t: "Clinician approval", p: "AI drafts stay marked as drafts until a clinician approves them." },
];

export const SETUP: [title: string, text: string][] = [
  ["Plan the move", "We agree what to bring across, who does what and when."],
  ["Import your data", "Patients, appointments and records, tested with you first."],
  ["Set up your clinic", "Templates, lists, letters, prices and supported devices."],
  ["Train and go live", "Role-based training, then help beside you on the first days."],
];

/* ---------- the 11 product pages: app/[slug]/page.tsx ---------- */
export const INNER: InnerPage[] = [
  {
    slug: "/ophthalmology-emr/", group: "Clinics", h1: "Two-eye ophthalmology EMR",
    title: "Ophthalmology EMR UK | Two-Eye Clinical Records | Opticos",
    meta: "An ophthalmology EMR for UK eye clinics with separate right and left eye records, specialty templates, eye drawings, a clinic flow board and AI-drafted letters.",
    lead: "Right eye and left eye, side by side, from the first visit to the last letter.",
    pair: ["Margaret, 71, seen today", "Cataract, listed for surgery", "Early cataract, review in six months"],
    main: {
      h2: "Two eyes, two histories, one patient",
      p: ["General clinic systems give you one box for the examination. An eye clinic needs two. One eye may be waiting for surgery while the other only needs watching, and mixing them up is a risk nobody wants to carry.", "Opticos keeps a separate history for each eye. Findings, diagnoses, treatments and outcomes always say right or left, in words, on every screen and every letter."],
      ticks: ["Vision, pressure and refraction in standard formats, charted over time", "Templates that change with the clinic you are running", "Front and back of the eye drawings"],
      screen: "record",
    },
    features: {
      h2: "What a busy eye clinic needs to hand", items: [
        ["layout", "Specialty templates", "Cataract, medical retina, glaucoma, cornea, oculoplastics, paediatrics and general clinics.", "templates"],
        ["pen", "Eye drawings", "Mark what you see on the front or back of each eye, and compare it with the last visit.", "drawings"],
        ["chart", "Readings over time", "Visual acuity, pressures and refraction for each eye, on one chart.", "charts"],
        ["sparkle", "AI clinical scribe", "NYMO Smart AI drafts the note and letter from the conversation or your shorthand. You check and approve.", "scribe"],
        ["mail", "Letters", "Write to GPs and optometrists with the findings for each eye already filled in.", "letters"],
        ["repeat", "Same in both eyes", "Record it once, apply it to both, and still keep two separate entries.", "two-eye"],
      ],
    },
    second: {
      h2: "Know where every patient is", p: ["Eye clinics move in stages. Someone checks vision, drops go in, and then there is a wait. The flow board shows who is waiting, dilating, with the doctor or ready to leave, so nobody has to walk the corridor to find out."],
      screen: "flow",
    },
    related: ["/ophthalmic-imaging/", "/glaucoma-monitoring/", "/ai-business-management/"], faqs: [1, 9, 10, 24],
  },
  {
    slug: "/ophthalmic-imaging/", group: "Clinics", h1: "Ophthalmic imaging and diagnostics",
    title: "Ophthalmic Imaging Software for Eye Clinics | Opticos",
    meta: "Ophthalmic imaging software for UK eye clinics. Bring OCT scans, fundus photos, visual fields and biometry into the record and compare each eye over time.",
    lead: "Scans, photos and fields in the record, next to the eye they belong to.",
    pair: ["David, 66, scanned this morning", "Compare with March", "Compare with March"],
    main: {
      h2: "Compare today’s scan with the last one",
      p: ["A single scan tells you about today. The decision usually depends on what has changed. Opening a second program to find the last image takes time that a full clinic does not have.", "Opticos places images from supported devices in the patient’s record. Choose an eye, choose two dates, and see them side by side."],
      ticks: ["OCT, fundus photos, visual fields and biometry", "Each image filed against the right or left eye", "Findings recorded while the image is open"],
      screen: "oct",
    },
    features: {
      h2: "From request to reviewed result", items: [
        ["link", "Imaging connections", "Bring in OCT, fundus photos, visual fields and biometry from supported devices.", "imaging"],
        ["layout", "Side-by-side comparison", "Put two visits beside each other, for the same eye.", "compare"],
        ["clipboard", "Investigation requests", "Ask for a test, and see when the result is ready.", "investigations"],
        ["alert", "Overdue alerts", "Results that are late, or waiting to be reviewed, rise to the top of the list.", "investigations"],
        ["laptop", "Virtual clinics", "Review images and results without the patient present.", "virtual"],
        ["mail", "Results to patients", "Release a result with a short explanation, when the clinician is ready.", "portal"],
      ],
    },
    second: {
      h2: "Run a virtual clinic", p: ["Patients come in for their tests at a time that suits them. Later, a clinician works through the list: open the images, compare each eye, record the decision and send the letter."],
      screen: "virtual",
    },
    related: ["/medical-retina-injection-clinics/", "/glaucoma-monitoring/", "/ophthalmology-emr/"], faqs: [2, 11, 1, 25],
  },
  {
    slug: "/medical-retina-injection-clinics/", group: "Clinics", h1: "Medical retina and injection clinic software",
    title: "Medical Retina Software for Injection Clinics | Opticos",
    meta: "Medical retina software for UK injection clinics. Set a treatment plan for each eye, run lists by room, book the next date at checkout and see who is overdue.",
    lead: "Treatment plans for each eye, lists for each room and a clear view of who is overdue.",
    pair: ["Joan, 78, in treatment", "Every 8 weeks, next on 14 January", "Every 12 weeks, next on 11 February"],
    main: {
      h2: "An injection list that keeps moving",
      p: ["Retina patients come back again and again, often for both eyes on different intervals. A date that slips by two weeks can be hard to spot in a diary.", "In Opticos the list comes from the treatment plan. Your team sees the eye, the plan and the checks for each patient, and books the next date before they leave."],
      ticks: ["Lists by room and by clinician", "Eye, consent and checks shown before treatment", "Next date booked at checkout"],
      screen: "injections",
    },
    features: {
      h2: "Built for repeat visits", items: [
        ["calendar", "A plan for each eye", "Set an interval for the right eye and another for the left.", "retina-plans"],
        ["repeat", "Extend or shorten", "Change the interval at any visit. The reason stays with the plan.", "retina-plans"],
        ["clipboard", "Injection lists", "One list for each room, in time order.", "injection-lists"],
        ["record", "Treatment records", "Medicine, batch, eye, consent and checks, recorded at every visit.", "treatment-records"],
        ["alert", "Overdue patients", "See who has passed their due date, by how long, and who has been contacted.", "overdue"],
        ["chart", "Vision and scans", "Look back at vision and scans for each eye before you change the plan.", "charts"],
      ],
    },
    second: {
      h2: "Two eyes on two timetables", p: ["The plan view draws each eye’s visits on its own line. You can see where the interval was extended, where it was shortened and when both eyes can be seen on the same day."],
      screen: "intervals",
    },
    related: ["/ophthalmic-imaging/", "/ophthalmology-practice-management/", "/surgical-outcomes-audit/"], faqs: [4, 12, 11, 2],
  },
  {
    slug: "/glaucoma-monitoring/", group: "Clinics", h1: "Glaucoma monitoring software",
    title: "Glaucoma Monitoring Software for Eye Clinics | Opticos",
    meta: "Glaucoma monitoring software for UK eye clinics. Chart pressures, fields and nerve scans for each eye, set targets and work from clear follow-up lists.",
    lead: "Pressure, fields and nerve scans for each eye, against the target you set.",
    pair: ["Samuel, 59, seen every four months", "Target 16 mmHg, last reading 15", "Target 14 mmHg, last reading 17"],
    main: {
      h2: "A slow condition needs a long view",
      p: ["Glaucoma is measured in years. One pressure reading means little without the ones before it, and each eye can behave differently.", "Opticos charts every reading for each eye and draws your target across it. A change stands out, and the clinician decides what it means."],
      ticks: ["Pressure, visual field and nerve scan trends", "A target pressure and risk level for each eye", "Treatment changes marked on the same timeline"],
      screen: "glaucoma",
    },
    features: {
      h2: "Steady monitoring, eye by eye", items: [
        ["pulse", "Pressure trends", "Every reading, with the time and method, for the right and left eye.", "trends"],
        ["chart", "Fields and nerve scans", "Results from supported devices, charted beside the pressures.", "trends"],
        ["check", "Target pressures", "Set by your clinician and shown on the chart, not buried in a letter.", "targets"],
        ["calendar", "Follow-up schedules", "Set the next review by risk level, and see it in the diary.", "follow-up"],
        ["alert", "Overdue lists", "Work through the patients who are past their review date, highest risk first.", "follow-up"],
        ["users", "Shared care", "Work with community optometrists, where your area allows it.", "shared-care"],
      ],
    },
    second: {
      h2: "A follow-up list your team can act on", p: ["The list shows who is due, who is overdue and what has already been done about it. Filter by risk, by site or by clinician, and send the invitation from the same screen."],
      screen: "followup",
    },
    related: ["/ophthalmic-imaging/", "/ophthalmology-emr/", "/patient-portal-clinic-websites/"], faqs: [13, 14, 1, 2],
  },
  {
    slug: "/cataract-surgery-software/", group: "Surgery", h1: "Cataract surgery software",
    title: "Cataract Surgery Software for UK Eye Clinics | Opticos",
    meta: "Cataract surgery software for UK eye clinics and hospitals. Plan biometry, lens and target refraction for each eye, record consent and run theatre lists.",
    lead: "From assessment to the last review, with the eye confirmed at each step.",
    pair: ["Margaret, 71, listed for Tuesday", "Surgery planned, second check done", "Not listed, review in six months"],
    main: {
      h2: "The plan, the lens and the eye, together",
      p: ["Cataract surgery depends on numbers that come from several places: biometry, the lens choice and the refraction you are aiming for. Copying them between systems is where mistakes creep in.", "Opticos keeps them on one planning screen, for one named eye. A second person checks the plan before it reaches theatre."],
      ticks: ["Biometry from supported devices", "Chosen lens and target refraction for each eye", "Second check recorded with a name and time"],
      screen: "surgery",
    },
    features: {
      h2: "Every stage of the operation", items: [
        ["eye", "Pre-operative assessment", "Vision, biometry, health checks and the patient’s own priorities.", "planning"],
        ["check", "Lens planning", "Record the lens and target for each eye, with a second check.", "planning"],
        ["pen", "Consent", "Benefits, risks, alternatives and the time the patient had to decide.", "consent"],
        ["clipboard", "Theatre lists", "Order, eye, lens and anaesthetic for the whole session.", "theatre"],
        ["box", "Lens implant records", "Lens, power and batch, linked to the eye.", "implants"],
        ["calendar", "Reviews", "Post-operative checks at the points you set, including the second eye.", "postop"],
      ],
    },
    second: {
      h2: "Right eye or left eye, said out loud", p: ["The theatre checklist asks your team to confirm the patient, the procedure, the eye and the lens before the operation starts. Each answer is saved with the operation note."],
      callout: "The checklist supports your own safety procedures. It does not replace them.",
      screen: "theatre",
    },
    related: ["/surgical-outcomes-audit/", "/refractive-surgery-software/", "/patient-portal-clinic-websites/"], faqs: [15, 16, 3, 1],
  },
  {
    slug: "/refractive-surgery-software/", group: "Surgery", h1: "Refractive surgery software",
    title: "Refractive Surgery Software for UK Clinics | Opticos",
    meta: "Refractive surgery software for UK clinics. Record suitability for each eye, send clear quotes, manage consent and cooling-off, and plan aftercare reviews.",
    lead: "Suitability, quotes, consent with cooling-off, and reviews, without the paper trail.",
    pair: ["Aisha, 34, assessed on 2 December", "Suitable, clinician confirmed", "Suitable, clinician confirmed"],
    main: {
      h2: "Time to decide, built into the process",
      p: ["Refractive surgery is a choice, so patients need clear information, a clear price and time to think. Your clinic needs to show that they had all three.", "Opticos keeps the suitability assessment, the quote and the consent record together, and shows the earliest date surgery can be confirmed under your own cooling-off period."],
      ticks: ["Suitability recorded for each eye", "A quote the patient can read at home", "Cooling-off dates worked out for you"],
      screen: "suitability",
    },
    features: {
      h2: "A clear path for a planned choice", items: [
        ["eye", "Suitability assessment", "Measurements and findings for each eye, with the clinician’s decision.", "suitability"],
        ["doc", "Quotes and deposits", "One price, what it includes and what happens next.", "packages"],
        ["pen", "Consent record", "Benefits, risks and alternatives, in the patient’s own time.", "consent"],
        ["history", "Cooling-off", "The period your clinic sets, counted from the right day.", "consent"],
        ["clipboard", "Treatment day", "Lists and checks with the eye shown in words.", "theatre"],
        ["calendar", "Aftercare", "Reviews at set points, with drop schedules in the portal.", "postop"],
      ],
    },
    second: {
      h2: "See where each enquiry has got to", p: ["Your patient coordinator can follow every enquiry, from the first question to the last review. They see who is waiting for a quote, who is still deciding and who has a date. Nobody has to be pushed."],
      screen: "enquiries",
    },
    related: ["/cataract-surgery-software/", "/ophthalmology-billing-payments/", "/surgical-outcomes-audit/"], faqs: [17, 16, 15, 22],
  },
  {
    slug: "/surgical-outcomes-audit/", group: "Surgery", h1: "Surgical outcomes and audit",
    title: "Ophthalmology Outcomes and Audit Software | Opticos",
    meta: "Ophthalmology audit software for UK surgeons and eye hospitals. Track results and complications by surgeon, procedure and site. National export to be confirmed.",
    lead: "Results and complications by surgeon, procedure and site, from the records you already keep.",
    pair: ["Made-up results, October to December", "118 right-eye operations reviewed", "104 left-eye operations reviewed"],
    main: {
      h2: "Figures you can trace back to a record",
      p: ["Many units still build their audit once a year, from a spreadsheet and a pile of notes. By the time the numbers are ready, the moment to act has passed.", "In Opticos the figures come from the operation and review records. Choose a surgeon, a procedure or a site, and open the cases behind any number."],
      ticks: ["Vision before and after, for each eye", "Complications by type and by surgeon", "Reviews still to be completed"],
      callout: "National Ophthalmology Database audit export: subject to confirmation.",
      screen: "outcomes",
    },
    features: {
      h2: "Understand results in time to use them", items: [
        ["chart", "Outcome dashboards", "By surgeon, procedure and site, over any period.", "outcomes"],
        ["alert", "Complications", "Recorded once in the notes, counted in the audit.", "outcomes"],
        ["search", "Case lists", "Open the records behind a figure in one click.", "outcomes"],
        ["mobile", "Patient-reported outcomes", "Short questionnaires sent through the portal.", "proms"],
        ["doc", "National audit export", "Subject to confirmation. Ask us for the latest position.", "audit"],
        ["lock", "Who sees what", "You decide who can see surgeon-level figures.", "outcomes"],
      ],
    },
    second: {
      h2: "Ask patients how they are getting on", p: ["Vision charts do not tell you whether someone is driving again or reading to a grandchild. Short questionnaires before and after surgery add the patient’s view to the record, eye by eye where it matters."],
      screen: "proms",
    },
    related: ["/cataract-surgery-software/", "/refractive-surgery-software/", "/ai-business-management/"], faqs: [3, 18, 1, 26],
  },
  {
    slug: "/ophthalmology-practice-management/", group: "Practice and Patients", h1: "Ophthalmology practice management",
    title: "Eye Clinic Software for Practice Management | Opticos",
    meta: "Eye clinic software for practice management. Schedule clinics, theatres, injection rooms and imaging across sites, and keep rotas and policies in order.",
    lead: "Clinics, theatres, injection rooms and imaging in one diary, across every site.",
    pair: ["One visit, planned in order", "Scan at 09:10, clinic at 09:40", "Scan at 09:10, clinic at 09:40"],
    main: {
      h2: "One appointment, several rooms",
      p: ["A single eye appointment can need a vision check, a scan, dilating drops and a consultant, in that order. If the scanner is double-booked, the whole morning runs late.", "Opticos books the people, rooms and machines together. Your team sees a clash before it is made, at every site."],
      ticks: ["Clinics, theatres, injection rooms and imaging", "Consultants who work at more than one hospital", "Time for drops to work, built into the slot"],
      screen: "schedule",
    },
    features: {
      h2: "The work behind the clinic", items: [
        ["calendar", "Shared diary", "Every site, room and clinician in one view.", "scheduling"],
        ["users", "NYMO Workforce", "Rotas, attendance, training and professional registrations.", "workforce"],
        ["clipboard", "NYMO Compliance", "Policies, incidents, audits and risk assessments.", "compliance"],
        ["history", "Equipment", "Servicing and calibration dates for each device.", "compliance"],
        ["mobile", "Reminders", "Text and email reminders that patients can answer.", "booking"],
        ["mail", "Referrals", "Every referral in one queue, ready to be triaged.", "scheduling"],
      ],
    },
    second: {
      h2: "People and policies, ready when asked", p: ["Registrations expire. Policies need reading. Scanners need servicing. NYMO Workforce and NYMO Compliance keep the dates and tell you before they pass."],
      screen: "team",
    },
    related: ["/ophthalmology-billing-payments/", "/ai-business-management/", "/medical-retina-injection-clinics/"], faqs: [19, 5, 26, 25],
  },
  {
    slug: "/ophthalmology-billing-payments/", group: "Practice and Patients", h1: "Ophthalmology billing and payments",
    title: "Ophthalmology Billing Software UK | Opticos by NYMO",
    meta: "Ophthalmology billing software for UK eye clinics. Quote self-pay packages, manage insurer pre-authorisation and claims, split fees and take payments.",
    lead: "Self-pay packages, insurer claims and consultant fees, from the work you have recorded.",
    pair: ["One patient, two bills", "Insurer, authorised", "Self-pay, deposit received"],
    main: {
      h2: "A clear price before the treatment",
      p: ["Patients who pay for themselves want one figure and a list of what it covers. Insurers want a code and an authorisation. Often it is the same patient, with a different payer for each eye.", "Opticos builds the quote from your own packages, takes the deposit and turns the finished treatment into the right invoice."],
      ticks: ["Packages for one eye or both", "Deposits and payment plans", "Quotes patients can open in the portal"],
      screen: "quote",
    },
    features: {
      h2: "Every payer, handled properly", items: [
        ["doc", "Self-pay packages", "Your prices, what they include and how long the quote lasts.", "packages"],
        ["shield", "Pre-authorisation", "Record the insurer’s reference before the appointment.", "insurers"],
        ["clipboard", "Codes and claims", "Procedure codes from the treatment record, ready to check and send.", "insurers"],
        ["users", "Consultant fees", "Split fees by consultant, across several hospitals.", "fees"],
        ["card", "NYMO Pay / XEPAY", "Card terminals, online payments and payment plans.", "pay"],
        ["chart", "What is owed", "Unpaid, part-paid and rejected, with the next step for each.", "insurers"],
      ],
    },
    second: {
      h2: "Follow every claim to the end", p: ["A claim can wait on an authorisation, a missing code or a reply. The claims list shows which it is, how old it is and who needs to act."],
      screen: "claims",
    },
    related: ["/ophthalmology-practice-management/", "/refractive-surgery-software/", "/pricing/"], faqs: [20, 5, 17, 8],
  },
  {
    slug: "/patient-portal-clinic-websites/", group: "Practice and Patients", h1: "Patient portal and clinic websites",
    title: "Eye Clinic Patient Portal and Websites | Opticos",
    meta: "A patient portal and branded website for UK eye clinics. Online booking, letters, released results, consent forms, eye drop schedules and video follow-ups.",
    lead: "A clinic website people can use, and a portal that answers the questions they would phone about.",
    pair: ["Margaret, two days after surgery", "Drops four times a day", "No drops"],
    main: {
      h2: "Fewer calls about drops and dates",
      p: ["After eye surgery, patients ask the same things. Which drop, how often, and is this normal? A leaflet gets lost. A phone line gets busy.", "The portal shows the drop schedule for each eye, the next appointment and how to reach the clinic. Text can be made larger, and every screen works with a screen reader."],
      ticks: ["Book, change and pay for appointments", "Letters and results, once your clinician releases them", "Consent and health forms before the day"],
      screen: "portal", wide: true,
    },
    features: {
      h2: "From first search to last review", items: [
        ["layout", "Branded website", "Treatment pages written to ASA rules, consultant profiles and prices.", "websites"],
        ["calendar", "Online booking", "Real appointment times, with a referral letter upload.", "booking"],
        ["form", "Before the visit", "Questionnaires and consent forms, filled in at home.", "portal"],
        ["history", "Drop schedules", "Which eye, which drop and when, with reminders.", "portal"],
        ["video", "Video follow-ups", "For the appointments that do not need an examination.", "video"],
        ["chat", "Secure messages", "Questions reach the right team and stay in the record.", "portal"],
      ],
    },
    second: {
      h2: "Try a clinic website for yourself", p: ["We have built three demo clinics, each with online booking, a sample portal and an AI receptionist chat. The names, people and prices are made up, and nothing you book is real."],
      screen: "demos",
    },
    related: ["/ai-business-management/", "/ophthalmology-billing-payments/", "/cataract-surgery-software/"], faqs: [21, 22, 16, 25],
  },
  {
    slug: "/ai-business-management/", group: "Practice and Patients", h1: "AI and business management",
    title: "AI Scribe and Receptionist for Eye Clinics | Opticos",
    meta: "An AI clinical scribe and AI receptionist for UK eye clinics, with marketing automation and business intelligence. Clinicians approve every note and letter.",
    lead: "Drafts for your clinicians, answers for your callers and clear numbers for your managers.",
    pair: ["One consultation, drafted for approval", "Cataract, surgery discussed", "Early cataract, no change"],
    main: {
      h2: "A first draft, with each eye in its place",
      p: ["Typing between patients adds up. NYMO Smart AI listens to the consultation, or reads your shorthand, and drafts the note with right and left eye findings kept apart.", "It is a draft. Your clinician checks it, changes it and approves it before it joins the record."],
      ticks: ["Notes, summaries and letters", "Every draft clearly marked until approved", "Changes kept in the audit trail"],
      callout: "The AI does not diagnose or decide on treatment. That stays with your clinicians.",
      screen: "scribe",
    },
    features: {
      h2: "Help for every part of the day", items: [
        ["phone", "AI receptionist", "Answers calls and website chat day and night, and tells callers it is an AI.", "receptionist"],
        ["calendar", "Booking by phone", "Books and moves appointments in your own diary.", "receptionist"],
        ["alert", "Urgent calls", "Worrying symptoms go straight to your on-call team or NHS 111.", "receptionist"],
        ["users", "Surgery enquiries", "Captured in full, ready for your patient coordinator.", "receptionist"],
        ["mail", "Marketing automation", "Quote follow-ups, review reminders and newsletters, for patients who opted in.", "marketing"],
        ["chart", "Business intelligence", "Activity, waiting times, conversion and income.", "bi"],
      ],
    },
    second: {
      h2: "Numbers that lead to a decision", p: ["How long do people wait for a first appointment? How many consultations lead to surgery? Which site is full on Thursdays? See the answer by consultant and by site, for any period."],
      screen: "bi",
    },
    related: ["/ophthalmology-emr/", "/ophthalmology-practice-management/", "/patient-portal-clinic-websites/"], faqs: [6, 24, 23, 25],
  },
];

export const SECURITY_PAGE = {
  slug: "/security-compliance-integrations/", h1: "Security, compliance and integrations",
  title: "Security, Compliance and Integrations | Opticos by NYMO",
  meta: "How Opticos protects eye clinic data: UK hosting, role-based access and a full audit trail. Plus imaging device connections and how we move your records.",
  lead: "Where your data is held, who can see it and what Opticos connects to.",
};

/** Every page search engines should know about: sitemap.xml and the checks use this list */
export const ALL_PAGES: [path: string, name: string][] = [
  ["/", "Home"], ...INNER.map((p): [string, string] => [p.slug, p.h1]), [SECURITY_PAGE.slug, SECURITY_PAGE.h1],
  ["/pricing/", "Pricing"], ["/book-a-demo/", "Book a demo"],
  ["/privacy-policy/", "Privacy policy"], ["/cookie-policy/", "Cookie policy"], ["/terms/", "Terms"], ["/accessibility/", "Accessibility"],
];
