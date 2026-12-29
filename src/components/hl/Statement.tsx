import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import { Section } from "./Section";
import { buttonsUnder, type RowButtons } from "./ButtonRow";

/** One large statement on a deep band (About: what the practice is). */
export function Statement({ text, buttons }: { text: string; buttons?: RowButtons }) {
  return (
    <Section tone="deep">
      {buttonsUnder(<p className="max-w-em-34 text-h3 font-normal leading-snug" {...field("/text")}>
        <Text>{text}</Text>
      </p>, buttons)}
    </Section>
  );
}
