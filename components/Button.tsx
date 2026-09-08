import Link from "next/link";

// A simple, reusable rounded button.
// - Use `href` to render a link (internal anchor like "#work" or external URL).
// - Use `onClick` to render a real <button>.
// - `variant` picks the color style.

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  newTab?: boolean;
  className?: string;
};

const styles: Record<Variant, string> = {
  primary:
    "bg-cherry text-white hover:bg-cherry/90 shadow-soft",
  secondary:
    "bg-sky text-ink hover:bg-sky/80 shadow-soft",
  ghost:
    "bg-white text-ink border border-sand hover:bg-cream-deep",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky/60";

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  newTab = false,
  className = "",
}: ButtonProps) {
  const classes = `${base} ${styles[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        target={newTab ? "_blank" : undefined}
        rel={newTab ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
