import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { Profile } from "@/components/hl/Profile";
import { photoWithAlt } from "@/lib/photo-files";
import type { profileDefinition } from "./definition";

export function ProfileBlock({ content, headingId, labelId }: BlockProps<ContentOf<typeof profileDefinition.fields>>) {
  return <Profile buttons={content.buttons} heading={content.heading} body={content.body} photo={photoWithAlt(content.photo)} headingId={headingId} labelId={labelId} />;
}
