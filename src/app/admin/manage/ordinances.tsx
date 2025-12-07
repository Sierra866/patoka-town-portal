"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Alert = {
  id: string;
  title: string;
  content: string;
  date: string;
};

export default function AlertsPage() {
  const [items, setItems] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("alerts")
        .select("*")
        .order("date", { ascending: false });

      setItems((data as Alert[]) ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Town Alerts
        </h1>
        <p className="text-gray-600 text-sm max-w-xl">
          Latest announcements, advisories, notices, and community messaging.
        </p>
      </header>

      {loading ? (
        <p className="text-center text-gray-500 py-10">Loading alerts…</p>
      ) : items.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No alerts at this time.</p>
      ) : (
        <div className="space-y-6">
          {items.map((a) => (
            <div
              key={a.id}
              className="bg-white border border-amber-300 rounded-xl shadow-sm p-6 hover:shadow-md transition border-l-8 border-l-amber-500"
            >
              <h3 className="font-semibold text-gray-900 text-lg">
                {a.title}
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                {new Date(a.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>

              <p className="text-sm text-gray-800 mt-3 whitespace-pre-line leading-relaxed">
                {a.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
