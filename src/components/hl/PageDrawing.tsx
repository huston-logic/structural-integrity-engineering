import type { ReactElement } from "react";

/** The drawings. Both stand alone on the dusk page: line work never sits on a photo. */
export type PageDrawingName = "about" | "contact";

/** The class that starts an element `seconds` into the drawing (hl.css: draw-at-N, N in hundredths of a second). */
const at = (seconds: number) => `draw-at-${Math.round(seconds * 100)}`;

/** One line that draws itself (hl.css §9, `hl-draw`); `at` is its start in seconds. */
function Draw({ points, at: start, thin }: { points: string; at: number; thin?: boolean }) {
  const thinClass = thin ? " hl-art-thin" : "";
  return <polyline className={`hl-draw${thinClass} ${at(start)}`} pathLength={1} points={points} />;
}

/** An I-beam section, outline only. */
function About() {
  return <Draw points="150,60 330,60 330,90 255,90 255,210 330,210 330,240 150,240 150,210 225,210 225,90 150,90 150,60" at={0.4} />;
}

/** A beam on two supports under a row of load arrows. */
function Contact() {
  const arrows = [80, 133, 187, 240, 293, 347, 400];
  return (
    <>
      <Draw points="40,170 440,170" at={0.4} />
      <Draw points="40,170 24,200 56,200 40,170" at={0.9} />
      <Draw points="440,170 424,200 456,200 440,170" at={1.0} />
      <Draw points="80,90 400,90" at={1.2} thin />
      {arrows.map((x, i) => (
        <g key={x}>
          <Draw points={`${x},90 ${x},158`} at={1.35 + i * 0.07} thin />
          <Draw points={`${x - 6},146 ${x},158 ${x + 6},146`} at={1.5 + i * 0.07} thin />
        </g>
      ))}
    </>
  );
}

// Each viewBox fits its drawing with a small margin (the dimension lines that once filled the rest are gone). The
// About box is half the old 480 width, so its sizes in PageHero are half the old ones and the strokes keep their scale.
const drawings: Record<PageDrawingName, { viewBox: string; Art: () => ReactElement }> = {
  about: { viewBox: "120 45 240 210", Art: About },
  contact: { viewBox: "0 75 480 140", Art: Contact },
};

/**
 * The one drawing on an inner page (docs/STYLE-GUIDE.md §9): amber line work that draws itself when the page loads
 * (`hl-draw`), then holds still. Decorative and label-free, so it is hidden from assistive technology and adds no copy.
 * Its box has the viewBox's aspect ratio from the first paint, so nothing shifts. Without motion or without CSS
 * transition support the finished drawing shows.
 */
export function PageDrawing({ name, className = "" }: { name: PageDrawingName; className?: string }) {
  const { viewBox, Art } = drawings[name];
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false" className={`hl-art h-auto w-full ${className}`}>
      <Art />
    </svg>
  );
}
