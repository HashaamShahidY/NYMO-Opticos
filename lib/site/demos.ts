// The three demo clinic websites (brief: "Three live demo clinic websites ... with made-up names and branding").
// Everyone and everything here is invented. Phone numbers are from Ofcom's range for drama use, so they never ring anyone.
// Treatment wording follows the ASA rules, because clinics may copy it: no promised results, no "freedom from glasses",
// no pressure to book, prices shown with what they include.
import type { PhotoRef } from "@/components/site/Photo";
import { DEMO_PHOTOS } from "./content";

export type DemoId = "consultant" | "clinic" | "hospital";
export type Demo = {
  id: DemoId; kind: string; card: string; name: string; tag: string; phone: string;
  c: { main: string; dark: string; soft: string; pop: string }; radius: number; photo: PhotoRef;
  h1: string; lead: string; facts: [string, string][];
  treat: { h: string; items: [string, string, string][] };
  team: { h: string; people: [string, string, string][] };
  prices: [string, string, string][]; priceNote: string;
  sites: [string, string][];
  book: { services: [string, string, number][]; days: string[]; times: string[] };
  chat: { q: string; a: string }[];
  portal: { who: string; next: string; letters: string[]; right: string; left: string };
};

const URGENT = { q: "My eye is suddenly painful", a: "I can’t give medical advice, and this needs a person now. I am passing you to our on-call team. If you can’t reach us, call NHS 111, or go to A&E if your sight has suddenly gone." };

