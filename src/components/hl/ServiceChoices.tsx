import Image from "next/image";
import Link from "next/link";
import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import { Section } from "./Section";
import { buttonsUnder, type RowButtons } from "./ButtonRow";

type ServiceChoicesProps = {
  buttons?: RowButtons;
  heading: string;
  /** Each card's photo is decoration beside the title, so it has no alt text. */
  items: readonly { title: string; body: string; href: string; photo: { src: string; width: number; height: number } }[];
  headingId: string;
  /** The id that names the section's region; empty when a section above already has this heading. */
  labelId?: string;
};

/** "Choose your service": the three services as photo cards, each a link to its page. */
export function ServiceChoices({ buttons, heading, items, headingId, labelId }: ServiceChoicesProps) {
  return (
    <Section tone="deep" labelledBy={labelId}>
      <h2 id={headingId} className="max-w-em-22 text-h2" {...field("/heading")}>
        <Text>{heading}</Text>
      </h2>
      {buttonsUnder(<ul className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.href}>
            <Link href={item.href} className="group block">
              <div className="reveal-zoom overflow-hidden">
                <Image
                  src={item.photo.src}
                  alt=""
                  width={item.photo.width}
                  height={item.photo.height}
                  loading="lazy"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-4/3 w-full object-cover"
                />
              </div>
              <h3 className="mt-6 text-h3 underline decoration-transparent decoration-2 underline-offset-8 transition-colors group-hover:decoration-amber" {...field(`/items/${index}/title`)}>
                <Text>{item.title}</Text>
              </h3>
              <p className="mt-3 text-small text-mist" {...field(`/items/${index}/body`)}>
                <Text>{item.body}</Text>
              </p>
            </Link>
          </li>
        ))}
      </ul>, buttons)}
    </Section>
  );
}
