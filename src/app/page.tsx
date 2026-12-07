import { TopNav } from "@/components/layouts/top-nav";
export default function Home() {
  return (
    <>
      <TopNav />
      <main className="bg-paper min-h-screen p-10">
        <h1 className="font-serif text-5xl">
          thrive<span className="text-accent">.</span>
        </h1>
        <p className="text-ink-2 mt-4 text-lg">
          Your first paid online work. No experience, no fees.
        </p>
      </main>
    </>
  );
}
