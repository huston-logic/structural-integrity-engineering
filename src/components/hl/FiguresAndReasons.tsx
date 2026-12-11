import { Text } from "@/components/ui/Text";
import { FigureList } from "./FigureList";
import { ReasonGrid } from "./ReasonList";
import { Section } from "./Section";

type FiguresAndReasonsProps = {
  figures: readonly { value: number; unit: string; body: string }[];
  heading: string;
  items: readonly { title: string; body: string }[];
  headingId: string;
};

/**
 * The reasons, under the numbers if there are any, in one deep band, so the dusk contact band after it follows a deep
 * section. With no figures the heading opens the band, as the other home sections' headings do.
 */
export function FiguresAndReasons({ figures, heading, items, headingId }: FiguresAndReasonsProps) {
  const hasFigures = figures.length > 0;
  return (
    <Section tone="deep" labelledBy={headingId}>
      {hasFigures ? <FigureList items={figures} /> : null}
      <h2 id={headingId} className={`reveal max-w-em-22 text-h2${hasFigures ? " mt-24 md:mt-34" : ""}`}>
        <Text>{heading}</Text>
      </h2>
      <ReasonGrid items={items} className="mt-12" />
    </Section>
  );
}
