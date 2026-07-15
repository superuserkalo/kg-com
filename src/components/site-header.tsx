"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary">
        {navItems.map((item, index) => {
          const isActive =
            item.href === "/"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <span className="site-nav-item" key={item.href}>
              {index > 0 && <span className="site-nav-separator">/</span>}
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className="site-nav-link"
              >
                {item.label}
              </Link>
            </span>
          );
        })}
      </nav>
      <ThemeToggle />
    </header>
  );
}
