import Link from "next/link";

interface FooterColumn {
  heading: string;
  links: { href: string; label: string }[];
}

const COLUMNS: FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { href: "/how-it-works", label: "How It Works" },
      { href: "/devices", label: "Devices" },
      { href: "/privacy-trust", label: "Privacy & Trust" },
    ],
  },
  {
    heading: "Audiences",
    links: [
      { href: "/for-users", label: "For Users" },
      { href: "/for-care-teams", label: "For Care Teams" },
      { href: "/for-organizations", label: "For Organizations" },
    ],
  },
  {
    heading: "Company",
    links: [{ href: "/request-demo", label: "Request Demo" }],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-display text-5xl leading-none tracking-tight text-ink transition-opacity hover:opacity-70"
            >
              Ocula
            </Link>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              Calm, privacy-first support for daily health routines — helping
              people follow through between visits, with permissioned summaries
              for the care teams and organizations they choose.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-soft">
                {column.heading}
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-soft transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
            Ocula supports daily routines, coaching, and care coordination. It
            does not diagnose, treat, or replace medical care.
          </p>
          <p className="mt-6 text-sm text-ink-soft">
            &copy; {new Date().getFullYear()} Ocula. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
