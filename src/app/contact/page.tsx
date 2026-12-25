import type { Metadata } from "next";
import Link from "next/link";
import { ChapterHeader } from "@/components/ChapterHeader";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { toGeezNumber } from "@/lib/geez";

const EMAIL = "biniamayenew2@gmail.com";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to Biniam Ayenew for full-time engineering roles, SaaS/MVP builds, or product conversations.",
};

export default function ContactPage() {
  return (
    <div className="app-frame">
      <ChapterHeader
        geezNumber={toGeezNumber(4)}
        title="Contact"
        subtitle="Direct email works best. No contact-form hoops."
      />

      <main id="content" className="editorial-content">
        <p className="drop-cap">
          If you’re hiring a full-stack engineer with product instincts, or you
          need someone to take a SaaS MVP from a blank file to paying users, send
          me a note. Tell me what you’re building and why it matters.
        </p>

        <div className="contact-email-card">
          <a href={`mailto:${EMAIL}`} className="contact-email-link">
            {EMAIL}
          </a>
          <CopyEmailButton email={EMAIL} />
        </div>

        <h2>Elsewhere</h2>
        <ul className="social-toc">
          <li>
            <a
              href="https://x.com/Philli843077"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>X / Twitter (@Philli843077)</span>
              <span className="nav-dots" aria-hidden="true" />
              <span>↗</span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/biniayu"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub (github.com/biniayu)</span>
              <span className="nav-dots" aria-hidden="true" />
              <span>↗</span>
            </a>
          </li>
        </ul>

        <footer className="page-colophon">
          <Link href="/">← Back to Cover</Link>
          <Link href="/admin">Admin</Link>
        </footer>
      </main>
    </div>
  );
}
