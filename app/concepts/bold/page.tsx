import { Mona_Sans } from "next/font/google";
import { AttioPage } from "../_attio/attio-page";
import styles from "./bold.module.css";
import { conceptMetadata } from "../_lib/concept-content";

const font = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--cx-font", display: "swap" });

export const metadata = conceptMetadata("Concept: Bold");

export default function BoldConceptPage() {
  return (
    <AttioPage
      variant="bold"
      fontClassName={font.variable}
      mark={{ src: "/concepts/bold-mark.png", width: 251, height: 256 }}
      homePath="/concepts/bold"
      styles={styles}
    />
  );
}
