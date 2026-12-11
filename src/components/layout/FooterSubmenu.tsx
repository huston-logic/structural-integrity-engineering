"use client";

import { useState, type ReactNode } from "react";

type FooterSubmenuProps = {
  /** The id of the list the button opens. */
  id: string;
  /** The button's accessible name (it shows only a chevron). */
  label: string;
  /** The parent page's link, shown beside the button. */
  link: ReactNode;
  /** The sub-page links, as `li` elements. */
  children: ReactNode;
};

/**
 * A footer menu item with sub-pages (Services): the link, then a small button that opens and closes the sub-page list,
 * closed by default, as the header menu keeps them in a submenu. The list is always in the HTML. Without JavaScript it
 * shows and the button is hidden (`.hl-foot-toggle`, `.hl-foot-sub` in hl.css, keyed to the `js` class that the layout
 * sets before the first paint), so nothing jumps when the page loads.
 */
export function FooterSubmenu({ id, label, link, children }: FooterSubmenuProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flex items-center gap-1">
        {link}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={label}
          onClick={() => setOpen((value) => !value)}
          className="hl-foot-toggle size-11 items-center justify-center rounded-pill text-mist transition-colors hover:text-amber"
        >
          <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </button>
      </div>
      <ul id={id} data-open={open} className="hl-foot-sub mb-2 border-l border-rule pl-4">
        {children}
      </ul>
    </>
  );
}
