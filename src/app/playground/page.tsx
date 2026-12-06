import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";

export default function Playground() {
  return (
    <main className="flex flex-col gap-8 p-10">
      <section className="flex flex-wrap items-center gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button size="sm">Small</Button>
        <Button disabled>Disabled</Button>
      </section>

      <section className="flex flex-wrap items-center gap-3">
        <Pill>Neutral</Pill>
        <Pill tone="accent">Verified match</Pill>
        <Pill tone="success">Paid</Pill>
        <Pill tone="warning">Pending</Pill>
        <Pill tone="danger">Flagged</Pill>
      </section>
    </main>
  );
}
