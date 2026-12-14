import type { FieldMark, LookMark } from "@/edit-mode/markers";
import { ArrowLabel } from "./Arrow";
import { Marked } from "@/edit-mode/Marked";
import { HlLink } from "./HlLink";

type TextLinkProps = {
  href: string;
  children: string;
  /** Inside a paragraph: inherits the text color and keeps a permanent underline, so it is findable without hover. */
  inline?: boolean;
  /** Standalone only: mist instead of snow, medium instead of semibold (a secondary link, such as a sub-page). */
  muted?: boolean;
  /** Layout only (margins, display, wrapping); color and weight come from the props. */
  className?: string;
  /** Edit mode mark for the label text (see Button). */
  mark?: FieldMark;
  /** Edit mode mark for the look (ActionLink passes it). */
  look?: LookMark;
};

/**
 * Text link (docs/STYLE-GUIDE.md §7.10). Standalone: snow, semibold, a 44px target; it turns amber and the slow amber
 * underline draws on hover and focus. Inline: underlined in mist, amber on hover.
 */
export function TextLink({ href, children, inline = false, muted = false, className = "", mark, look }: TextLinkProps) {
  const tone = muted ? "font-medium text-mist" : "font-semibold text-snow";
  const style = inline
    ? "text-inherit underline decoration-mist/60 underline-offset-quarter-em transition-colors hover:text-amber hover:decoration-amber"
    : `inline-flex min-h-11 items-center ${tone} transition-colors hover:text-amber`;
  return (
    <HlLink href={href} look={look} className={`${style} ${className}`}>
      {inline ? <Marked mark={mark ?? {}}>{children}</Marked> : <ArrowLabel mark={mark}>{children}</ArrowLabel>}
    </HlLink>
  );
}
