import type { ComponentProps } from "react";

type Tone = "neutral" | "accent" | "success" | "warning" | "danger";
const toneStyles: Record<Tone, string> = {
  neutral: "bg-surface-muted text-ink-2",
  accent: "bg-accent-tint text-accent",
  success: "bg-success-tint text-success",
  warning: "bg-warning-tint text-warning",
  danger: "bg-danger-tint text-danger",
};

type PillProps = ComponentProps<"span"> & {
  tone?: Tone;
};
export function Pill({ tone = "neutral", className = "", ...rest }: PillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium ${toneStyles[tone]} ${className}`}
      {...rest}
    />
  );
}
