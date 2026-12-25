import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

interface ChapterHeaderProps {
  geezNumber: string;
  title: string;
  subtitle?: string;
}

export function ChapterHeader({ geezNumber, title, subtitle }: ChapterHeaderProps) {
  return (
    <header className="header-main chapter-header">
      <div className="top-utility-bar">
        <Link href="/" className="back-index-link">
          <span aria-hidden="true">←</span> Index
        </Link>
        <ThemeToggle />
      </div>

      <p className="chapter geez-num" aria-label={`Chapter ${geezNumber}`}>
        {geezNumber}
      </p>
      <h1 className="page-display-title">{title}</h1>
      {subtitle ? <p className="chapter-subtitle">{subtitle}</p> : null}
      <hr className="chapter-rule" />
    </header>
  );
}
