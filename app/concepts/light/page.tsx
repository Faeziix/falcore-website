import { SiteShell } from "@/components/site-light";
import { LightPage } from "./light-page";
import { conceptMetadata } from "../_lib/concept-content";

export const metadata = conceptMetadata("Concept: Light");

export default function LightConceptPage() {
  return (
    <SiteShell>
      <LightPage />
    </SiteShell>
  );
}
