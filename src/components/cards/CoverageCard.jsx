import { Icon } from "../common/Icon";

export function CoverageCard({ area }) {
  return (
    <article className="card-surface card-hover h-full p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-primary">
          <Icon name="MapPin" className="h-5 w-5" />
        </span>
        <h3 className="text-xl font-bold text-navy">{area.region}</h3>
      </div>
      <p className="mt-4 text-sm font-semibold text-slate-700">Main cities</p>
      <p className="mt-2 leading-7 text-muted">{area.cities.join(", ")}</p>
      <p className="mt-4 text-sm font-semibold text-slate-700">
        Available services
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {area.services.map((service) => (
          <span
            key={service}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600"
          >
            {service}
          </span>
        ))}
      </div>
      <p className="mt-4 leading-7 text-muted">{area.note}</p>
    </article>
  );
}
