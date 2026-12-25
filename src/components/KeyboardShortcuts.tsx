"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const SHORTCUT_ROUTES: Record<string, string> = {
  "0": "/",
  "1": "/about",
  "2": "/projects",
  "3": "/background",
  "4": "/contact",
};

export function KeyboardShortcuts() {
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const route = SHORTCUT_ROUTES[event.key];
      if (route) {
        router.push(route);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return null;
}
