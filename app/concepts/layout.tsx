import type { ReactNode } from "react";
import { notFound } from "next/navigation";

export default function ConceptsLayout({ children }: { children: ReactNode }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  return children;
}
