type DecorativeRibbonProps = {
  readonly position?: "top" | "bottom";
  readonly backgroundClassName?: string;
  readonly className?: string;
  readonly assetPath?: string;
};

export function DecorativeRibbon({
  position = "top",
  backgroundClassName = "bg-ink",
  className = "",
  assetPath = "/assets/elementary-ribbon-pattern.svg",
}: DecorativeRibbonProps) {
  const positionClassName = position === "top" ? "top-0 bg-[position:center_-14px]" : "bottom-0 bg-[position:center_0]";

  return (
    <div
      aria-hidden="true"
      style={{ backgroundImage: `url("${assetPath}")` }}
      className={`pointer-events-none absolute inset-x-0 h-[14px] bg-repeat-x [background-size:auto_29px] ${positionClassName} ${backgroundClassName} ${className}`}
    />
  );
}
