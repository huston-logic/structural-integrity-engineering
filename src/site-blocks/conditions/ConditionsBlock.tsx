import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { ConditionList } from "@/components/hl/ConditionList";
import { Section } from "@/components/hl/Section";
import { SectionIntro } from "@/components/hl/SectionIntro";
import type { conditionsDefinition } from "./definition";
import { buttonsUnder } from "@/components/hl/ButtonRow";

export function ConditionsBlock({ content, headingId, labelId }: BlockProps<ContentOf<typeof conditionsDefinition.fields>>) {
  return (
    <Section tone="deep" labelledBy={labelId}>
      <SectionIntro id={headingId} heading={content.heading} intro={content.intro} />
      {buttonsUnder(<ConditionList items={content.items} />, content.buttons)}
    </Section>
  );
}
