import { Link as NavigationMenuLink } from "@radix-ui/react-navigation-menu";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { Grid } from "@/components/ui/grid";
import type { NavItemChild } from "@/lib/types";
import { cn } from "@/lib/utils";

export const contentHeadingClassName =
  "text-xs font-medium uppercase tracking-wide text-muted-foreground";

export function NavContentCard({
  title,
  description,
  href,
  icon: Icon,
  featured = false,
  className,
}: NavItemChild & {
  /** The larger bento tile: grid always shown, bigger icon, full copy. */
  featured?: boolean;
  className?: string;
}) {
  return (
    <NavigationMenuLink asChild>
      <Link
        href={href}
        className={cn(
          "group relative isolate flex flex-col justify-between overflow-hidden rounded-xl border muted-border bg-muted/40 px-5 py-4 transition-colors",
          "hover:bg-accent hover:text-accent-foreground",
          featured && "min-h-36 py-5",
          className,
        )}
      >
        <Grid
          cellSize={46}
          patternOffset={[0, -14]}
          className={cn(
            "transition-opacity duration-150 group-hover:opacity-100",
            featured
              ? "opacity-60 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
              : "opacity-0",
          )}
        />
        <div className="relative flex items-start justify-between">
          <Icon
            size={featured ? 28 : 20}
            weight="thin"
            className={cn(
              "transition-colors group-hover:text-foreground",
              featured ? "text-[#EF7D00]" : "text-muted-foreground",
            )}
          />
          {featured && (
            <ArrowUpRightIcon
              size={16}
              className="text-muted-foreground transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
            />
          )}
        </div>
        <div className={cn("relative mt-3", featured && "max-w-sm")}>
          <span
            className={cn(
              "font-medium text-foreground",
              featured ? "text-base" : "text-sm",
            )}
          >
            {title}
          </span>
          {description && (
            <p
              className={cn(
                "mt-1.5 text-xs text-muted-foreground",
                featured ? "text-[13px] leading-relaxed" : "line-clamp-2",
              )}
            >
              {description}
            </p>
          )}
        </div>
      </Link>
    </NavigationMenuLink>
  );
}
