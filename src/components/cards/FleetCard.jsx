import { Icon } from "../common/Icon";

export function FleetCard({ fleet }) {
  return (
    <article className="card-surface card-hover h-full p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-orange-50 text-accent">
          <Icon name={fleet.icon} className="h-6 w-6" />
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
          {fleet.capacity}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-bold text-navy">{fleet.name}</h3>
      <p className="mt-2 text-sm font-semibold text-primary">{fleet.bestUse}</p>
      <p className="mt-3 leading-7 text-muted">{fleet.description}</p>
    </article>
  );
}
