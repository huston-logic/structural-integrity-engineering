import type { ReactNode } from "react";
import type { FieldMark } from "@/edit-mode/markers";
import { Section } from "./Section";

type SplitSectionProps = {
  /** The heading's id. */
  id: string;
  /** The id that names the section's region; empty when a section above already has this heading. */
  labelId?: string;
  /** The H2's content (a `Text` or a link). */
  heading: ReactNode;
  children: ReactNode;
  tone?: "dusk" | "deep";
  spacing?: "default" | "compact";
  /** Edit mode mark for the heading; it sits on the H2, which holds only the heading's words. */
  headingMark?: FieldMark;
};

/**
 * A section whose H2 sits in a narrow left column with the content beside it from 1024px (stacked on phones), so a
 * short list or paragraph uses the width instead of leaving the right half of the page empty.
 */
export function SplitSection({ id, labelId, heading, children, tone, spacing, headingMark }: SplitSectionProps) {
  return (
    <Section
      tone={tone}
      spacing={spacing}
      labelledBy={labelId}
      className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20"
    >
      <h2 id={id} className="max-w-em-12 text-h2" {...headingMark}>
        {heading}
      </h2>
      <div className="lg:pt-3">{children}</div>
    </Section>
  );
}
