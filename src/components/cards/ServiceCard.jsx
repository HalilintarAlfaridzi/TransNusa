import { Link } from "react-router-dom";
import { Icon } from "../common/Icon";

export function ServiceCard({ service, detailed = false }) {
  return (
    <article className="card-surface card-hover flex h-full flex-col p-6">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-primary">
        <Icon name={service.icon} className="h-6 w-6" />
      </div>
      <div className="mt-5 flex-1">
        <p className="text-xs font-bold uppercase text-accent">
          {service.category}
        </p>
        <h3 className="mt-2 text-xl font-bold text-navy">{service.title}</h3>
        <p className="mt-3 leading-7 text-muted">{service.description}</p>
        {detailed ? (
          <>
            <p className="mt-4 text-sm font-semibold text-navy">
              Best for: <span className="font-medium text-muted">{service.bestFor}</span>
            </p>
            <ul className="mt-4 space-y-2">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 text-sm text-muted">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-50 text-success">
                    <Icon name="Check" className="h-3.5 w-3.5" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
      <Link
        to={detailed ? "/contact#quote" : "/services"}
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-blue-700"
      >
        {detailed ? "Request Quote" : "Learn More"}
        <Icon name="ArrowRight" className="h-4 w-4" />
      </Link>
    </article>
  );
}
