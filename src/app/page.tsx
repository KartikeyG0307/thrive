import { TopNav } from "@/components/layouts/top-nav";
import { buttonStyles } from "@/components/ui/button";
import Link from "next/link";
import {
  ShieldCheck,
  TriangleAlert,
  Check,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { GigCard, type GigCardProps } from "@/components/gig/gig-card";
import { Footer } from "@/components/layouts/footer";
import { FeatureCard } from "@/components/landing/feature-card";
import { Pill } from "@/components/ui/pill";
import { formatMinutes } from "@/components/gig/gig-card";

type StarterGig = {
  title: string;
  minutes: number;
  pay: number;
};
const starterGigs: StarterGig[] = [
  {
    title: "Label 20 photos",
    minutes: 10,
    pay: 120,
  },
  {
    title: "Rate 15 AI answers",
    minutes: 15,
    pay: 450,
  },
  {
    title: "5-minute survey on UPI apps",
    minutes: 5,
    pay: 60,
  },
];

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
    title: "Label product images",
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
    title: "Clean a 200-row spreadsheet",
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
    title: "Pick your interests",
    text: "Three taps. We only show gigs your device can handle.",
  },
  {
    id: 2,
    title: "Do a starter gig",
    text: "Short, checked tasks with clear pay and a due date.",
  },
  {
    id: 3,
    title: "Get a verified level",
    text: "An optional 3-minute check when a gig needs proof.",
  },
  {
    id: 4,
    title: "Withdraw to UPI",
    text: "From ₹50. Then unlock learning paths for bigger gigs.",
  },
];

type SafetyRule = {
  title: string;
  description: string;
};
const safetyRules: SafetyRule[] = [
  {
    title: "Clients are verified",
    description: "Business or student ID checked before a gig goes live.",
  },
  {
    title: "Pay is shown up front",
    description: "Amount, unit and due date on every card. No surprises.",
  },
  {
    title: "Fee requests are flagged",
    description: "Gigs mentioning deposits or fees are held for review.",
  },
];

export default function Home() {
  return (
    <>
      <TopNav />
      {/* Hero section */}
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
        {/* BUILT FOR THE FIRST RUPEE */}
        <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-24">
          <h2 className="font-serif text-3xl tracking-tight md:text-5xl">
            Built for the first rupee, not the hundredth
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-6">
            {/* 01 — wide card */}
            <FeatureCard
              className="md:col-span-4"
              number="01"
              label="Start today"
              title="Zero-barrier first gigs"
              text="Tasks matched to your phone and interests. No reviews or portfolio needed for your first one."
            >
              <ul className="border-line bg-surface-muted divide-line divide-y rounded-md border">
                {starterGigs.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-4 px-4 py-3 text-sm"
                  >
                    <span className="font-medium">{item.title}</span>
                    <span className="text-ink-2 ml-auto text-[13px]">
                      {formatMinutes(item.minutes)} min
                    </span>
                    <span className="font-mono font-bold">₹{item.pay}</span>
                  </li>
                ))}
              </ul>
            </FeatureCard>

            {/* 02 — narrow card */}
            <FeatureCard
              className="md:col-span-2"
              number="02"
              label="Safety"
              title="Scam filtering is built in"
              text="Gigs that ask for a fee never reach your feed. Reporting takes one tap."
            >
              <p className="bg-danger-tint text-danger inline-flex items-center gap-2 rounded-md px-3 py-2 text-[13px]">
                <TriangleAlert size={16} className="shrink-0" />
                Real gigs never ask you to pay. Report this gig.
              </p>
            </FeatureCard>

            {/* 03 */}
            <FeatureCard
              className="md:col-span-2"
              number="03"
              label="Proof"
              title="A 3-minute skill check beats an empty profile"
              text="Pass it and clients see a Verified match badge next to your application."
            >
              <div className="flex flex-wrap gap-2">
                <Pill tone="accent">Data labeling · Level 2</Pill>
                <Pill tone="success">Verified match</Pill>
              </div>
            </FeatureCard>

            {/* 04 */}
            <FeatureCard
              className="md:col-span-2"
              number="04"
              label="Learn"
              title="Learn exactly what the next gig needs"
              text="See the skills a gig needs, what you already have, and the short lessons that close the gap."
            >
              <ul className="space-y-2 text-[13px]">
                <li className="flex items-center gap-2 font-medium">
                  <Check size={16} className="text-success" /> Designing
                </li>
                <li className="text-ink-2 flex items-center gap-2">
                  <BookOpen size={16} className="text-warning" /> Canva basics ·
                  8 min
                </li>
                <li className="text-ink-2 flex items-center gap-2">
                  <BookOpen size={16} className="text-warning" /> Brand layouts
                  · 12 min
                </li>
              </ul>
            </FeatureCard>

            {/* 05 */}
            <FeatureCard
              className="md:col-span-2"
              number="05"
              label="Money"
              title="Every rupee visible, paid to UPI"
              text="Track each payment from pending to paid. Withdraw from ₹50 — no high minimums."
            >
              <div className="flex flex-wrap items-center gap-2">
                <Pill>Submitted</Pill>
                <ChevronRight size={16} className="text-ink-3" />
                <Pill tone="warning">Pending</Pill>
                <ChevronRight size={16} className="text-ink-3" />
                <Pill tone="success">Paid</Pill>
              </div>
            </FeatureCard>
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

        {/* SAFETY — our one rule */}
        <section className="py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-start">
            {/* Left: the message */}
            <div>
              <span className="text-danger font-mono text-xs tracking-widest uppercase">
                Our one rule
              </span>
              <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">
                Real gigs never ask you to pay.
              </h2>
              <p className="text-ink-2 mt-5 max-w-md leading-relaxed">
                Not for training, not for a starter kit, not for
                &ldquo;registration&rdquo;. If anyone asks, report it and we
                remove them.
              </p>
            </div>

            {/* Right: the rules card */}
            <ul className="border-line bg-surface divide-line divide-y rounded-lg border">
              {safetyRules.map((item) => (
                <li className="flex gap-3 p-5" key={item.title}>
                  <ShieldCheck
                    size={18}
                    className="text-accent mt-0.5 shrink-0"
                  />
                  <div>
                    <h3 className="text-[15px] font-semibold">{item.title}</h3>
                    <p className="text-ink-2 mt-1 text-[13px]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        {/* FOR BUSINESSES — green band */}
        <section className="bg-accent">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-12 md:flex-row md:items-center">
            <div>
              <span className="font-mono text-xs tracking-widest text-white/70 uppercase">
                For businesses
              </span>
              <h2 className="mt-2 font-serif text-2xl text-white md:text-3xl">
                Need small tasks done this week? Post a gig in 3 minutes.
              </h2>
            </div>
            <Link
              href="/clients"
              className={`${buttonStyles("secondary", "sm")} md:ml-auto`}
            >
              Post a gig
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
