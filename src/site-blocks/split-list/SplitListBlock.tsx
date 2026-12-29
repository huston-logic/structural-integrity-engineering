import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { DotList } from "@/components/hl/DotList";
import { SplitSection } from "@/components/hl/SplitSection";
import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import type { splitListDefinition } from "./definition";
import { buttonsUnder } from "@/components/hl/ButtonRow";

export function SplitListBlock({ content, variant, headingId, labelId }: BlockProps<ContentOf<typeof splitListDefinition.fields>>) {
  return (
    <SplitSection id={headingId} labelId={labelId} tone={variant === "deep" ? "deep" : "dusk"} heading={<Text>{content.heading}</Text>} headingMark={field("/heading")}>
      {buttonsUnder(<DotList items={content.items} className="max-w-em-40 space-y-5 text-body" />, content.buttons)}
    </SplitSection>
  );
}
