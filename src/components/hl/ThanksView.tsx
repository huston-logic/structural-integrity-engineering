import { Button } from "@/components/hl/Button";
import { PageHero } from "@/components/hl/PageHero";
import { thanks } from "@/content/contact";

/** Thanks: the copy deck's "After sending" line, shown at `<contact.pagePath>/thanks`. Static; it reads nothing from the form (docs/SITE-DIFFERENCES.md, D14). */
export function ThanksView() {
  return (
    <div className="relative overflow-x-clip">
      <PageHero title={thanks.heading} intro={thanks.body}>
        <Button href="/" fullWidthOnMobile>
          {thanks.homeLabel}
        </Button>
      </PageHero>
    </div>
  );
}
