import Link from "next/link";
import type { ReactNode } from "react";
import type { CmsDataAttributes } from "@/lib/cms/markers";

type DiamondButtonVariant = "red" | "yellow" | "green" | "blue";

type DiamondButtonProps = {
  readonly href?: string;
  readonly children: ReactNode;
  readonly variant?: DiamondButtonVariant;
  readonly withLines?: boolean;
  readonly ariaLabel?: string;
  readonly className?: string;
  readonly onClick?: () => void;
  readonly type?: "button" | "submit" | "reset";
  readonly ariaExpanded?: boolean;
  readonly ariaControls?: string;
  readonly cmsAttrs?: CmsDataAttributes;
};

const variantClassNames: Record<DiamondButtonVariant, string> = {
  red: "!text-on-brand before:bg-brand-soft after:bg-brand",
  yellow: "text-ink before:bg-brand after:bg-brand-soft",
  green: "!text-on-brand before:bg-brand after:bg-brand",
  blue: "text-ink before:bg-[#1d5882] after:bg-brand-wash",
};

const lineClassNames: Record<DiamondButtonVariant, string> = {
  red: "bg-surface",
  yellow: "bg-ink",
  green: "bg-surface",
  blue: "bg-ink",
};

const motionClassName =
  "before:transition-[height,width,transform] after:transition-[height,width,transform] before:duration-[600ms] after:duration-[600ms] before:ease-[cubic-bezier(0,1.5,1,1)] after:ease-[cubic-bezier(0,1.5,1,1)]";
const responsiveShapeClassName =
  "max-[549px]:before:h-[clamp(73.5px,calc(26.43vw_-_30.3px),115px)] max-[549px]:before:w-[clamp(73.5px,calc(26.43vw_-_30.3px),115px)] max-[549px]:after:h-[clamp(66.75px,calc(24.06vw_-_27.9px),105px)] max-[549px]:after:w-[clamp(66.75px,calc(24.06vw_-_27.9px),105px)] max-[549px]:hover:before:h-[clamp(39.75px,calc(14.8vw_-_18.45px),63px)] max-[549px]:hover:before:w-[clamp(86.25px,calc(31.85vw_-_38.9px),135px)] max-[549px]:hover:after:h-[clamp(81.75px,calc(30.06vw_-_36.45px),129px)] max-[549px]:hover:after:w-[clamp(44.25px,calc(16.17vw_-_19.3px),69px)] max-[549px]:focus:before:h-[clamp(39.75px,calc(14.8vw_-_18.45px),63px)] max-[549px]:focus:before:w-[clamp(86.25px,calc(31.85vw_-_38.9px),135px)] max-[549px]:focus:after:h-[clamp(81.75px,calc(30.06vw_-_36.45px),129px)] max-[549px]:focus:after:w-[clamp(44.25px,calc(16.17vw_-_19.3px),69px)] max-[549px]:focus-visible:before:h-[clamp(39.75px,calc(14.8vw_-_18.45px),63px)] max-[549px]:focus-visible:before:w-[clamp(86.25px,calc(31.85vw_-_38.9px),135px)] max-[549px]:focus-visible:after:h-[clamp(81.75px,calc(30.06vw_-_36.45px),129px)] max-[549px]:focus-visible:after:w-[clamp(44.25px,calc(16.17vw_-_19.3px),69px)]";
const hoverShapeClassName =
  "hover:before:h-[63px] hover:before:w-[135px] hover:before:[transform:translate(-50%,-50%)_rotate(-180deg)] hover:after:h-[129px] hover:after:w-[69px] hover:after:[transform:translate(-50%,-50%)_rotate(90deg)] focus:before:h-[63px] focus:before:w-[135px] focus:before:[transform:translate(-50%,-50%)_rotate(-180deg)] focus:after:h-[129px] focus:after:w-[69px] focus:after:[transform:translate(-50%,-50%)_rotate(90deg)] focus-visible:before:h-[63px] focus-visible:before:w-[135px] focus-visible:before:[transform:translate(-50%,-50%)_rotate(-180deg)] focus-visible:after:h-[129px] focus-visible:after:w-[69px] focus-visible:after:[transform:translate(-50%,-50%)_rotate(90deg)]";

export function DiamondButton({
  href,
  children,
  variant = "red",
  withLines = true,
  ariaLabel,
  className = "",
  onClick,
  type = "button",
  ariaExpanded,
  ariaControls,
  cmsAttrs,
}: DiamondButtonProps) {
  const lineClassName = lineClassNames[variant];
  const classes = `group relative isolate inline-flex h-[162px] w-[162px] translate-y-0 items-center justify-center bg-transparent px-8 pb-0 pt-0 text-center font-ui text-[15px] font-bold uppercase leading-[18px] no-underline outline-none before:absolute before:left-1/2 before:top-1/2 before:z-[1] before:block before:h-[115px] before:w-[115px] before:[transform:translate(-50%,-50%)_rotate(45deg)] before:content-[''] after:absolute after:left-1/2 after:top-1/2 after:z-[1] after:block after:h-[105px] after:w-[105px] after:[transform:translate(-50%,-50%)_rotate(45deg)] after:content-[''] ${motionClassName} ${hoverShapeClassName} ${responsiveShapeClassName} ${variantClassNames[variant]} focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-4 focus-visible:ring-offset-brand-wash max-[549px]:h-[clamp(102.75px,calc(37.74vw_-_45.5px),162px)] max-[549px]:w-[clamp(102.75px,calc(37.74vw_-_45.5px),162px)] max-[549px]:px-[clamp(20.25px,calc(27.39vw_-_36.9px),32px)] max-[549px]:text-[clamp(12px,calc(1.91vw_+_4.5px),15px)] max-[549px]:leading-[clamp(14.769px,calc(2.06vw_+_6.7px),18px)] ${className}`;

  const content = (
    <span className="relative z-[100] block max-h-[36px] font-inherit leading-[inherit] max-[549px]:max-h-[clamp(29px,calc(17.83vw_-_41.1px),36px)]">
      {withLines ? (
        <>
          <span
            aria-hidden="true"
            className={`absolute left-1/2 top-[-15px] h-px w-[136px] -translate-x-1/2 transition-[width] duration-[600ms] ease-out group-hover:w-0 group-focus:w-0 group-focus-visible:w-0 max-[549px]:top-[clamp(-9.75px,calc(-3.34vw_+_3.38px),-15px)] max-[549px]:w-[clamp(86.25px,calc(31.85vw_-_38.9px),136px)] ${lineClassName}`}
          />
          <span
            aria-hidden="true"
            className={`absolute bottom-[-13px] left-1/2 h-px w-[106px] -translate-x-1/2 transition-[width] duration-[600ms] ease-out group-hover:w-0 group-focus:w-0 group-focus-visible:w-0 max-[549px]:bottom-[clamp(-8.25px,calc(-3.03vw_+_3.65px),-13px)] max-[549px]:w-[clamp(67.5px,calc(24.52vw_-_28.9px),106px)] ${lineClassName}`}
          />
        </>
      ) : null}
      {children}
    </span>
  );

  if (onClick || !href) {
    return (
      <button
        type={type}
        {...cmsAttrs}
        className={classes}
        aria-label={ariaLabel}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  return (
    <Link className={classes} {...cmsAttrs} href={href} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
