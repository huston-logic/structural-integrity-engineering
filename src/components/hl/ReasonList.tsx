import { Text } from "@/components/ui/Text";
import { field } from "@/edit-mode/markers";
import { CellDividers } from "./CellDividers";

type Reason = { title: string; body: string };

/** A grid of short reasons: a 2-column grid (one column on phones), divider lines, no cards. */
export function ReasonGrid({ items, list = "items", className = "" }: { items: readonly Reason[]; list?: string; className?: string }) {
  return (
    <ul className={`grid gap-x-12 gap-y-14 md:grid-cols-2 ${className}`}>
      {items.map((item, index) => (
        <li key={item.title} className="relative">
          <p className="text-h4 font-semibold" {...field(`/${list}/${index}/title`)}>
            <Text>{item.title}</Text>
          </p>
          <p className="mt-2 text-small text-mist" {...field(`/${list}/${index}/body`)}>
            <Text>{item.body}</Text>
          </p>
          <CellDividers index={index} total={items.length} md={2} />
        </li>
      ))}
    </ul>
  );
}
