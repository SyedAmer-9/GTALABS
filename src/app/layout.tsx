import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Providers } from "./providers";
import { NavLink } from "./NavLink";

export const metadata: Metadata = {
  title: "GTA-Labs",
  description: "Interactive Los Santos map, live streamers, guides, and vehicles for GTA fans.",
  authors: [{ name: "Los Santos Hub" }],
  openGraph: {
    title: "GTA-Labs",
    description: "Interactive Los Santos map, live streamers, guides, and vehicles for GTA fans.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GTA-Labs",
    description: "Interactive Los Santos map, live streamers, guides, and vehicles for GTA fans.",
  },
  icons: { icon: "/favicon.ico" },
};

const navLinks = [
  { href: "/map", label: "Map" },
  { href: "/streamers", label: "Streamers" },
  { href: "/guides", label: "Guides" },
  { href: "/vehicles", label: "Vehicles" },
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 min-w-0">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-gradient-to-br from-neon-pink to-neon-purple font-display text-lg font-bold text-black">
            LS
          </div>
          <span className="truncate font-display text-lg font-bold uppercase tracking-widest">
            Los Santos <span className="text-neon-yellow">Hub</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <NavLink key={l.href} href={l.href} desktop>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <nav className="flex items-center gap-1 md:hidden">
          {navLinks.map((l) => (
            <NavLink key={l.href} href={l.href}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-border/60 bg-background/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="font-display text-sm uppercase tracking-widest text-muted-foreground">
          © 2026 Los Santos Hub — Unofficial fan site
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <a href="#" className="hover:text-neon-pink">Twitter</a>
          <a href="#" className="hover:text-neon-pink">Discord</a>
          <a href="#" className="hover:text-neon-pink">YouTube</a>
          <a href="#" className="hover:text-neon-pink">Twitch</a>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
