import type { ReactNode } from "react";

type ScholarshipCalloutProps = {
  readonly children: ReactNode;
  readonly tone?: "teal" | "red";
};

export function ScholarshipCallout({ children, tone = "teal" }: ScholarshipCalloutProps) {
  return (
    <p
      className={`my-[50px] border-l-4 pl-[19px] font-display text-[18px] leading-[1.6] max-[500px]:my-10 max-[500px]:text-[16px] ${
        tone === "red" ? "border-ink text-brand" : "border-brand text-ink"
      }`}
    >
      {children}
    </p>
  );
}

export function ScholarshipDivider() {
  return (
    <div
      className="relative my-[60px] h-[30px] w-full bg-[url('/assets/intro-diamond-ornament.svg')] bg-center bg-[length:30px_30px] bg-no-repeat before:absolute before:right-[calc(50%_+_25px)] before:top-1/2 before:h-px before:w-[calc(50%_-_25px)] before:bg-brand before:content-[''] after:absolute after:left-[calc(50%_+_25px)] after:top-1/2 after:h-px after:w-[calc(50%_-_25px)] after:bg-brand after:content-['']"
      aria-hidden="true"
    />
  );
}
