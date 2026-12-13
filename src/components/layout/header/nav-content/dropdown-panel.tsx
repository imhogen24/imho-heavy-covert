import type { NavItemChildren } from "@/lib/types";
import { cn } from "@/lib/utils";
import { NavContentCard, contentHeadingClassName } from "./shared";

/**
 * Bento placements on a 3-column grid, keyed by card count, so no count
 * leaves an empty cell. The first card is the feature tile.
 */
const BENTO_LAYOUTS = new Map<number, string[]>([
  [1, ["col-span-3"]],
  [2, ["col-span-2", ""]],
  [3, ["", "", ""]],
  [4, ["col-span-2", "", "", "col-span-2"]],
  [5, ["row-span-2", "", "", "", ""]],
  [6, ["", "", "", "", "", ""]],
]);

/** Fallback for counts without a layout: plain rows, last row stretched. */
function placement(count: number, idx: number) {
  const layout = BENTO_LAYOUTS.get(count);

  if (layout) return layout[idx];

  const remainder = count % 3;

  if (remainder === 1 && idx === count - 1) return "col-span-3";

  if (remainder === 2 && idx === count - 2) return "col-span-2";

  return "";
}

export function NavDropdownPanel({
  heading,
  items,
}: {
  heading: string;
  items: NavItemChildren;
}) {
  const count = items.length;

  return (
    <div className="w-[760px] p-4">
      <p className={cn(contentHeadingClassName, "mb-3 ml-1")}>{heading}</p>
      <div className="grid grid-cols-3 auto-rows-fr gap-3">
        {items.map((item, idx) => {
          const span = placement(count, idx);

          return (
            <NavContentCard
              key={item.title}
              {...item}
              className={span}
              featured={idx === 0 && span !== ""}
            />
          );
        })}
      </div>
    </div>
  );
}
