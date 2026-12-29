import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { WhatWeDo } from "@/components/hl/WhatWeDo";
import { photoFile } from "@/lib/photo-files";
import type { whatWeDoDefinition } from "./definition";

export function WhatWeDoBlock({ content, headingId, labelId }: BlockProps<ContentOf<typeof whatWeDoDefinition.fields>>) {
  const photos = content.photos.map(({ image }) => {
    const { width, height } = photoFile(image.src);
    return { src: image.src, alt: image.alt, width, height };
  });
  return <WhatWeDo buttons={content.buttons} heading={content.heading} items={content.items} photos={photos} headingId={headingId} labelId={labelId} />;
}
