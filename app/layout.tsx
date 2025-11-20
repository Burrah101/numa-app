import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "NUMA",
  description: "Hope begins with one breath.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 flex flex-col min-h-screen">
        {/* Page content */}
        <div className="flex-1">{children}</div>

        {/* NUMA Navigation */}
        <nav className="w-full border-t border-slate-900 bg-slate-950/80 backdrop-blur py-3">
          <div className="mx-auto max-w-3xl flex items-center justify-around text-xs text-slate-400">
            <Link href="/home" className="hover:text-emerald-300 transition">
              Home
            </Link>

            <Link href="/reset" className="hover:text-cyan-300 transition">
              Reset
            </Link>

            <Link
              href="/journal"
              className="hover:text-emerald-300 transition"
            >
              Journal
            </Link>

            <Link href="/rooms" className="hover:text-cyan-300 transition">
              Rooms
            </Link>
          </div>
        </nav>
      </body>
    </html>
  );
}
