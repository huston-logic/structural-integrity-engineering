import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { HowWeWork } from "@/components/hl/HowWeWork";
import type { howWeWorkDefinition } from "./definition";

export function HowWeWorkBlock({ content, variant, headingId, labelId }: BlockProps<ContentOf<typeof howWeWorkDefinition.fields>>) {
  return <HowWeWork buttons={content.buttons} heading={content.heading} steps={content.steps} where={content.where} headingId={headingId} labelId={labelId} tone={variant === "deep" ? "deep" : "dusk"} />;
}
