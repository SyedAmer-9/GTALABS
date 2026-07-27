"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function NavLink({
  href,
  children,
  desktop,
}: {
  href: string;
  children: ReactNode;
  desktop?: boolean;
}) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(href + "/");

  const base = desktop
    ? "rounded-md px-3 py-2 font-display text-sm uppercase tracking-wider transition"
    : "rounded px-2 py-1 font-display text-xs uppercase";

  const activeClass = desktop
    ? "text-neon-yellow bg-secondary"
    : "text-neon-yellow";
  const inactiveClass = desktop
    ? "text-muted-foreground hover:bg-secondary hover:text-foreground"
    : "text-muted-foreground";

  return (
    <Link href={href} className={`${base} ${isActive ? activeClass : inactiveClass}`}>
      {children}
    </Link>
  );
}
