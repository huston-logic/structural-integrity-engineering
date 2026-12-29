// Smaller copies of this site's own photos, for a section that draws a photo at its own size (docs: README.md in this folder,
// "Photos in your own sections"). Site-owned: the template ships it empty and never changes it. The key is the photo's public
// address; `small` and `phone` are files you made beside it, each with its own size. A photo with no entry has no smaller copy,
// except an uploaded one with a phone copy beside it (<id>-small.webp), which photoFile finds by itself.
//
//   "/images/team/sam.jpg": {
//     small: { src: "/images/team/sam-640.webp", width: 640, height: 427 },
//     phone: { src: "/images/team/sam-400.webp", width: 400, height: 267 },
//   },
import type { Copy } from "../lib/image-size.ts";

export const photoCopies: Record<string, { small?: Copy; phone?: Copy }> = {
  // Phones are offered a smaller copy of the same picture (same shape): `small` for the srcset, and for the home hero
  // `phone` (about 63 KB) for phone screens under 2x density. A photo with no entry here has no smaller copy.
  "/images/dusk-home.jpg": {
    small: { src: "/images/dusk-home-1200.jpg", width: 1200, height: 1499 },
    phone: { src: "/images/dusk-home-800.jpg", width: 800, height: 999 },
  },
  "/images/chalet-snow-card.jpg": { small: { src: "/images/chalet-snow-card-660.jpg", width: 660, height: 825 } },
  "/images/commercial-crane-card.jpg": { small: { src: "/images/commercial-crane-card-660.jpg", width: 660, height: 825 } },
  "/images/curtain-wall-card.jpg": { small: { src: "/images/curtain-wall-card-660.jpg", width: 660, height: 825 } },
  "/images/drawing-sheets.jpg": { small: { src: "/images/drawing-sheets-800.jpg", width: 800, height: 533 } },
  "/images/framing-wood-900.jpg": { small: { src: "/images/framing-wood-800.jpg", width: 800, height: 533 } },
  "/images/commercial-crane-900.jpg": { small: { src: "/images/commercial-crane-800.jpg", width: 800, height: 533 } },
  "/images/curtain-wall-900.jpg": { small: { src: "/images/curtain-wall-800.jpg", width: 800, height: 533 } },
};
