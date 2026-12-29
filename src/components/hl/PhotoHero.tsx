import Image from "next/image";
import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import { Container } from "./Container";
import { buttonsUnder, type RowButtons } from "./ButtonRow";

type Copy = { src: string; width: number; height: number };

type PhotoHeroProps = {
  buttons?: RowButtons;
  title: string;
  intro: string;
  photo: Copy & { alt: string };
  /** The same photo at 800px, shown on phones (under 768px). */
  small?: Copy;
  /** H1 on the page itself; H2 where the block is shown as an example. */
  headingLevel?: "h1" | "h2";
};

/** A page top with the text on the left and a photo on the right (docs/STYLE-GUIDE.md §5). No drawing: line work never sits on a photo. */
export function PhotoHero({ buttons, title, intro, photo, small, headingLevel = "h1" }: PhotoHeroProps) {
  const Heading = headingLevel;
  return (
    <section className="bg-dusk pb-20 pt-16 md:pb-26 md:pt-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <Heading className="max-w-em-12 text-title" {...field("/title")}>
            <Text>{title}</Text>
          </Heading>
          {buttonsUnder(<p className="mt-6 max-w-em-34 text-mist" {...field("/intro")}>
            <Text>{intro}</Text>
          </p>, buttons)}
        </div>
        <div {...field("/photo")}>
          <picture>
            {small ? <source media="(max-width: 767px)" srcSet={small.src} width={small.width} height={small.height} /> : null}
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full object-cover"
            />
          </picture>
        </div>
      </Container>
    </section>
  );
}
