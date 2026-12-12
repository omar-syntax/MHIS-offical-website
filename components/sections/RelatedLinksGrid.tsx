import { DiamondButton } from "@/components/ui/DiamondButton";

type RelatedLink = {
  readonly href: string;
  readonly label: string;
  readonly variant: "red" | "yellow" | "green" | "blue";
};

type RelatedLinksGridProps = {
  readonly items: readonly RelatedLink[];
  readonly ariaLabel: string;
  readonly className?: string;
};

export function RelatedLinksGrid({ items, ariaLabel, className = "" }: RelatedLinksGridProps) {
  return (
    <nav className={`grid grid-cols-1 justify-items-center gap-8 min-[650px]:grid-cols-3 ${className}`.trim()} aria-label={ariaLabel}>
      {items.map((item) => (
        <DiamondButton key={item.href} href={item.href} variant={item.variant}>
          {item.label}
        </DiamondButton>
      ))}
    </nav>
  );
}
