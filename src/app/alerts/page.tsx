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

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("alerts")
        .select("*")
        .order("date", { ascending: false });

      setItems((data as Alert[]) ?? []);
    })();
  }, []);

  return (
    <main className="page">
      <h1 className="page-title">Alerts & Public Notices</h1>

      {items.length === 0 ? (
        <p className="text-muted">No active alerts.</p>
      ) : (
        <div className="stack-block">
          {items.map((a) => (
            <div key={a.id} className="card alert-item">
              <h3 className="alert-title">{a.title}</h3>

              <p className="alert-date">
                {new Date(a.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>

              <p className="alert-body">{a.content}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
