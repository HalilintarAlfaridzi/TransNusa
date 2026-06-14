export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  const isCenter = align === "center";

  return (
    <div
      className={[
        "max-w-3xl",
        isCenter ? "mx-auto text-center" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-bold uppercase text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold text-navy md:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-muted md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
