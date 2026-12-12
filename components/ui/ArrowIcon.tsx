import Image from "next/image";

type ArrowIconProps = {
  readonly direction?: "next" | "previous";
  readonly className?: string;
};
type ArrowButtonProps = {
  readonly direction?: "next" | "previous";
  readonly ariaLabel: string;
  readonly onClick: () => void;
  readonly className?: string;
  readonly iconClassName?: string;
};

export function ArrowButton({
  direction = "next",
  ariaLabel,
  onClick,
  className = "",
  iconClassName = "",
}: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={`group relative h-[50px] w-[50px] shrink-0 border-0 bg-transparent p-0 outline-none ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 z-[1] h-full w-full -translate-x-1/2 -translate-y-1/2 scale-[0.58] rounded-full bg-surface opacity-0 transition-[opacity,transform] duration-[300ms] ease-[ease] group-hover:scale-100 group-hover:opacity-100 group-focus:scale-100 group-focus:opacity-100"
      />
      <ArrowIcon
        direction={direction}
        className={`absolute left-1/2 top-1/2 z-[10] h-[43px] w-[38px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-[300ms] ease-[ease] group-hover:scale-[0.5] group-focus:scale-[0.5] ${iconClassName}`}
      />
    </button>
  );
}

export function ArrowIcon({ direction = "next", className = "" }: ArrowIconProps) {
  return (
    <Image
      src="/assets/zoom-call-arrow.svg"
      alt=""
      aria-hidden="true"
      width={34}
      height={68}
      className={`block object-contain ${direction === "previous" ? "rotate-180" : ""} ${className}`}
    />
  );
}
