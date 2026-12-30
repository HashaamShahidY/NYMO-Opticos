import { isConfigurable, isSoon, type Feature } from "@/lib/site/features";

/** Amber "Coming soon" tag, or a quiet "Set up for your clinic" note. Reads lib/site/features.ts */
export function Soon({ f, quiet = false }: { f?: Feature; quiet?: boolean }) {
  if (isSoon(f)) return <span className="soon-tag">Coming soon</span>;
  if (!quiet && isConfigurable(f)) return <span className="conf-tag">Set up for your clinic</span>;
  return null;
}
