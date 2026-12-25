import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { isAdminAuthenticated } from "@/lib/auth";
import { toGeezNumber } from "@/lib/geez";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const authenticated = await isAdminAuthenticated();
  if (authenticated) {
    redirect("/admin");
  }

  return (
    <div className="app-frame cover-shell">
      <div className="top-utility-bar">
        <Link href="/" className="back-index-link">
          <span aria-hidden="true">←</span> Cover
        </Link>
        <ThemeToggle />
      </div>

      <header className="header-main chapter-header">
        <p className="chapter geez-num">{toGeezNumber(2019)}</p>
        <h1 className="page-display-title">Admin Desk</h1>
        <p className="chapter-subtitle">
          Sign in to add, edit, or reorder portfolio projects.
        </p>
        <hr className="chapter-rule" />
      </header>

      <main id="content">
        <AdminLoginForm />
      </main>
    </div>
  );
}
