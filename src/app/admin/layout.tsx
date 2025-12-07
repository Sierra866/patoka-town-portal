"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Overview", href: "/admin/dashboard" },
  { label: "Ordinances", href: "/admin/dashboard#ordinances" },
  { label: "Meetings", href: "/admin/dashboard#meetings" },
  { label: "Minutes", href: "/admin/dashboard#minutes" },
  { label: "Alerts", href: "/admin/dashboard#alerts" },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-gray-100">
     
      <aside
        className=" hidden md:flex w-64 flex-col bg-white/90 backdrop-blur-xl border-r border-gray-200 shadow-xl py-8 px-5 animate-fadeIn">
        <div className="mb-10">
          <h2 className="text-xl font-bold tracking-tight bg-linear-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
            Admin Portal
          </h2>
          <p className="text-xs text-gray-500 mt-1">Town of Patoka</p>
        </div>

        <nav className="space-y-1 text-sm">
          {navItems.map((item) => {
            const active = pathname === "/admin/dashboard" 
              && item.href === "/admin/dashboard" 
              ? true 
              : false;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  block w-full rounded-md px-3 py-2 font-medium transition
                  ${
                    active
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }
                `}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 text-xs text-gray-500 border-t border-gray-200">
          <Link
            href="/"
            className="hover:text-blue-700 transition font-medium"
          >
            ← Back to public site
          </Link>
        </div>
      </aside>

      
      <header
        className="md:hidden fixed top-0 left-0 right-0 z-10 bg-white border-b border-gray-200 shadow-sm py-3 px-6 flex justify-between items-center">
        <p className="font-semibold text-gray-900 text-sm tracking-tight">
          Admin Portal
        </p>

        <Link
          href="/"
          className="text-blue-600 text-xs font-medium"
        >
          Exit
        </Link>
      </header>

      <main className="flex-1 px-4 md:px-10 py-8 md:py-16 max-w-7xl mx-auto w-full">
       
        <div className="md:hidden h-10"></div>
        {children}
      </main>
    </div>
  );
}
