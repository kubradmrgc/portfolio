import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { toneStyles, type Tone } from "@/lib/tones";

type ButtonVariant = "primary" | "soft" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-7 text-base",
};

function variantStyles(variant: ButtonVariant, tone: Tone): string {
  switch (variant) {
    case "primary":
      return "bg-ink text-bg shadow-soft hover:-translate-y-0.5 hover:shadow-lift";
    case "soft":
      return cn(toneStyles[tone].soft, "text-ink hover:-translate-y-0.5 hover:shadow-soft");
    case "outline":
      return "border border-line bg-surface/60 text-ink hover:border-ink/30 hover:bg-surface";
    case "ghost":
      return "text-ink-soft hover:bg-surface-muted hover:text-ink";
  }
}

export function Button({
  variant = "primary",
  size = "md",
  tone = "lavender",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:scale-[0.98]",
    variantStyles(variant, tone),
    sizeStyles[size],
    className,
  );

  if ("href" in props && props.href) {
    const { href, external, ...linkProps } = props;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...linkProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