export const DEMOS: Demo[] = [
  {
    id: "consultant", kind: "Independent consultant", card: "One consultant across two hospitals.", name: "Calloway-Rao Eye Care", tag: "Miss Ines Calloway-Rao, consultant ophthalmologist", phone: "01632 960 114",
    c: { main: "#1F4E4A", dark: "#122E2C", soft: "#EEF4F2", pop: "#D9A679" }, radius: 4, photo: DEMO_PHOTOS.consultant,
    h1: "One consultant, from first visit to last review", lead: "Cataract and general eye clinics at two hospitals. You see Miss Calloway-Rao each time.",
    facts: [["2", "hospitals"], ["45 min", "first appointment"], ["1", "consultant throughout"]],
    treat: { h: "What I see patients about", items: [["Cataract", "A cloudy lens can make sight misty and lights glaring. We talk about whether surgery is worth it for you, and what happens if you wait.", "From £2,650 for one eye"], ["Eyelid problems", "Lumps, droopy lids and sore lid edges. Many need simple treatment, and some need none.", "Consultation £210"], ["General eye checks", "New symptoms, a second opinion, or a referral from your optometrist.", "Consultation £210"]] },
    team: { h: "Who you will see", people: [["Miss Ines Calloway-Rao", "Consultant ophthalmologist", "Trained in cataract and eyelid surgery. Works at both hospitals each week."], ["Marta Quill", "Practice manager", "Looks after your bookings, letters and insurer questions."]] },
    prices: [["First consultation", "£210", "Includes tests on the day and a letter to your GP"], ["Follow-up", "£140", "In person or by video"], ["Cataract surgery, one eye", "£2,650", "Lens, hospital fee, consultant’s fee and two reviews"]], priceNote: "Insured patients are welcome. Please bring your authorisation number.",
    sites: [["Wrenbury Park Hospital", "Mondays and Thursdays"], ["St Alder’s Hospital", "Tuesdays"]],
    book: { services: [["First consultation", "45 minutes", 210], ["Follow-up", "20 minutes", 140], ["Video follow-up", "15 minutes", 140]], days: ["Mon 12", "Tue 13", "Thu 15"], times: ["09:30", "11:00", "14:20", "17:45"] },
    chat: [{ q: "How much is a first visit?", a: "A first consultation is £210. That includes the tests on the day and a letter to your GP." }, { q: "Which hospital is she at?", a: "Miss Calloway-Rao is at Wrenbury Park on Mondays and Thursdays, and at St Alder’s on Tuesdays. Shall I look for a time?" }, { q: "Do you take insurance?", a: "Yes. Please ask your insurer for an authorisation number first, and have it ready when you book." }, URGENT],
    portal: { who: "Arthur", next: "Monday 12 January, 11:00, Wrenbury Park Hospital", letters: ["Clinic letter, 4 December", "Quote for cataract surgery, right eye"], right: "Cataract, surgery being discussed", left: "Healthy, no treatment" },
  },
  {
    id: "clinic", kind: "Cataract and laser clinic", card: "Online quotes and deposits.", name: "Larkmoor Eye and Laser", tag: "Cataract and laser eye surgery", phone: "01632 960 227",
    c: { main: "#7A2E4D", dark: "#3A1526", soft: "#FBF2F5", pop: "#F0C7D2" }, radius: 18, photo: DEMO_PHOTOS.clinic,
    h1: "Clear information, before you decide", lead: "Cataract and laser eye surgery, with a written quote and at least 14 days to think it over.",
    facts: [["14 days", "to think it over"], ["1 quote", "with everything listed"], ["4 reviews", "included after laser surgery"]],
    treat: { h: "Treatments", items: [["Laser eye surgery", "Changes the shape of the front of the eye to correct a prescription. It does not suit everyone, and some people still need glasses afterwards.", "£1,850 for each eye"], ["Cataract surgery", "Replaces a cloudy lens with a clear artificial one. We explain the lens options and their limits.", "£2,780 for each eye"], ["Suitability check", "A 90-minute assessment. If surgery is not right for you, we will say so.", "£95"]] },
    team: { h: "Your surgeons and team", people: [["Mr Tobias Wrexley", "Consultant, laser and cataract surgery", "Sees every patient before and after surgery."], ["Dr Hana Mirzadeh", "Consultant, cataract surgery", "Runs the Wednesday cataract clinic."], ["Joss Penhale", "Patient coordinator", "Answers questions about quotes, dates and aftercare."]] },
    prices: [["Suitability check", "£95", "Taken off the price if you go ahead"], ["Laser eye surgery, each eye", "£1,850", "Surgery, drops and four reviews"], ["Cataract surgery, each eye", "£2,780", "Lens, theatre, consultant’s fee and two reviews"]], priceNote: "Every operation has risks, including infection, dry eyes and a change in your sight. We go through them with you in person.",
    sites: [["Larkmoor Clinic", "Monday to Saturday"]],
    book: { services: [["Suitability check", "90 minutes", 95], ["Cataract assessment", "60 minutes", 180], ["Free phone call", "15 minutes", 0]], days: ["Wed 14", "Thu 15", "Sat 17"], times: ["08:45", "10:30", "13:15", "15:40"] },
    chat: [{ q: "Will I still need glasses?", a: "Some people do. It depends on your eyes and your prescription. The surgeon will talk you through what is realistic at your suitability check." }, { q: "Can I pay in parts?", a: "Yes. You pay a deposit to book surgery, and the rest can be spread over a payment plan. Your quote shows every payment." }, { q: "How long do I have to decide?", a: "At least 14 days after your quote. There is no hurry, and your quote stays the same during that time." }, URGENT],
    portal: { who: "Aisha", next: "Wednesday 14 January, 10:30, Larkmoor Clinic", letters: ["Suitability report, both eyes", "Quote for laser eye surgery, £3,700"], right: "Suitable, confirmed by Mr Wrexley", left: "Suitable, confirmed by Mr Wrexley" },
  },
  {
    id: "hospital", kind: "Multi-site eye hospital", card: "Retina, glaucoma and surgery across sites.", name: "Thornevale Eye Hospital", tag: "Three sites, one eye team", phone: "01632 960 385",
    c: { main: "#0F5A8A", dark: "#0B2F4A", soft: "#EEF5FA", pop: "#9BD6E8" }, radius: 10, photo: DEMO_PHOTOS.hospital,
    h1: "Specialist eye care at three hospitals", lead: "Retina, glaucoma and cataract teams who share one record, so any site can see your history.",
    facts: [["3", "sites"], ["11", "consultants"], ["7 days", "on-call eye team"]],
    treat: { h: "Our services", items: [["Medical retina", "Clinics and injections for macular conditions and diabetic eye disease, with your next date booked before you leave.", "From £195"], ["Glaucoma", "Regular pressure, field and scan checks. The aim is to slow the condition, not to reverse it.", "From £160"], ["Cataract", "Assessment, surgery and reviews at the site nearest to you.", "From £2,590 for one eye"], ["Children’s eyes", "Squint, lazy eye and general checks, with a play area at our main site.", "From £190"]] },
    team: { h: "Some of our consultants", people: [["Mr Edmund Tarrow", "Medical retina", "Thornevale and Eastbrook"], ["Miss Folake Adewunmi", "Glaucoma", "Thornevale and Harrow Lane"], ["Mr Piotr Zielny", "Cataract", "All three sites"]] },
    prices: [["Retina consultation", "£195", "Includes scans on the day"], ["Glaucoma check", "£160", "Pressure, field test and scan"], ["Cataract surgery, one eye", "£2,590", "Lens, theatre, consultant’s fee and reviews"]], priceNote: "We work with most UK insurers. Our team can help you ask for authorisation.",
    sites: [["Thornevale Main", "Seven days"], ["Eastbrook", "Monday to Friday"], ["Harrow Lane", "Tuesday and Friday"]],
    book: { services: [["Retina consultation", "60 minutes", 195], ["Glaucoma check", "50 minutes", 160], ["Cataract assessment", "60 minutes", 180]], days: ["Tue 13", "Wed 14", "Fri 16"], times: ["08:20", "10:10", "12:40", "16:00"] },
    chat: [{ q: "Which site is nearest?", a: "We have three: Thornevale Main, Eastbrook and Harrow Lane. Tell me your town and I’ll find the closest one with a space." }, { q: "Can I move my injection date?", a: "I can look for another date close to the one your consultant planned. For which eye is it, right or left?" }, { q: "How do I send my referral?", a: "Choose a time, then add a photo or PDF of your referral letter. Our team will read it before your visit." }, URGENT],
    portal: { who: "Joan", next: "Wednesday 14 January, 09:00, Eastbrook, right eye injection", letters: ["Retina clinic letter, 19 November", "Scan results, released by Mr Tarrow"], right: "Injections every 8 weeks", left: "Injections every 12 weeks" },
  },
];
