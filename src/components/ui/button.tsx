import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

const variantStyles: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "border border-line bg-surface text-ink hover:bg-surface-muted",
  ghost: "text-accent hover:bg-accent-tint",
};

const sizeStyles: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  sm: "px-4 py-2 text-[13px]",
};

// Returns the class names for a button look.
// We export this separately so links (<Link>) can look like buttons too.
export function buttonStyles(variant: Variant = "primary", size: Size = "md") {
  return `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 ${variantStyles[variant]} ${sizeStyles[size]}`;
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${buttonStyles(variant, size)} ${className}`}
      {...rest}
    />
  );
}
