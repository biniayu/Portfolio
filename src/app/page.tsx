import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { toGeezNumber } from "@/lib/geez";

const NAV_ITEMS = [
  { href: "/about", label: "About", num: 1 },
  { href: "/projects", label: "Projects", num: 2 },
  { href: "/background", label: "Background", num: 3 },
  { href: "/contact", label: "Contact", num: 4 },
] as const;

export default function HomePage() {
  return (
    <div className="app-frame cover-shell">
      <header className="header-main home">
        <h1>
          Biniam
          <br />
          Ayenew
        </h1>
        <h2>Full-Stack Engineer &amp; SaaS Builder</h2>
      </header>

      <main id="content">
        <nav className="main-nav" aria-label="Primary">
          <ol>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-dots" aria-hidden="true" />
                  <span className="nav-num geez-num">{toGeezNumber(item.num)}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <small className="version-stamp">
          <Link href="/" title="2019 E.C." className="geez-num">
            {toGeezNumber(2019)}
          </Link>
        </small>

        <div className="mode-toggle">
          <ThemeToggle />
        </div>
      </main>
    </div>
  );
}
