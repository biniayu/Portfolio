"use client";

import { useEffect, useState } from "react";

type ColorScheme = "light" | "dark";

function resolveCurrentScheme(): ColorScheme {
  if (typeof document === "undefined") return "light";
  const explicit = document.documentElement.getAttribute("data-user-color-scheme");
  if (explicit === "dark" || explicit === "light") return explicit;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  const [scheme, setScheme] = useState<ColorScheme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setScheme(resolveCurrentScheme());
    setMounted(true);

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
      if (event.key.toLowerCase() === "m") {
        setScheme((prev) => {
          const next: ColorScheme = prev === "dark" ? "light" : "dark";
          document.documentElement.setAttribute("data-user-color-scheme", next);
          try {
            localStorage.setItem("user-color-scheme", next);
          } catch {
            // Ignore storage restriction
          }
          return next;
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleScheme() {
    const current = resolveCurrentScheme();
    const next: ColorScheme = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-user-color-scheme", next);
    try {
      localStorage.setItem("user-color-scheme", next);
    } catch {
      // Ignore storage restriction
    }
    setScheme(next);
  }

  const label = mounted
    ? scheme === "dark"
      ? "Switch to light mode"
      : "Switch to dark mode"
    : "Toggle color mode";

  return (
    <button
      type="button"
      onClick={toggleScheme}
      className="toggle-button"
      aria-label={label}
      title={`${label} (Shortcut: M)`}
    >
      <span className="toggle-icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="24" height="24">
          <g id="moon">
            <path
              d="M9,2.9c-2,0-3.8,.8-5.2,2.2,.7-.3,1.4-.5,2.1-.5,3,.1,5.3,2.7,5.2,5.6-.1,2.9-2.4,5.1-5.2,5.2-.7,0-1.5-.2-2.1-.5,2.8,2.9,7.3,2.9,10.1,.2s3-7.3,.3-10.1c-1.4-1.3-3.3-2.2-5.2-2.1h0Z"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.2"
            />
          </g>
          <g id="sun">
            <circle
              cx="10"
              cy="9.96"
              r="4.1"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.2"
            />
            <line x1="10" y1="1.56" x2="10" y2="3.46" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
            <line x1="10" y1="16.46" x2="10" y2="18.36" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
            <line x1="18.4" y1="9.96" x2="16.5" y2="9.96" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
            <line x1="3.5" y1="9.96" x2="1.6" y2="9.96" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
            <line x1="15.9" y1="15.86" x2="14.6" y2="14.56" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
            <line x1="5.4" y1="5.36" x2="4.1" y2="4.06" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
            <line x1="15.9" y1="4.06" x2="14.6" y2="5.36" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
            <line x1="5.4" y1="14.56" x2="4.1" y2="15.86" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
          </g>
        </svg>
      </span>
      <span className="visually-hidden">{label}</span>
    </button>
  );
}
