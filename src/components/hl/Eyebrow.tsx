import type { ReactNode } from "react";
import type { heroStep } from "@/motion/attrs";
import type { FieldMark } from "@/edit-mode/markers";

/** The small line above a heading: amber, semibold, sentence case. Only where the copy has one. */
export function Eyebrow({ children, className = "", mark, motion }: { children: ReactNode; className?: string; mark?: FieldMark; motion?: ReturnType<typeof heroStep> }) {
  return <p className={`text-small font-semibold text-amber ${className}`} {...mark} {...motion}>{children}</p>;
}
