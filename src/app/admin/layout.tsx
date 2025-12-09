"use client";

import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex-1 px-4 md:px-10 py-8 max-w-7xl mx-auto w-full">
      {children}
    </main>
  );
}
