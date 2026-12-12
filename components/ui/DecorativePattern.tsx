type DecorativePatternProps = {
  readonly shown?: boolean;
  readonly className?: string;
};

export function DecorativePattern({ shown = true, className = "" }: DecorativePatternProps) {
  return (
    <div className={`featured-title__separator decorative-pattern ${className}`.trim()}>
      <span className={`horizontal-rule-pattern ${shown ? "horizontal-rule-pattern--shown" : ""}`} aria-hidden="true" />
    </div>
  );
}
