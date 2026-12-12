import Image from "next/image";

export type ImageInfoCard = {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt?: string;
};

type ImageInfoCardGridProps = {
  readonly items: readonly ImageInfoCard[];
  readonly columns?: "three" | "four";
  readonly className?: string;
};

const columnClasses = {
  three: "min-[701px]:grid-cols-3",
  four: "min-[551px]:grid-cols-2 min-[901px]:grid-cols-4",
} as const;

export function ImageInfoCardGrid({ items, columns = "four", className = "" }: ImageInfoCardGridProps) {
  return (
    <div className={`grid gap-5 ${columnClasses[columns]} ${className}`.trim()}>
      {items.map((item) => (
        <article key={item.title} className="relative isolate h-full overflow-hidden border-b-[7px] border-transparent bg-brand-wash" style={{ borderImage: "url('/assets/parent-card-border.svg') 9% round" }}>
          <Image src={item.image} alt={item.imageAlt ?? ""} width={900} height={600} className="aspect-[16/9] h-auto w-full object-cover" />
          <div className="relative z-10 overflow-hidden px-5 pb-[30px] pt-[30px] min-[800px]:px-[30px] min-[800px]:pb-[37px]">
            <h3 className="mb-[19px] font-display text-[31px] font-bold leading-[1.4] text-ink">{item.title}</h3>
            <p className="font-ui text-[15px] leading-[1.6] text-ink">{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
