import Link from "next/link";
import Image from "next/image";

const FOOTER_LINKS = [
  {
    label: "Safety",
    href: "/safety",
  },
  {
    label: "For clients",
    href: "/clients",
  },
  {
    label: "Help",
    href: "/help",
  },
  {
    label: "Terms",
    href: "/terms",
  },
  {
    label: "Privacy",
    href: "/privacy",
  },
];

export function Footer() {
  return (
    <footer className="border-line border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.svg"
            alt="Thrive"
            width={80}
            height={26}
            className="h-6 w-auto"
          />
        </Link>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] md:ml-auto">
          {FOOTER_LINKS.map((item) => (
            <li key={item.label}>
              <Link href={item.href} className="text-ink-2 hover:text-ink">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <span className="text-ink-3 font-mono text-[11px] tracking-widest uppercase">
          Made in India
        </span>
      </div>
    </footer>
  );
}
