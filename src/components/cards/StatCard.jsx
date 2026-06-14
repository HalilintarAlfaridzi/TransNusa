export function StatCard({ value, label }) {
  return (
    <article className="card-surface p-6 text-center">
      <p className="text-3xl font-bold text-primary md:text-4xl">{value}</p>
      <h3 className="mt-2 text-sm font-semibold text-muted">{label}</h3>
    </article>
  );
}
