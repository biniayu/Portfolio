import type { Metadata } from "next";
import Link from "next/link";
import { ChapterHeader } from "@/components/ChapterHeader";
import { toGeezNumber } from "@/lib/geez";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Biniam Ayenew thinks about software, design taste, product building, and full-stack engineering.",
};

export default function AboutPage() {
  return (
    <div className="app-frame">
      <ChapterHeader
        geezNumber={toGeezNumber(1)}
        title="About"
        subtitle="Product thinking, design taste, and software that refuses to feel generic."
      />

      <main id="content" className="editorial-content">
        <p className="drop-cap">
          Most software and portfolios on the internet today look the same because
          they were built without taste—hollow AI templates, recycled gradient
          cards, and dashboards nobody actually enjoys opening. I build because I
          care about the difference between software that merely renders and software
          that has a point of view.
        </p>

        <p>
          I’m Biniam Ayenew, a full-stack engineer and Computer Science graduate from{" "}
          <strong>Bahir Dar University (BiT)</strong>. Before I write code, I try to
          understand the business mechanics behind the screen: who is paying, what
          friction is costing them time or money, and how the product actually
          reaches people.
        </p>

        <blockquote>
          Code is only half the product. Distribution, clear copy, and sharp visual
          decisions are what turn a repository into something people actually use.
        </blockquote>

        <p>
          Outside shipping code, I study marketing, content creation, and founder
          playbooks—I’ve watched virtually every episode of <em>Starter Story</em>.
          Seeing how real founders turn narrow, unglamorous niches into profitable
          software is why my own projects lean toward concrete problems: Grade 12
          exam prep, event-equipment rental ops, real-estate broker coordination, and
          car-rental systems.
        </p>

        <h2>How I Build</h2>

        <p>
          On the frontend I work primarily with <code>React</code>,{" "}
          <code>Next.js</code>, and <code>Tailwind CSS</code>, keeping layouts
          intentional and fast. On the backend I build with <code>Node.js</code>,{" "}
          <code>Express</code>, <code>PostgreSQL</code>, <code>Prisma</code>, and{" "}
          <code>Spring Boot</code>.
        </p>

        <p>
          I’m currently open to <strong>full-time engineering roles</strong> and{" "}
          <strong>freelance SaaS or MVP builds</strong> where product judgment and
          clean execution both matter. If you’re building something worth caring
          about, <Link href="/contact">write me</Link>.
        </p>

        <footer className="page-colophon">
          <Link href="/projects">Next: ፪ Projects →</Link>
          <span className="geez-num">{toGeezNumber(2019)}</span>
        </footer>
      </main>
    </div>
  );
}
