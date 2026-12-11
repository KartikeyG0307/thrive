import Link from "next/link";
import { Bookmark, Clock, ShieldCheck } from "lucide-react";
import { Pill } from "@/components/ui/pill";
import { buttonStyles } from "@/components/ui/button";

export type PayUnit = "per task" | "per batch" | "fixed";

export type GigCardProps = {
  category: string;
  title: string;
  client: string;
  rating: number;
  pay: number;
  unit: PayUnit;
  minutes: number;
  skills: string[];
  due: string;
};

// 15 → "15 min", 120 → "2 hr"
export function formatMinutes(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hrs} hr` : `${hrs} hr ${mins} min`;
}

export function GigCard({
  category,
  title,
  client,
  rating,
  pay,
  unit,
  minutes,
  skills,
  due,
}: GigCardProps) {
  return (
    <article className="border-line bg-surface flex flex-col gap-4 rounded-lg border p-5">
      {/* Top row: category + save */}
      <div className="flex items-center">
        <span className="text-accent font-mono text-xs tracking-widest uppercase">
          {category}
        </span>
        <button
          type="button"
          aria-label="Save gig"
          className="text-ink-2 hover:text-ink ml-auto"
        >
          <Bookmark size={20} />
        </button>
      </div>

      {/* Title + client */}
      <div>
        <h3 className="text-lg leading-snug font-semibold">{title}</h3>
        <p className="text-ink-2 mt-1 flex items-center gap-2 text-[13px]">
          {client} · {rating.toFixed(1)}
          <span className="text-accent flex items-center gap-1">
            <ShieldCheck size={14} /> Verified client
          </span>
        </p>
      </div>

      {/* Pay + time */}
      <div className="flex items-center gap-2">
        <span className="font-mono text-lg font-bold">
          ₹{pay.toLocaleString("en-IN")}
        </span>
        <span className="text-ink-2 text-sm">{unit}</span>
        <span className="text-ink-2 ml-auto flex items-center gap-1 text-[13px]">
          <Clock size={14} /> {formatMinutes(minutes)}
        </span>
      </div>

      {/* Skills */}
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="border-line text-ink-2 rounded-sm border px-2 py-1 font-mono text-[11px] tracking-wider uppercase"
          >
            {skill}
          </li>
        ))}
      </ul>

      {/* Bottom row */}
      <div className="border-line mt-auto flex items-center gap-2 border-t pt-4">
        <span className="text-ink-2 text-sm">{due}</span>
        <Pill tone="accent">Verified match</Pill>
        <Link
          href="/signup"
          className={`${buttonStyles("primary", "sm")} ml-auto`}
        >
          Apply
        </Link>
      </div>
    </article>
  );
}
