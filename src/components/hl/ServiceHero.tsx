import Image from "next/image";
import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import { Container } from "./Container";
import { FadingDivider } from "./FadingDivider";
import { buttonsUnder, type RowButtons } from "./ButtonRow";

type Copy = { src: string; width: number; height: number };

type ServiceHeroProps = {
  buttons?: RowButtons;
  title: string;
  intro: string;
  overview: string;
  photo: Copy & { alt: string };
  /** The same photo at 800px, shown on phones (under 768px). */
  small?: Copy;
  /** H1 on the page itself; H2 where the block is shown as an example. */
  headingLevel?: "h1" | "h2";
};

/**
 * The top of a service page: the title and the line under it, the overview, and the hero photo (no drawing: line work
 * never sits on a photo). Phones: title, photo, overview, so the photo is on the first screen. From lg: the title and the overview
 * in the left column, the photo beside them spanning both rows.
 */
export function ServiceHero({ buttons, title, intro, overview, photo, small, headingLevel = "h1" }: ServiceHeroProps) {
  const Heading = headingLevel;
  return (
    <section className="bg-dusk pb-20 pt-12 md:pb-26 md:pt-24">
      <Container className="grid items-start gap-y-10 lg:grid-cols-[1fr_1fr] lg:gap-x-20 lg:gap-y-0">
        <div className="lg:col-start-1 lg:row-start-1">
          <Heading className="max-w-em-12 text-title" {...field("/title")}>
            <Text>{title}</Text>
          </Heading>
          <p className="mt-6 max-w-em-34 text-mist" {...field("/intro")}>
            <Text>{intro}</Text>
          </p>
        </div>
        <div className="lg:col-start-2 lg:row-photo lg:mt-3" {...field("/photo")}>
          <picture>
            {small ? <source media="(max-width: 767px)" srcSet={small.src} width={small.width} height={small.height} /> : null}
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 600px, 100vw"
              className="aspect-3/2 h-auto w-full object-cover"
            />
          </picture>
        </div>
        <div className="lg:col-start-1 lg:row-start-2">
          <FadingDivider className="mb-10 mt-10 hidden max-w-em-34 lg:block" />
          {buttonsUnder(<p className="max-w-em-34 text-body" {...field("/overview")}>
            <Text>{overview}</Text>
          </p>, buttons)}
        </div>
      </Container>
    </section>
  );
}
