import { Link } from "react-router-dom";

const variants = {
  primary:
    "bg-primary text-white shadow-sm hover:bg-blue-700 focus-visible:outline-primary",
  orange:
    "bg-accent text-white shadow-sm hover:bg-orange-600 focus-visible:outline-accent",
  outline:
    "border border-border bg-white text-navy hover:border-primary hover:text-primary",
  ghost: "text-navy hover:bg-slate-100",
  dark: "bg-navy text-white hover:bg-slate-800",
};

export function Button({
  children,
  className = "",
  href,
  type = "button",
  variant = "primary",
  onClick,
  target,
  rel,
}) {
  const classes = [
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200",
    variants[variant] || variants.primary,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href?.startsWith("/")) {
    return (
      <Link className={classes} to={href} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} onClick={onClick}>
      {children}
    </button>
  );
}
