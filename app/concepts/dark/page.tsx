import { Geist } from "next/font/google";
import { AttioPage } from "../_attio/attio-page";
import styles from "./dark.module.css";
import { conceptMetadata } from "../_lib/concept-content";

const font = Geist({ subsets: ["latin"], variable: "--cx-font", display: "swap" });

export const metadata = conceptMetadata("Concept: Dark");

export default function DarkConceptPage() {
  return (
    <AttioPage
      variant="dark"
      fontClassName={font.variable}
      mark={{ src: "/concepts/dark-mark.png", width: 252, height: 256 }}
      homePath="/concepts/dark"
      styles={styles}
    />
  );
}
