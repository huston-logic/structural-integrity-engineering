import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";

/** A list with a 7px amber dot as its bullet, 12px from the text. Items take **bold** and [[placeholders]]; each is marked as `/<list>/<index>/text` for Edit mode. */
export function DotList({ items, list = "items", className = "" }: { items: readonly { text: string }[]; list?: string; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item, index) => (
        <li key={item.text} className="flex gap-3">
          <span aria-hidden="true" className="mt-dot size-1.75 shrink-0 rounded-pill bg-amber" />
          <span {...field(`/${list}/${index}/text`)}>
            <Text>{item.text}</Text>
          </span>
        </li>
      ))}
    </ul>
  );
}
