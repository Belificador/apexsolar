import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";

function cx(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

type ClayButtonVariant = "primary" | "dark" | "ghost";
type ClayButtonSize = "sm" | "md" | "lg";

const BUTTON_SIZES: Record<ClayButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
};

const BUTTON_VARIANTS: Record<ClayButtonVariant, string> = {
  primary: "clay-btn",
  dark: "clay-btn-dark",
  ghost: "clay-card-soft border border-clay-shadow/20 text-navy-950",
};

interface ClayButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ClayButtonVariant;
  size?: ClayButtonSize;
}

export function ClayButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ClayButtonProps) {
  return (
    <button
      type="button"
      className={cx(BUTTON_VARIANTS[variant], BUTTON_SIZES[size], "disabled:pointer-events-none disabled:opacity-50", className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ClayLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ClayButtonVariant;
  size?: ClayButtonSize;
}

export function ClayLink({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  ...props
}: ClayLinkProps) {
  const classes = cx(BUTTON_VARIANTS[variant], BUTTON_SIZES[size], className);
  if (href && (href.startsWith("/") || href.startsWith("#"))) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}

export function ClayCard({
  children,
  className,
  soft = false,
}: {
  children: ReactNode;
  className?: string;
  soft?: boolean;
}) {
  return <div className={cx(soft ? "clay-card-soft" : "clay-card", className)}>{children}</div>;
}

export function ClayBadge({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "solar" | "green";
  className?: string;
}) {
  const tones = {
    light: "clay-badge",
    dark: "clay-badge-dark",
    solar: "inline-flex items-center gap-1.5 rounded-full bg-solar-500/15 px-2.5 py-1 text-[11px] font-bold text-solar-600 ring-1 ring-solar-500/30",
    green: "inline-flex items-center gap-1.5 rounded-full bg-save-500/10 px-2.5 py-1 text-[11px] font-bold text-save-500 ring-1 ring-save-500/25",
  };
  return <span className={cx(tones[tone], className)}>{children}</span>;
}

export function ClaySectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  return (
    <div className={cx(align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl")}>
      {eyebrow ? (
        <p
          className={cx(
            "text-xs font-bold uppercase tracking-[0.22em]",
            isDark ? "text-solar-400" : "text-solar-600",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cx(
          "mt-2 text-3xl font-bold leading-tight sm:text-4xl",
          isDark ? "text-white" : "text-navy-950",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cx("mt-3 text-sm leading-relaxed sm:text-base", isDark ? "text-slate-400" : "text-slate-600")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

interface ClayInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  dark?: boolean;
}

export function ClayInput({ label, error, hint, dark, className, id, ...props }: ClayInputProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className="block">
      <span className={cx("mb-1.5 block text-sm font-semibold", dark ? "text-slate-200" : "text-navy-950")}>
        {label}
        {props.required ? <span className="ml-1 text-red-500">*</span> : null}
      </span>
      <input
        id={inputId}
        className={cx(dark ? "clay-input-dark" : "clay-input", error ? "border-red-400" : "", className)}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs text-red-500">{error}</span> : null}
      {!error && hint ? (
        <span className={cx("mt-1 block text-xs", dark ? "text-slate-500" : "text-slate-500")}>{hint}</span>
      ) : null}
    </label>
  );
}

interface ClaySelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  dark?: boolean;
  options: { value: string; label: string }[];
}

export function ClaySelect({ label, dark, options, className, id, ...props }: ClaySelectProps) {
  const selectId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className="block">
      <span className={cx("mb-1.5 block text-sm font-semibold", dark ? "text-slate-200" : "text-navy-950")}>
        {label}
      </span>
      <select
        id={selectId}
        className={cx(dark ? "clay-input-dark" : "clay-input", className)}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ClayStat({
  label,
  value,
  hint,
  icon,
  dark = false,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className={cx("rounded-2xl p-4", dark ? "clay-dark-inset" : "clay-inset")}>
      <div className={cx("flex items-center gap-2 text-xs font-semibold", dark ? "text-slate-400" : "text-slate-500")}>
        {icon}
        {label}
      </div>
      <p className={cx("mt-1 text-xl font-bold", dark ? "text-white" : "text-navy-950")}>{value}</p>
      {hint ? <p className={cx("mt-0.5 text-[11px]", dark ? "text-slate-500" : "text-slate-500")}>{hint}</p> : null}
    </div>
  );
}
