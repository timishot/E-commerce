"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBasket } from "@/lib/shop";

export default function Header() {
  const path = usePathname();
  const count = Object.values(useBasket()).reduce((sum, n) => sum + n, 0);
  const links = [
    { href: "/shop", label: "Shop" },
    { href: "/match", label: "Match" },
    { href: "/journal", label: "Journal" },
    { href: "/basket", label: "Basket", count },
  ];
  return (
    <header className="header">
      <Link className="brand" href="/">Cara</Link>
      <nav aria-label="Main">
        {links.map(({ href, label, count }) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : path.startsWith(href) ? "true" : undefined}>
            {label}
            {!!count && (
              <span className="count" key={count}>
                <span className="sr-only">, </span>
                {count}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </header>
  );
}
