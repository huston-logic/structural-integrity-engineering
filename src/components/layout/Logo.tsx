import Image from "next/image";
import Link from "next/link";
import { Text } from "@/components/ui/Text";
import { siteConfig } from "@/content/site";
import { chrome } from "@/content/chrome";
import { BUSINESS_KEY } from "@/edit-mode/doc-keys";
import { docMark, field, logoMark } from "@/edit-mode/markers";
import { getBusiness } from "@/lib/settings";
import type { OwnFrame } from "./own-frame";

// Dylan's light mark (Dec 11, 2026) is pale steel and white on a transparent background. Every color in it reads at
// 4.2:1 or better on the dusk header and 5.3:1 or better on the dusk-deep footer, so it sits on the page with no badge.
// The mark file is never altered. It holds no name (only its hidden title), so the name stays as text beside it.
// The file's viewBox is 1265.73 x 1369.72.
const markWidth = 1266;
const markHeight = 1370;

/** The logo mark, then the business name as text, linking home. A made-up business (`own`, the sample page) has a name and no mark. */
export function Logo({ own }: { own?: OwnFrame }) {
  const name = (own?.business ?? getBusiness()).name;
  return (
    <Link
      href={own?.home ?? "/"}
      aria-label={chrome.logoHomeLabel(name)}
      className="group inline-flex min-h-11 items-center gap-3 text-wordmark font-bold text-snow transition-colors hover:text-amber"
      {...logoMark(chrome.logoHomeLabel("{name}"))}
    >
      {siteConfig.logo && !own ? (
        <Image
          src={siteConfig.logo}
          alt=""
          width={markWidth}
          height={markHeight}
          loading="eager"
          className="h-12 w-auto shrink-0"
        />
      ) : null}
      <span className="min-w-0" {...docMark(BUSINESS_KEY)} {...field("/name")}>
        <Text>{name}</Text>
      </span>
    </Link>
  );
}
