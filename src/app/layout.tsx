import type { Metadata } from "next";
import localFont from "next/font/local";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import "./globals.css";

const rubikDistressed = localFont({
  src: "./fonts/rubik-distressed-400.woff2",
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const newsreader = localFont({
  src: [
    {
      path: "./fonts/newsreader-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/newsreader-italic.woff2",
      weight: "400 600",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const notoSerifEthiopic = localFont({
  src: [
    {
      path: "./fonts/noto-serif-ethiopic-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/noto-serif-ethiopic-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-ethiopic",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-400.woff2",
  weight: "400",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Biniam Ayenew — Full-Stack Engineer",
    template: "%s | Biniam Ayenew",
  },
  description:
    "Biniam Ayenew is a full-stack engineer and product builder crafting SaaS products with React, Next.js, Tailwind CSS, Node.js, and Spring Boot.",
};

const COLOR_SCHEME_INIT_SCRIPT = `
  try {
    var saved = localStorage.getItem("user-color-scheme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-user-color-scheme", saved);
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${rubikDistressed.variable} ${newsreader.variable} ${notoSerifEthiopic.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }} />
      </head>
      <body>
        <KeyboardShortcuts />
        {children}
      </body>
    </html>
  );
}
