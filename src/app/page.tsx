import { TopNav } from "@/components/layouts/top-nav";
import { buttonStyles } from "@/components/ui/button";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { GigCard, type GigCardProps } from "@/components/gig/gig-card";
import { Pill } from "@/components/ui/pill";
type Gig = GigCardProps & { id: string };
const gigs: Gig[] = [
  {
    id: "gig-1",
    category: "Ai",
    title: "Rate AI answers",
    client: "Lumen Labs",
    rating: 4.1,
    pay: 250,
    unit: "fixed",
    minutes: 100,
    skills: ["AI rating"],
    due: "Due in 2 days",
  },
  {
    id: "gig-2",
    category: "Labeling",
    title: "Labeling Images",
    client: "Hyrox",
    rating: 4.2,
    pay: 100,
    unit: "per batch",
    minutes: 120,
    skills: ["tagging", "Basic English"],
    due: "Due in 3 days",
  },
  {
    id: "gig-3",
    category: "Spreadsheets",
    title: "Clean a 200 row data",
    client: "IT Firm",
    rating: 4.5,
    pay: 150,
    unit: "per task",
    minutes: 125,
    skills: ["MS excel", "Data entry"],
    due: "Due in 4 days",
  },
];
type Step = {
  id: number;
  title: string;
  text: string;
};
const steps: Step[] = [
  {
    id: 1,
    title: "Pick your interests.",
    text: "Three taps. We only show gigs your device can handle.",
  },
  {
    id: 2,
    title: "Do a starter gig.",
    text: "Short, checked tasks with clear pay and a due date.",
  },
  {
    id: 3,
    title: "Get a verified level.",
    text: "An optional 3-minute check when a gig needs proof.",
  },
  {
    id: 4,
    title: "Withdraw to UPI.",
    text: "From ₹50. Then unlock learning paths for bigger gigs.",
  },
];

export default function Home() {
  return (
    <>
      <TopNav />
      <main className="w-full">
        <section className="mx-auto flex max-w-6xl flex-col items-start px-5 py-16 md:py-24">
          <span className="text-accent font-mono text-xs tracking-widest uppercase">
            FOR STUDENTS AND FIRST-TIME EARNERS IN INDIA
          </span>

          <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
            Your first paid online work. No experience, no fees.
          </h1>

          <p className="text-ink-2 mt-6 max-w-xl text-base leading-relaxed md:text-[17px]">
            Small, checked tasks you can finish on your phone today: labelling
            photos, rating AI answers, quick surveys. Do one, get a verified
            level, and learn exactly what the next better-paid gig needs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/signup" className={buttonStyles()}>
              Start earning — it&apos;s free
            </Link>
            <Link href="/gigs" className={buttonStyles("secondary")}>
              Browse open gigs
            </Link>
          </div>

          <p className="text-ink-2 mt-6 flex items-center gap-2 text-xs md:text-sm">
            <ShieldCheck size={16} className="text-accent shrink-0" />
            Every client is checked before their gig reaches you. Real gigs
            never ask you to pay.
          </p>
        </section>
        <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-24">
          <div className="mb-3 flex flex-wrap items-center gap-5">
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
              Open today
            </h2>
            <Pill>{gigs.length} gigs · updated 4 minutes ago</Pill>
            <Link
              href="/gigs"
              className={`${buttonStyles("ghost", "sm")} ml-auto`}
            >
              See all gigs
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {gigs.map((item) => (
              <GigCard key={item.id} {...item} />
            ))}
          </div>
        </section>
        {/* HOW IT WORKS — full-width white band */}
        <section
          id="how-it-works"
          className="border-line bg-surface border-y py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
              How it works
            </h2>

            <ol className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
              {steps.map((step) => (
                <li key={step.id}>
                  <span className="text-accent font-mono text-sm font-semibold">
                    {String(step.id).padStart(2, "0")}
                  </span>
                  <h3 className="text-ink mt-3 text-[15px] font-semibold">
                    {step.title}
                  </h3>
                  <p className="text-ink-2 mt-2 text-[13px] leading-relaxed">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </>
  );
}
