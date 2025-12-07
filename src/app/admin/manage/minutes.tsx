"use client";

import { FormEvent, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Minutes = {
  id: string;
  minutes_date: string;
  file_path: string | null;
};

export default function ManageMinutes() {
  const [items, setItems] = useState<Minutes[]>([]);
  const [date, setDate] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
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

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setSaving(true);

    let filePath: string | null = null;
    if (file) {
      const filename = `${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from ("minutes")
        .upload(filename, file);
      if (uploadError) {
        alert("Minutes upload failed");
        setSaving(false);
        return;
      }
      const { data } = supabase.storage
        .from("minutes")
        .getPublicUrl(filename);
      filePath = data.publicUrl;
    }

    const { error } = await supabase.from("minutes").insert([
      {
        minutes_date: date || null,
        file_path: filePath,
      },
    ]);
    if (error) {
      alert("Failed to save minutes");
      setSaving(false);
      return;
    }

    const { data } = await supabase
      .from("minutes")
      .select("*")
      .order("minutes_date", { ascending: false });
    setItems((data as Minutes[]) ?? []);
    setDate("");
    setFile(null);
    setSaving(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete these minutes?")) return;
    await supabase.from("minutes").delete().eq("id", id);
    setItems((prev) => prev.filter((m) => m.id !== id));
  }

  if (loading) return <p className="text-sm text-gray-500">Loading...</p>;

  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-200 space-y-4">
      <form onSubmit={handleCreate} className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="text-xs font-medium block mb-1">
            Minutes Date
          </label>
          <input
            type="date"
            className="w-full border rounded px-2 py-1 text-sm"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs font-medium block mb-1">
            Minutes PDF (optional)
          </label>
          <input
            type="file"
            accept="application/pdf"
            className="w-full text-xs"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </div>

        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-700 text-white text-xs px-4 py-2 rounded hover:bg-blue-800 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Add Minutes"}
          </button>
        </div>
      </form>

      <div className="border-t pt-3">
        <h3 className="text-sm font-semibold mb-2">Existing minutes</h3>
        {items.length === 0 && (
          <p className="text-xs text-gray-500">No minutes yet.</p>
        )}
        <ul className="space-y-2 max-h-64 overflow-auto">
          {items.map((m) => (
            <li
              key={m.id}
              className="flex justify-between items-center text-xs bg-gray-50 border rounded px-2 py-1"
            >
              <div>
                <p className="font-medium">
                  {new Date(m.minutes_date).toLocaleDateString("en-US")}
                </p>
              </div>
              <button
                onClick={() => handleDelete(m.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
