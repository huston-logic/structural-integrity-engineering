import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { ContactBand } from "@/components/hl/ContactBand";
import type { contactBandDefinition } from "./definition";

/** The band keeps its own heading id ("contact-band-title"), so of the renderer's ids only whether it names a region is used. */
export function ContactBandBlock({ content, labelId }: BlockProps<ContentOf<typeof contactBandDefinition.fields>>) {
  return <ContactBand heading={content.heading} body={content.body} action={content.action} named={labelId !== undefined} />;
}
