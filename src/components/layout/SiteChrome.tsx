import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Notice } from "./Notice";
import type { OwnFrame } from "./own-frame";

/**
 * The header, `main#main` and footer around every site page. Used by `app/(site)/layout.tsx` and the 404.
 * `own` replaces the words and links of all three and of the announcement (the sample page, `app/(sample)/layout.tsx`).
 *
 * The header and `main` share one box, which grows as `main` did (short pages keep the footer at the bottom). A sticky
 * header stays inside its box, so it follows the page to the end of `main` and the footer pushes it away: it never covers
 * a footer link, however tall the footer is.
 */
export function SiteChrome({ children, own }: { children: ReactNode; own?: OwnFrame }) {
  return (
    <>
      <Notice notice={own?.notice} />
      <div className="flex flex-1 flex-col">
        <Header own={own} />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
      </div>
      <Footer own={own} />
    </>
  );
}
