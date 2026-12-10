import Link from "next/link";
import Image from "next/image";
import { buttonStyles } from "@/components/ui/button";
const NAV_LINKS = [
  { label: "Browse gigs", href: "/gigs" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Safety", href: "/safety" },
  { label: "For clients", href: "/clients" },
];

export function TopNav() {
  return (
    <header className="border-line bg-surface/70 sticky top-0 z-50 w-full border-b backdrop-blur-lg">
      <nav className="mx-auto flex h-18 max-w-6xl items-center gap-8 px-5">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.svg"
            alt="Thrive"
            width={80}
            height={26}
            className="h-6.5 w-auto"
          />
        </Link>

        <ul className="hidden items-center gap-6 text-sm md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-ink-2 hover:text-ink rounded-full px-3 py-2 font-semibold"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/login"
            className={`${buttonStyles("ghost", "sm")} max-sm:hidden`}
          >
            Log in
          </Link>
          <Link href="/signup" className={buttonStyles("primary", "sm")}>
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}
