"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabaseClient";

type Ordinance = {
  id: string;
  title: string;
  ordinance_number: string | null;
  summary: string | null;
  file_path: string | null;
  date_enacted: string | null;
  category_id: string | null;
};

type Category = {
  id: string;
  name: string;
};

export default function OrdinancesPage() {
  const [items, setItems] = useState<Ordinance[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [keyword, setKeyword] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [loading, setLoading] = useState(true);

  /** MAIN FILTERABLE QUERY */
  const fetchData = useCallback(async () => {
    setLoading(true);

    let query = supabase
      .from("ordinances")
      .select("*")
      .order("date_enacted", { ascending: sortOrder === "asc" });

    if (selectedCategory) {
      query = query.eq("category_id", selectedCategory);
    }

    if (keyword.trim()) {
      query = query.ilike("title", `%${keyword}%`);
    }

    const { data } = await query;
    setItems((data as Ordinance[]) ?? []);
    setLoading(false);
  }, [selectedCategory, keyword, sortOrder]);

  /** Load categories ONCE */
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("categories").select("*");
      setCategories((data as Category[]) ?? []);
    })();
  }, []);

  /** Load ordinances whenever filters change */
useEffect(() => {
  let isMounted = true;

  const load = async () => {
    await fetchData();
    if (!isMounted) return;
  };

  load();

  return () => {
    isMounted = false;
  };
}, [fetchData]);

  return (
    <div className="space-y-10">
      {/* PAGE HEADER */}
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Ordinances Archive
        </h1>
        <p className="text-gray-600 text-sm max-w-xl">
          Browse officially adopted town ordinances. Use filters to narrow results.
        </p>
      </header>

      {/* FILTER BAR */}
      <div className="bg-white shadow-sm border border-gray-200 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-semibold tracking-wide text-gray-700">
          Filters
        </h2>

        <div className="flex flex-col md:flex-row gap-4">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm w-full md:w-56"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
            className="border rounded-lg px-3 py-2 text-sm w-full md:w-48"
          >
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>

          <input
            placeholder="Search by title…"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm flex-1"
          />
        </div>
      </div>

      {/* RESULTS */}
      {loading ? (
        <p className="text-center p-8 text-gray-500">Loading ordinances…</p>
      ) : items.length === 0 ? (
        <p className="text-center p-8 text-gray-500">
          No matching ordinances found.
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((o) => (
            <div
              key={o.id}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-1">
                  <p className="text-lg font-semibold text-gray-900">{o.title}</p>

                  {o.ordinance_number && (
                    <p className="text-xs text-gray-500">
                      Ordinance #{o.ordinance_number}
                    </p>
                  )}

                  {o.date_enacted && (
                    <p className="text-xs text-gray-400">
                      Enacted:{" "}
                      {new Date(o.date_enacted).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  )}

                  {o.summary && (
                    <p className="text-sm text-gray-700 pt-2 max-w-2xl leading-relaxed">
                      {o.summary}
                    </p>
                  )}
                </div>

                {o.file_path && (
                  <a
                    href={o.file_path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline underline-offset-2 font-medium text-blue-700 hover:text-blue-900"
                  >
                    View PDF →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
