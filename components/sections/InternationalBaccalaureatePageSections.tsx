import Image from "next/image";
import type { ReactNode } from "react";

type IbDividerTone = "yellow" | "green" | "red";

type IbDividerProps = {
  readonly tone: IbDividerTone;
};

type IbProgramSectionProps = {
  readonly title: string;
  readonly paragraphs: ReactNode;
  readonly modelTitle: string;
  readonly modelTone: "yellow" | "green" | "red" | "blue";
  readonly modelContent: ReactNode;
  readonly diagram: string;
  readonly diagramAlt: string;
};

const dividerLineClasses: Record<IbDividerTone, string> = {
  yellow: "before:bg-[#f1c40f] after:bg-[#f1c40f]",
  green: "before:bg-[#27ae60] after:bg-[#27ae60]",
  red: "before:bg-[#d63d3d] after:bg-[#d63d3d]",
};

const modelHeadingClasses: Record<IbProgramSectionProps["modelTone"], string> = {
  yellow: "text-[#f1c40f]",
  green: "text-[#27ae60]",
  red: "text-[#d63d3d]",
  blue: "text-[#2980b9]",
};

export function IbDivider({ tone }: IbDividerProps) {
  return (
    <div
      className={`relative mx-auto h-[30px] w-[min(1180px,90%)] bg-[url('/assets/intro-diamond-ornament.svg')] bg-center bg-[length:30px_30px] bg-no-repeat before:absolute before:right-[calc(50%_+_25px)] before:top-1/2 before:h-px before:w-[calc(50%_-_25px)] before:content-[''] after:absolute after:left-[calc(50%_+_25px)] after:top-1/2 after:h-px after:w-[calc(50%_-_25px)] after:content-[''] ${dividerLineClasses[tone]}`}
      aria-hidden="true"
    />
  );
}

export function IbLogo({ src, alt }: { readonly src: string; readonly alt: string }) {
  return (
    <div className="my-14 flex justify-center px-5">
      <Image src={src} alt={alt} width={310} height={130} className="h-auto w-[min(310px,80%)]" />
    </div>
  );
}

export function IbProgramSection({
  title,
  paragraphs,
  modelTitle,
  modelTone,
  modelContent,
  diagram,
  diagramAlt,
}: IbProgramSectionProps) {
  return (
    <section className="mx-auto my-[70px] w-[min(1180px,90%)] text-ink max-[800px]:my-[55px]" aria-labelledby={`${modelTitle.toLowerCase().replaceAll(" ", "-")}-section-title`}>
      <h2
        id={`${modelTitle.toLowerCase().replaceAll(" ", "-")}-section-title`}
        className="mb-6 font-display text-[clamp(34px,4vw,52px)] font-bold leading-[1.1]"
      >
        {title}
      </h2>

      <div className="space-y-5 text-[18px] leading-[1.75] max-[800px]:text-[16px] max-[800px]:leading-[1.7]">
        {paragraphs}
      </div>

      <div className="mt-[60px] grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-[50px] max-[800px]:mt-10 max-[800px]:grid-cols-1 max-[800px]:gap-[25px]">
        <div className="text-[18px] leading-[1.75] max-[800px]:text-[16px] max-[800px]:leading-[1.7]">
          <h3 className={`mb-[22px] font-display text-[30px] font-normal ${modelHeadingClasses[modelTone]}`}>
            {modelTitle}
          </h3>
          <div className="space-y-[22px]">{modelContent}</div>
        </div>

        <div className="flex justify-center">
          <Image src={diagram} alt={diagramAlt} width={442} height={442} className="h-auto w-full max-w-[442px]" />
        </div>
      </div>
    </section>
  );
}
