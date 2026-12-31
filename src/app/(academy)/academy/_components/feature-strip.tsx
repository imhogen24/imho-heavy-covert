import type { Feature } from "./content";

/** Three points side by side under a picture, divided by the page's own lines. */
export function FeatureStrip({ features }: { features: Feature[] }) {
  return (
    <ul className="grid border-t muted-border md:grid-cols-3">
      {features.map((feature) => (
        <li
          key={feature.title}
          className="border-b px-6 py-8 last:border-b-0 md:border-b-0 md:border-r md:px-10 md:py-10 md:last:border-r-0 muted-border"
        >
          <h3 className="text-lg font-semibold tracking-tight">
            {feature.title}
          </h3>
          <p className="mt-2 leading-relaxed text-muted-foreground text-pretty">
            {feature.body}
          </p>
        </li>
      ))}
    </ul>
  );
}
