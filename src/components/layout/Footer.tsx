import { Container } from "@/components/hl/Container";
import { TextLink } from "@/components/hl/TextLink";
import { Text } from "@/components/ui/Text";
import { footerLinks, footerSubPagesLabel, privacyLink, type NavGroup } from "@/content/nav";
import { footer } from "@/content/shared";
import { siteConfig } from "@/content/site";
import { socialLinks } from "@/lib/chrome-view";
import { BUSINESS_KEY } from "@/edit-mode/doc-keys";
import { docMark, field } from "@/edit-mode/markers";
import { directContact } from "@/lib/direct-contact";
import { getBusiness } from "@/lib/settings";
import { FooterSubmenu } from "./FooterSubmenu";
import { Logo } from "./Logo";
import type { OwnFrame } from "./own-frame";

/**
 * Site footer (copy deck, "Footer"): the menu links, email, phone, "Build smarter. Build faster." and the copyright
 * line, on deep blue under the dusk contact band. The three service pages sit behind a small toggle beside Services
 * (Dylan, Dec 11, 2026), so the menu column stays short.
 */
export function Footer({ own }: { own?: OwnFrame }) {
  const business = own?.business ?? getBusiness();
  const { phone, tel, email } = directContact(business);
  const socials = socialLinks(business);
  const links: readonly NavGroup[] = own?.menu ?? footerLinks;
  return (
    <footer className="bg-dusk-deep">
      <Container className="pb-10 pt-16 md:pt-24">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 md:gap-y-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]">
          <div className="md:col-span-2 lg:col-span-1">
            <Logo own={own} />
            {/* A branch, not a second child: the site's own footer keeps the same output, byte for byte. */}
            {own ? (
              <>
                <p className="mt-6 max-w-[12em] text-h3 font-medium">
                  <Text>{own.tagline}</Text>
                </p>
                <p className="mt-2 text-small text-mist">
                  <Text>{own.brandLine}</Text>
                </p>
              </>
            ) : (
              <p className="mt-6 max-w-[12em] text-h3 font-medium">
                <Text>{footer.line}</Text>
              </p>
            )}
          </div>

          <nav aria-label="Footer">
            <ul className="space-y-1">
              {links.map((item) => (
                <li key={item.href}>
                  {item.children ? (
                    <FooterSubmenu
                      id="footer-sub-pages"
                      label={footerSubPagesLabel}
                      link={<TextLink href={item.href}>{item.label}</TextLink>}
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <TextLink href={child.href} muted>
                            {child.label}
                          </TextLink>
                        </li>
                      ))}
                    </FooterSubmenu>
                  ) : (
                    <TextLink href={item.href}>{item.label}</TextLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <ul className="space-y-1" {...docMark(BUSINESS_KEY)}>
            {email ? (
              <li>
                <TextLink href={`mailto:${email}`} className="break-words [overflow-wrap:anywhere]" mark={field("/email")}>
                  {email}
                </TextLink>
              </li>
            ) : null}
            {tel ? (
              <li>
                <TextLink href={tel} mark={field("/phone")}>
                  {phone}
                </TextLink>
              </li>
            ) : null}
            {socials.map((social) => (
              <li key={social.url}>
                <TextLink href={social.url}>{social.label}</TextLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-2 border-t border-rule pt-6 text-fine text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {siteConfig.copyrightYear} <Text>{own?.business.name ?? siteConfig.legalName}</Text>
          </p>
          {own ? null : (
            <TextLink href={privacyLink.href} inline className="inline-flex min-h-11 items-center">
              {privacyLink.label}
            </TextLink>
          )}
        </div>
      </Container>
    </footer>
  );
}
