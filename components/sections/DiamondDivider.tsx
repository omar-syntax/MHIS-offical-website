type DiamondDividerProps = {
  readonly className?: string;
};

export function DiamondDivider({ className = "" }: DiamondDividerProps) {
  return (
    <div
      className={`relative my-[60px] h-[30px] w-full bg-[url('/assets/intro-diamond-ornament.svg')] bg-center bg-[length:30px_30px] bg-no-repeat before:absolute before:right-[calc(50%_+_25px)] before:top-1/2 before:h-px before:w-[calc(50%_-_25px)] before:bg-brand before:content-[''] after:absolute after:left-[calc(50%_+_25px)] after:top-1/2 after:h-px after:w-[calc(50%_-_25px)] after:bg-brand after:content-[''] ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
