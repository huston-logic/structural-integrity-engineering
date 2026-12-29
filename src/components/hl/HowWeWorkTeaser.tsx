import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import { Marked } from "@/edit-mode/Marked";
import { HlLink } from "./HlLink";
import { SplitSection } from "./SplitSection";
import { buttonsUnder, type RowButtons } from "./ButtonRow";

type HowWeWorkTeaserProps = {
  buttons?: RowButtons;
  heading: string;
  /** Where the heading links: the full How we work. */
  href: string;
  stepTitle: string;
  stepBody: string;
  headingId: string;
  /** The id that names the section's region; empty when a section above already has this heading. */
  labelId?: string;
};

/** The short How we work on a service page: step 1 of the six, under a heading that links to the full list. */
export function HowWeWorkTeaser({ buttons, heading, href, stepTitle, stepBody, headingId, labelId }: HowWeWorkTeaserProps) {
  return (
    <SplitSection
      id={headingId}
      labelId={labelId}
      tone="deep"
      spacing="compact"
      heading={
        <HlLink
          href={href}
          className="text-snow underline decoration-mist/60 decoration-2 underline-offset-tight-em transition-colors hover:text-amber hover:decoration-amber"
        >
          <Marked mark={field("/heading")}>
            <Text>{heading}</Text>
          </Marked>
        </HlLink>
      }
    >
      {buttonsUnder(<p className="max-w-em-40 text-body text-mist">
        <strong className="font-semibold text-snow">
          <Marked mark={field("/stepTitle")}>
            <Text>{stepTitle}</Text>
          </Marked>
          .
        </strong>{" "}
        <Marked mark={field("/stepBody")}>
          <Text>{stepBody}</Text>
        </Marked>
      </p>, buttons)}
    </SplitSection>
  );
}
