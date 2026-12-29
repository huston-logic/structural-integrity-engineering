import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import { FigureList } from "./FigureList";
import { ReasonGrid } from "./ReasonList";
import { Section } from "./Section";
import { buttonsUnder, type RowButtons } from "./ButtonRow";

type FiguresAndReasonsProps = {
  buttons?: RowButtons;
  figures: readonly { value: number; unit: string; body: string }[];
  heading: string;
  items: readonly { title: string; body: string }[];
  headingId: string;
  /** The id that names the section's region; empty when a section above already has this heading. */
  labelId?: string;
};

/**
 * The reasons, under the numbers if there are any, in one deep band, so the dusk contact band after it follows a deep
 * section. With no figures the heading opens the band, as the other home sections' headings do.
 */
export function FiguresAndReasons({ buttons, figures, heading, items, headingId, labelId }: FiguresAndReasonsProps) {
  const hasFigures = figures.length > 0;
  return (
    <Section tone="deep" labelledBy={labelId}>
      {hasFigures ? <FigureList items={figures} /> : null}
      <h2 id={headingId} className={`reveal max-w-em-22 text-h2${hasFigures ? " mt-24 md:mt-34" : ""}`} {...field("/heading")}>
        <Text>{heading}</Text>
      </h2>
      {buttonsUnder(<ReasonGrid items={items} list="items" className="mt-12" />, buttons)}
    </Section>
  );
}
