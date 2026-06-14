import { Icon } from "../common/Icon";

export function TestimonialCard({ testimonial }) {
  return (
    <article className="card-surface h-full p-6">
      <div className="flex gap-1 text-warning" aria-label={`${testimonial.rating} out of 5 rating`}>
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Icon key={index} name="Star" className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-5 leading-7 text-slate-700">
        "{testimonial.review}"
      </blockquote>
      <div className="mt-6 border-t border-border pt-4">
        <h3 className="font-bold text-navy">{testimonial.name}</h3>
        <p className="mt-1 text-sm text-muted">{testimonial.companyType}</p>
      </div>
    </article>
  );
}
