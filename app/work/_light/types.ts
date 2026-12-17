import type { CaseStudyImage } from "@/app/work/_lib/case-study-types";
import type { CaseUiName } from "./case-ui";

export type ShotFrame = "browser" | "phone" | "plain";

export type Shot = {
  image: CaseStudyImage;
  frame?: ShotFrame;
  label?: string;
  host?: string;
};

type BlockHeading = {
  title: string;
  soft?: string;
  text?: string;
};

export type GalleryBlock =
  | (BlockHeading & { kind: "wide"; shot: Shot; mobile?: Shot; caption?: string })
  | (BlockHeading & { kind: "split"; shot: Shot; text: string; reverse?: boolean })
  | (BlockHeading & { kind: "pair"; desktop: Shot; phone: Shot })
  | (BlockHeading & { kind: "row"; shots: Shot[]; ratio?: string; caption?: string })
  | (BlockHeading & { kind: "ui"; ui: CaseUiName; text: string; reverse?: boolean; wide?: boolean });

export type LightOutcome = {
  title: string;
  text: string;
};

export type LightCaseStudy = {
  slug: string;
  name: string;
  line: string;
  navLine?: string;
  soft: string;
  host?: string;
  hero: CaseStudyImage;
  heroUi?: CaseUiName;
  card: CaseStudyImage;
  problem: string;
  built: string;
  outcome: string;
  result?: string;
  gallery: GalleryBlock[];
  outcomes: LightOutcome[];
};
