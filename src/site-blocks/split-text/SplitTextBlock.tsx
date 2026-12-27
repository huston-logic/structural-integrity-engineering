import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { SplitSection } from "@/components/hl/SplitSection";
import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import type { splitTextDefinition } from "./definition";

export function SplitTextBlock({ content, headingId, labelId }: BlockProps<ContentOf<typeof splitTextDefinition.fields>>) {
  return (
    <SplitSection id={headingId} labelId={labelId} tone="deep" spacing="compact" heading={<Text>{content.heading}</Text>} headingMark={field("/heading")}>
      <p className="max-w-em-40 text-body text-mist" {...field("/body")}>
        <Text>{content.body}</Text>
      </p>
    </SplitSection>
  );
}
