import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { HomeHero } from "@/components/hl/HomeHero";
import { photoFile } from "@/lib/photo-files";
import type { homeHeroDefinition } from "./definition";
import { photoCopies } from "@/site-blocks/photos";

export function HomeHeroBlock({ content, headingId, labelId, primary }: BlockProps<ContentOf<typeof homeHeroDefinition.fields>>) {
  const { width, height, small, phone } = photoFile(content.photo.src);
  const listed = photoCopies[content.photo.src] !== undefined;
  return (
    <HomeHero
      title={content.title}
      intro={content.intro}
      action={content.action}
      photo={{ src: content.photo.src, alt: content.photo.alt, width, height }}
      // A photo this site lists no copies of is an owner's upload, whose one copy is for phones alone.
      small={listed ? small : undefined}
      uploadedCopy={listed ? undefined : small}
      phone={phone}
      headingLevel={primary ? "h1" : "h2"}
      headingId={headingId}
      labelId={labelId}
    />
  );
}
