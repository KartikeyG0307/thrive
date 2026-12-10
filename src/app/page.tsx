import { TopNav } from "@/components/layouts/top-nav";
import { buttonStyles } from "@/components/ui/button";
import Link from "next/link";
import { Ghost, ShieldCheck } from "lucide-react";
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
    title: "Labling Images",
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

export default function Home() {
  return (
    <>
      <TopNav />
      <main className="mx-auto w-full max-w-6xl px-5">
        <section className="flex flex-col items-start py-16 md:py-24">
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
        <section>
          <div className="mb-3 flex items-center gap-5">
            <h2 className="text-2xl font-bold">Open today</h2>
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
      </main>
    </>
  );
}
