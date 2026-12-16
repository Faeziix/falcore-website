import { companyOperatingSystemLight } from "@/app/work/company-operating-system/_lib/light-content";
import { convoFlowLight } from "@/app/work/convoflow/_lib/light-content";
import { corpofinoLight } from "@/app/work/corpofino/_lib/light-content";
import { diaMariaLight } from "@/app/work/diamaria/_lib/light-content";
import { sanaaOuahmaneLight } from "@/app/work/sanaa-ouahmane/_lib/light-content";
import { timelessTouchLight } from "@/app/work/timeless-touch-ceramics/_lib/light-content";
import { xmaAgencyLight } from "@/app/work/xma-agency/_lib/light-content";
import type { LightCaseStudy } from "./types";

export const LIGHT_CASE_STUDIES: LightCaseStudy[] = [
  diaMariaLight,
  sanaaOuahmaneLight,
  timelessTouchLight,
  xmaAgencyLight,
  convoFlowLight,
  corpofinoLight,
  companyOperatingSystemLight,
];

export function lightCaseStudy(slug: string) {
  return LIGHT_CASE_STUDIES.find((study) => study.slug === slug);
}
