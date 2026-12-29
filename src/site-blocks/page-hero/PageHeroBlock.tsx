import type { ContentOf } from "@/blocks/schema";
import type { BlockProps } from "@/blocks/types";
import { field } from "@/edit-mode/markers";
import { PageHero } from "@/components/hl/PageHero";
import type { pageHeroDefinition } from "./definition";
import { ButtonRow } from "@/components/hl/ButtonRow";

export function PageHeroBlock({ content, primary }: BlockProps<ContentOf<typeof pageHeroDefinition.fields>>) {
  return <PageHero title={content.title} intro={content.intro} drawing={content.drawing} headingLevel={primary ? "h1" : "h2"} marks={{ title: field("/title"), intro: field("/intro") }}>
      {content.buttons?.length ? <ButtonRow buttons={content.buttons} /> : null}
    </PageHero>;
}
