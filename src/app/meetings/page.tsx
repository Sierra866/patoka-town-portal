"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Meeting = {
  id: string;
  date: string;
  file_path: string | null;
};

function convertYoutube(url: string) {
  const reg = /(?:v=|youtu\.be\/)([a-zA-Z0-9_-]+)/;
  const match = url.match(reg);
  return match ? `https://www.youtube.com/embed/${match[1]}` : "";
}

export default function MeetingsPage() {
  const [items, setItems] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("meetings")
        .select("*")
        .order("date", { ascending: sortOrder === "asc" });

      setItems((data as Meeting[]) ?? []);
      setLoading(false);
    })();
  }, [sortOrder]);

  const sortedItems =
    [...items]?.sort((a, b) =>
      sortOrder === "asc"
        ? new Date(a.date).getTime() - new Date(b.date).getTime()
        : new Date(b.date).getTime() - new Date(a.date).getTime()
    ) ?? [];

  return (
    <div className="space-y-10">
      {/* PAGE TITLE */}
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Council Meetings
        </h1>
        <p className="text-gray-600 text-sm max-w-xl">
          Access official meeting recordings, livestreams, links, and dates.
        </p>
      </header>

      {/* SORT SECTION */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-3">
        <h2 className="text-sm font-semibold tracking-wide text-gray-700">
          Sort Meetings
        </h2>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
          className="border rounded-lg px-3 py-2 text-sm max-w-xs"
        >
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>

      {/* RESULTS */}
      {loading ? (
        <p className="text-center text-gray-500 py-10">Loading meetings…</p>
      ) : sortedItems.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No meetings found.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-2">
          {sortedItems.map((m) => {
            const isYouTube =
              m.file_path?.includes("youtu.be") ||
              m.file_path?.includes("youtube.com");

            return (
              <div
                key={m.id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-4 hover:shadow-md transition"
              >
                {/* DATE HEADER */}
                <div>
                  <p className="font-semibold text-gray-900 text-lg">
                    {new Date(m.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>

                {/* MEDIA/FILE AREA */}
                {isYouTube ? (
                  <div className="w-full mx-auto">
                    <iframe
                      src={convertYoutube(m.file_path!)}
                      className="w-full aspect-video rounded-lg border border-gray-200"
                      allowFullScreen
                    />
                  </div>
                ) : m.file_path ? (
                  <a
                    href={m.file_path}
                    target="_blank"
                    className="text-sm font-medium text-blue-700 underline underline-offset-2 hover:text-blue-900"
                  >
                    Open Meeting File →
                  </a>
                ) : (
                  <p className="text-xs text-gray-500 italic">
                    No file or video available
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
