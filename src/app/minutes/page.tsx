"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Minutes = {
  id: string;
  minutes_date: string;
  file_path: string | null;
};

export default function MinutesPage() {
  const [items, setItems] = useState<Minutes[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("minutes")
        .select("*")
        .order("minutes_date", { ascending: false });

      setItems((data as Minutes[]) ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="space-y-10">
      {/* PAGE HEADER */}
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Meeting Minutes
        </h1>
        <p className="text-gray-600 text-sm max-w-xl">
          Minutes are unofficial until formally adopted at a subsequent meeting.
        </p>
      </header>

      {loading ? (
        <p className="text-center text-gray-500 py-10">Loading minutes…</p>
      ) : items.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No minutes found.</p>
      ) : (
        <div className="space-y-6">
          {items.map((m) => (
            <div
              key={m.id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col md:flex-row justify-between gap-4 hover:shadow-md transition"
            >
              <p className="font-semibold text-gray-900 text-lg">
                {new Date(m.minutes_date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>

              {m.file_path ? (
                <a
                  href={m.file_path}
                  target="_blank"
                  className="text-sm text-blue-700 hover:text-blue-900 underline underline-offset-2"
                >
                  View Minutes →
                </a>
              ) : (
                <span className="text-xs text-gray-400 italic">
                  No document available
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
