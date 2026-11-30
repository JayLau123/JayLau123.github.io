import type { Metadata } from "next";
import { AmbientGeometry } from "./components/ambient-geometry";
import { HomepageAnimation } from "./components/homepage-animation";
import "./globals.css";
import "katex/dist/katex.min.css";

const themeScript = `
  (function () {
    try {
      var savedTheme = window.localStorage.getItem("theme");
      var theme = savedTheme === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch (error) {
      document.documentElement.dataset.theme = "light";
    }
  })();
`;

const menuPositionScript = `
  (() => {
    const key = "site-menu-position";
    const sections = ["/", "/blog", "/blog/", "/gallery", "/gallery/"];

    window.addEventListener("pageswap", ({ activation }) => {
      if (activation?.navigationType !== "push" || !activation.entry.url) return;
      const destination = new URL(activation.entry.url);
      if (destination.origin !== location.origin || destination.hash ||
          !sections.includes(destination.pathname)) return;
      const banner = document.querySelector(".homepage-animation");
      if (!banner) return;

      try {
        sessionStorage.setItem(key, JSON.stringify({
          from: location.href,
          to: destination.href,
          scrollTop: Math.min(window.scrollY, banner.offsetHeight),
        }));
      } catch {}
    });

    window.addEventListener("pagereveal", () => {
      const activation = window.navigation?.activation;
      if (activation?.navigationType !== "push") return;

      try {
        const saved = JSON.parse(sessionStorage.getItem(key) || "null");
        sessionStorage.removeItem(key);
        if (saved?.to === location.href && saved.from === activation.from?.url) {
          window.scrollTo(0, saved.scrollTop);
        }
      } catch {}
    });
  })();
`;

export const metadata: Metadata = {
  title: "Chuanyu Liu",
  description:
    "Academic website for Chuanyu Liu, a computational chemistry and AI for science researcher working on quantum chemistry, DFT, physics-informed machine learning, and photography.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Chuanyu Liu",
    description:
      "Computational chemistry, AI for science, quantum chemistry, DFT, physics-informed machine learning, and photography.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: menuPositionScript }} />
        <link rel="expect" href="#page-content" blocking="render" media="(prefers-reduced-motion: no-preference)" />
      </head>
      <body>
        <AmbientGeometry />
        <HomepageAnimation />
        {children}
      </body>
    </html>
  );
}
