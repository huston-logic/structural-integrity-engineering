import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { Faq } from "@/components/hl/Faq";
import { SplitSection } from "@/components/hl/SplitSection";
import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import type { splitFaqDefinition } from "./definition";
import { buttonsUnder } from "@/components/hl/ButtonRow";

export function SplitFaqBlock({ content, headingId, labelId }: BlockProps<ContentOf<typeof splitFaqDefinition.fields>>) {
  return (
    <SplitSection id={headingId} labelId={labelId} tone="deep" heading={<Text>{content.heading}</Text>} headingMark={field("/heading")}>
      {buttonsUnder(<div className="max-w-faq lg:-mt-3">
        <Faq items={content.items} pointer="/items" />
      </div>, content.buttons)}
    </SplitSection>
  );
}
