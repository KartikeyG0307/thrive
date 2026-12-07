import { TopNav } from "@/components/layouts/top-nav";
import { buttonStyles } from "@/components/ui/button";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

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
            <Link href="/get-started" className={buttonStyles()}>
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
      </main>
    </>
  );
}
