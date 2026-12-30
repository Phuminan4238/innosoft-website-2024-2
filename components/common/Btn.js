import Link from "next/link";

/**
 * Design-system button (Figma "Button" instances).
 *   variant: "primary" (orange) | "dark" (secondary-700) | "outline" (white w/ border)
 *            | "soft" (ISAP pill: primary-50 bg, primary-200 border, orange text) | "text"
 *   size:    "sm" (nav, 16px / py-1) | "md" (default) | "lg" (52px tall CTA, 20px text)
 *   arrow:   append the → icon
 * Renders <Link> when `href` is set, otherwise <button>.
 */
const VARIANTS = {
  primary: "bg-primary-500 text-white hover:bg-primary-600",
  dark: "bg-secondary-700 text-white hover:bg-secondary-800",
  outline: "border border-secondary-300 bg-white text-neutral-1000 hover:border-primary-500 hover:text-primary-500",
  soft: "border border-primary-200 bg-primary-50 text-primary-500 hover:bg-primary-100",
  text: "text-neutral-1000 hover:text-primary-500",
};
const SIZES = {
  sm: "px-4 py-1 text-body font-semibold",
  md: "px-5 py-2.5 text-body font-semibold",
  lg: "h-[52px] px-6 text-h6 font-bold",
  none: "",
};

function Arrow({ dark }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M18 12a2 2 0 0 0-.59-1.4l-4.29-4.3a1 1 0 1 0-1.42 1.42L15 11H5a1 1 0 0 0 0 2h10l-3.3 3.29a1 1 0 0 0 1.42 1.42l4.29-4.3A2 2 0 0 0 18 12Z"
        fill={dark ? "#111111" : "currentColor"}
      />
    </svg>
  );
}

export default function Btn({
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  className = "",
  children,
  external,
  ...rest
}) {
  const cls = `inline-flex items-center justify-center gap-3 rounded-full transition-colors whitespace-nowrap ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  if (href) {
    if (external || /^(https?:|mailto:)/.test(href)) {
      return (
        <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" {...rest}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}

export { Arrow };
