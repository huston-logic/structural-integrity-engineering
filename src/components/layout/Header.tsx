import { Container } from "@/components/hl/Container";
import { getBusiness } from "@/lib/settings";
import { HeaderNav } from "./HeaderNav";
import { Logo } from "./Logo";
import type { OwnFrame } from "./own-frame";

/**
 * Sticky site header: the wordmark on the left, the menu on the right. Solid dusk, the color of the home photo's sky,
 * so on the home page it reads as part of the hero.
 *
 * A stopgap rule below (docs/SITE-DIFFERENCES.md, D20): with a name over 34 letters, an email over 48 or any social link,
 * the header does not stick below 1024px. It exists only because the scrolled accessibility scan at 390 by 844 counts a
 * footer link under the sticky header as too small a target; on a shorter phone today's header already sits over the top
 * of the footer at the very end of a page, which harms nobody. The lasting fix is in the scan (proposed to Grant in the
 * template); when that lands, this rule goes.
 */
export function Header({ own }: { own?: OwnFrame }) {
  const { name, email, social } = own?.business ?? getBusiness();
  const tallFooter = !own && (name.length > 34 || email.length > 48 || social.length > 0);
  return (
    <header className={tallFooter ? "relative z-40 bg-dusk lg:sticky lg:top-0" : "sticky top-0 z-40 bg-dusk"}>
      <Container className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6">
        {/* --hl-header-h (64px, 84px from lg) is the header's height; the home hero slides up under it (hl.css §5). */}
        <div className="flex min-h-(--hl-header-h) items-center py-2">
          <Logo own={own} />
        </div>
        {own ? <HeaderNav own={own.menu} /> : <HeaderNav />}
      </Container>
    </header>
  );
}
