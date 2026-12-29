import Image from "next/image";
import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import { Section } from "./Section";
import { buttonsUnder, type RowButtons } from "./ButtonRow";

type ProfileProps = {
  buttons?: RowButtons;
  heading: string;
  body: string;
  photo: { src: string; alt: string; width: number; height: number };
  headingId: string;
  /** The id that names the section's region; empty when a section above already has this heading. */
  labelId?: string;
};

/** A person's portrait beside a heading and a paragraph (About: the principal engineer). */
export function Profile({ buttons, heading, body, photo, headingId, labelId }: ProfileProps) {
  return (
    <Section tone="dusk" labelledBy={labelId} className="grid items-center gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
      <div className="reveal-zoom overflow-hidden" {...field("/photo")}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          sizes="(min-width: 1024px) 420px, 100vw"
          className="h-auto w-full max-w-portrait object-cover lg:max-w-none"
        />
      </div>
      <div>
        <h2 id={headingId} className="max-w-em-16 text-h2" {...field("/heading")}>
          <Text>{heading}</Text>
        </h2>
        {buttonsUnder(<p className="mt-8 max-w-em-38 text-body text-mist" {...field("/body")}>
          <Text>{body}</Text>
        </p>, buttons)}
      </div>
    </Section>
  );
}
