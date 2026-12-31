import { cn } from "@/lib/utils";

type SectionHeadProps = {
  title: string;
  children?: React.ReactNode;
  className?: string;
};

/** Heading of a section on the left, its one short paragraph on the right. */
export function SectionHead({ title, children, className }: SectionHeadProps) {
  return (
    <div
      className={cn(
        "grid gap-x-10 gap-y-5 px-6 pt-16 pb-10 md:px-10 md:pt-24 md:pb-14 lg:grid-cols-12",
        className,
      )}
    >
      <h2 className="text-3xl md:text-[2.5rem] font-semibold leading-[1.1] tracking-tight text-balance lg:col-span-7">
        {title}
      </h2>
      {children && (
        <p className="text-base md:text-lg leading-relaxed text-muted-foreground text-pretty lg:col-span-5 lg:pt-1.5">
          {children}
        </p>
      )}
    </div>
  );
}
