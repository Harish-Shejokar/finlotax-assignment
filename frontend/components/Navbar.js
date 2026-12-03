"use client";
// Top bar with the app name and links to the main pages.
// It is a client component because usePathname() (the current URL) only works in the browser.
// <Link> is Next.js's version of <a>: it changes pages without a full reload.
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/requests", label: "Requests" },
];

export default function Navbar() {
  const pathname = usePathname(); // e.g. "/requests/new"

  // "/" is active only on the home page. Other links are active on their sub-pages too.
  function isActive(href) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
            SR
          </span>
          <span className="text-lg font-semibold text-slate-800">Service Request Manager</span>
        </Link>

        <div className="flex gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2 text-sm font-medium ${
                isActive(link.href) ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
