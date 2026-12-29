import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import { Container } from "./Container";
import { buttonsUnder, type RowButtons } from "./ButtonRow";

type PolicySectionsProps = {
  buttons?: RowButtons;
  sections: readonly { heading: string; body: string }[];
  footnote?: string;
};

/** The privacy policy's plain sections, one heading and one paragraph each, in a narrow reading column. */
export function PolicySections({ buttons, sections, footnote }: PolicySectionsProps) {
  return (
    <section className="pb-16 md:pb-24">
      <Container>
        {buttonsUnder(<div className="max-w-measure space-y-8 text-body">
          {sections.map((section, index) => (
            <div key={section.heading}>
              <h2 className="text-h3" {...field(`/sections/${index}/heading`)}>{section.heading}</h2>
              <p className="mt-3" {...field(`/sections/${index}/body`)}>
                <Text>{section.body}</Text>
              </p>
            </div>
          ))}
          {footnote ? (
            <p {...field("/footnote")}>
              <Text>{footnote}</Text>
            </p>
          ) : null}
        </div>, buttons)}
      </Container>
    </section>
  );
}
