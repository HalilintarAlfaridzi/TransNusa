export function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="bg-surface pt-28 md:pt-32">
      <div className="container-shell py-14 md:py-16 lg:py-20">
        <div className="max-w-4xl">
          {eyebrow ? (
            <p className="mb-4 text-sm font-bold uppercase text-accent">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-4xl font-bold text-navy md:text-5xl">{title}</h1>
          {description ? (
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
