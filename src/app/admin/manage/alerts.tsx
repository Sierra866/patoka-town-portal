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

  if (loading) return <p>Loading alerts...</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-amber-700">Town Alerts</h2>

      {items.length === 0 && (
        <p className="text-gray-500 text-sm">No alerts at this time.</p>
      )}

      <div className="space-y-4">
        {items.map((a) => (
          <div
            key={a.id}
            className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded"
          >
            <h3 className="font-semibold">{a.title}</h3>

            {/* NEW — formatted date display */}
            <p className="text-xs text-gray-500 mb-2">
              {new Date(a.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>

            <p className="text-sm text-gray-800 whitespace-pre-line">
              {a.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
