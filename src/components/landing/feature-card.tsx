import type { ReactNode } from "react";
type FeatureCardProps = {
  number: string;
  label: string;
  title: string;
  text: string;
  children?: ReactNode;
  className?: string;
};
export function FeatureCard({
  number,
  label,
  title,
  text,
  children,
  className = "",
}: FeatureCardProps) {
  return (
    <article
      className={`border-line bg-surface flex flex-col rounded-lg border p-6 md:p-8 ${className}`}
    >
      <span className="text-ink-3 font-mono text-[11px] tracking-widest uppercase">
        {number} / {label}
      </span>
      <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight md:text-3xl">
        {title}
      </h3>
      <p className="text-ink-2 mt-3 text-sm leading-relaxed">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </article>
  );
}
