/* Wording rules from the brief, tested on the built pages (run `npm run build` first).
   1. No absolute promises: never "guaranteed", "safer", "perfect vision" or "best".
   2. The national audit export is always "subject to confirmation", in the same sentence or the next.
   3. No medicine, implant or device brands. The software never diagnoses and the AI never decides.
   4. No optician or eyewear retail words: that is NYMO Optical. (Demo clinics may say "glasses".) */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
const root = join(process.cwd(), ".next", "server", "app");
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith(".html")) files.push(p); } })(root);
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<(?:img|meta)[^>]*?(?:alt|content)="([^"]*)"[^>]*>/g, " $1. ").replace(/<\/(p|li|h\d|b|dd|small|div)>/g, ". ").replace(/<[^>]+>/g, " ").replace(/&#x27;|&rsquo;|’/g, "'").replace(/\s+/g, " ").replace(/(\. ?)+/g, ". ");
const RULES = [
  [/guarantee|\bsafer\b|\bsafest\b|perfect (vision|sight)|\b100%|risk[- ]free|\bcure[sd]?\b|world[- ]class|\bbest\b/i, "absolute promise"],
  [/lucentis|eylea|avastin|vabysmo|ranibizumab|aflibercept|bevacizumab|faricimab|zeiss|heidelberg|topcon|alcon|nidek|\bbausch|\babbott/i, "medicine or device brand"],
  [/(?<!does )\b(we|opticos|ai|software|scribe) (will |can )?(diagnose|decide on treatment|detect)s?\b/i, "software diagnosing"],
  [/spectacles?|eyewear|\bdispensing|\bframes?\b|contact lens|freedom from glasses|glasses[- ]free/i, "optician or retail wording"],
  [/occupational|employer|neurolog|cannabis|psychiatr/i, "words from another NYMO site"],
];
let bad = 0;
const fail = (f, why, near) => { bad++; console.error(`${f} (${why}): "${near.trim()}"`); };
for (const p of files) {
  const f = relative(root, p), all = text(readFileSync(p, "utf8"));
  for (const [rule, why] of RULES) for (const m of all.matchAll(new RegExp(rule, rule.flags + "g"))) fail(f, why, all.slice(Math.max(0, m.index - 50), m.index + m[0].length + 30));
  for (const m of all.matchAll(/National Ophthalmology Database|audit export/gi)) if (!/confirm/i.test(all.slice(Math.max(0, m.index - 120), m.index + 160))) fail(f, "audit export without 'subject to confirmation'", all.slice(Math.max(0, m.index - 50), m.index + 90));
}
console.log(`${files.length} pages checked, ${bad} problem${bad === 1 ? "" : "s"}.`);
process.exit(bad ? 1 : 0);
