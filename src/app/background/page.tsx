import type { Metadata } from "next";
import Link from "next/link";
import { ChapterHeader } from "@/components/ChapterHeader";
import { toGeezNumber } from "@/lib/geez";

export const metadata: Metadata = {
  title: "Background",
  description:
    "Education at Bahir Dar University (BiT), internship at Allyah Software, and full-stack engineering stack.",
};

export default function BackgroundPage() {
  return (
    <div className="app-frame">
      <ChapterHeader
        geezNumber={toGeezNumber(3)}
        title="Background"
        subtitle="School, field experience, and the tools I ship with."
      />

      <main id="content" className="editorial-content">
        <ol className="timeline-list">
          <li className="timeline-item">
            <p className="timeline-period">2018 E.C. / 2026 — Bahir Dar, Ethiopia</p>
            <h2 className="timeline-role">
              B.Sc. in Computer Science — Bahir Dar University (BiT)
            </h2>
            <p>
              Completed my Computer Science degree at Bahir Dar Institute of
              Technology (BiT). Built my foundation in algorithms, systems, and
              databases while spending nights shipping real web applications and
              SaaS experiments outside the classroom.
            </p>
          </li>

          <li className="timeline-item">
            <p className="timeline-period">Internship — Allyah Software</p>
            <h2 className="timeline-role">Full-Stack Developer Intern</h2>
            <p>
              Built <strong>Sabi</strong>, a multi-feature full-stack car rental
              management platform built with <code>Next.js</code>—covering fleet
              scheduling, customer bookings, and day-to-day rental operations in a
              real production environment.
            </p>
          </li>

          <li className="timeline-item">
            <p className="timeline-period">Ongoing — Independent SaaS &amp; Product</p>
            <h2 className="timeline-role">Builder &amp; Full-Stack Engineer</h2>
            <p>
              Designed and shipped twelve public products across Ethiopian B2B/B2C
              operations (<em>Das Kiray</em>, <em>realest</em>, <em>EUEE Prep</em>,{" "}
              <em>Shelf Wars</em>), developer sandboxes (<em>pgArena</em>), AI tools (
              <em>Shifted</em>, <em>VoiceFlow</em>), and multiplayer worlds (
              <em>NURO</em>)—with <em>Buna</em> (proposal writer) and new{" "}
              <code>Spring Boot</code> backend systems next in the queue.
            </p>
          </li>
        </ol>

        <h2>Core Stack</h2>
        <ul className="stack-tags" aria-label="Core engineering technologies">
          {[
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "Express",
            "Spring Boot",
            "PostgreSQL",
            "Prisma",
            "Redis",
            "Socket.IO",
          ].map((tech) => (
            <li key={tech}>
              <code>{tech}</code>
            </li>
          ))}
        </ul>

        <footer className="page-colophon">
          <Link href="/contact">Next: ፬ Contact →</Link>
          <span className="geez-num">{toGeezNumber(2019)}</span>
        </footer>
      </main>
    </div>
  );
}
