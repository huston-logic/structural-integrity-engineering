import { Container } from "@/components/hl/Container";
import { getBusiness } from "@/lib/settings";
import { HeaderNav } from "./HeaderNav";
import { Logo } from "./Logo";
import type { OwnFrame } from "./own-frame";

/**
 * Sticky site header: the wordmark on the left, the menu on the right. Solid dusk, the color of the home photo's sky,
 * so on the home page it reads as part of the hero.
 *
 * One exception, on phones only: when the owner's details make the footer taller than the screen (a long name or email, or
 * social links), the header does not follow the page down, so it never covers one of the footer's links.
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
