type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: Props) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      {eyebrow ? (
        <p
          data-reveal
          className="reveal mb-3 text-xs font-semibold tracking-[0.22em] text-primary uppercase"
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        data-reveal
        className="reveal text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p data-reveal className="reveal mt-4 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
      <div
        data-reveal
        className="reveal accent-bar mt-6 h-px w-16 rounded-full"
        aria-hidden="true"
      />
    </div>
  );
}
