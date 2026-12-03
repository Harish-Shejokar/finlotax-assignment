// The layout wraps EVERY page. Whatever we put here (like the Navbar) shows on all pages.
// "children" is the current page's content.
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Service Request Manager",
  description: "Manage client service requests",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Navbar reads the current URL (usePathname), so it must be inside Suspense.
            The fallback is an empty white bar shown for a split second. */}
        <Suspense fallback={<div className="h-14.25 border-b border-slate-200 bg-white" />}>
          <Navbar />
        </Suspense>
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
