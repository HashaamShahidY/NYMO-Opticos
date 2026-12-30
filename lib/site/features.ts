/* =====================================================================
   FEATURE STATUS REGISTER: the one place that decides what the site shows.
   Change a status here and every page follows (brief: "store each feature's status in one place").

     available     shown normally
     configurable  shown normally, with "Set up for your clinic" beside it
     development   shown with an amber "Coming soon" tag
     planned       not shown
     unsupported   not shown

   IMPORTANT: every status below is PROVISIONAL. NYMO's product team has to confirm each one before
   the site goes live on its own domain (brief: "nothing is published until each feature has a status").
   ===================================================================== */
export type Status = "available" | "configurable" | "development" | "planned" | "unsupported";

export const STATUS = {
  // 1. Ophthalmic clinical records
  "two-eye": "available", templates: "configurable", drawings: "available", charts: "available", flow: "available", scribe: "available", letters: "available",
  // 2. Imaging and diagnostics
  imaging: "available", compare: "available", investigations: "available", virtual: "available",
  // 3. Cataract and refractive surgery
  planning: "available", implants: "available", suitability: "available", consent: "available", theatre: "available", postop: "available",
  // 4. Outcomes and national audit. The audit export is always written as "subject to confirmation"
  outcomes: "available", audit: "available", proms: "available",
  // 5. Injection clinics
  "retina-plans": "available", "injection-lists": "available", "treatment-records": "available", overdue: "available",
  // 6. Glaucoma
  trends: "available", targets: "available", "follow-up": "available", "shared-care": "configurable",
  // 7. Practice management and finance
  scheduling: "available", packages: "available", insurers: "available", fees: "available", pay: "available",
  // 8. Patients
  portal: "available", websites: "available", booking: "available", video: "available",
  // 9. AI, reporting and business management
  receptionist: "available", marketing: "available", compliance: "available", workforce: "available", bi: "available",
} satisfies Record<string, Status>;

export type Feature = keyof typeof STATUS;
const of = (k?: Feature): Status => (k ? STATUS[k] : "available");
/** Planned and unsupported features never reach a page */
export const shown = (k?: Feature) => !["planned", "unsupported"].includes(of(k));
export const isSoon = (k?: Feature) => of(k) === "development";
export const isConfigurable = (k?: Feature) => of(k) === "configurable";
