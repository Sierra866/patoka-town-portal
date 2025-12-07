"use client";

import { FormEvent, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Meeting = {
  id: string;
  date: string;
  file_path: string | null;
};

export default function ManageMeetings() {
  const [items, setItems] = useState<Meeting[]>([]);
  const [date, setDate] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [youtubeUrl, setYoutubeUrl] = useState("");

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("meetings")
        .select("*")
        .order("date", { ascending: false });
      setItems((data as Meeting[]) ?? []);
      setLoading(false);
    })();
  }, []);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setSaving(true);

    let filePath: string | null = null;

    // If uploading a file (optional)
    if (file) {
      const filename = `${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("meeting-agendas")
        .upload(filename, file);

      if (uploadError) {
        alert("Agenda upload failed");
        setSaving(false);
        return;
      }

      const { data } = supabase.storage
        .from("meeting-agendas")
        .getPublicUrl(filename);

      filePath = data.publicUrl;
    }

    // Determine what to store
    const finalPath =
      youtubeUrl.trim() !== "" ? youtubeUrl.trim() : filePath;

    const { error } = await supabase.from("meetings").insert([
      {
        date: date || null,
        file_path: finalPath,
      },
    ]);

    if (error) {
      alert("Failed to save meeting");
      setSaving(false);
      return;
    }

    // Refresh list
    const { data } = await supabase
      .from("meetings")
      .select("*")
      .order("date", { ascending: false });

    setItems((data as Meeting[]) ?? []);
    setDate("");
    setFile(null);
    setYoutubeUrl("");
    setSaving(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this meeting?")) return;
    await supabase.from("meetings").delete().eq("id", id);
    setItems((prev) => prev.filter((m) => m.id !== id));
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-200 space-y-4">
      <form onSubmit={handleCreate} className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="text-xs font-medium block mb-1">
            Meeting Date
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
            YouTube Link (optional)
          </label>
          <input
            type="text"
            placeholder="https://youtu.be/example"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            className="w-full border rounded px-2 py-1 text-sm"
          />
        </div>

        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-700 text-white text-xs px-4 py-2 rounded hover:bg-blue-800 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Add Meeting"}
          </button>
        </div>
      </form>

      <div className="border-t pt-3">
        <h3 className="text-sm font-semibold mb-2">Existing meetings</h3>
        {items.length === 0 && (
          <p className="text-xs text-gray-500">No meetings yet.</p>
        )}
        <ul className="space-y-2 max-h-64 overflow-auto">
          {items.map((m) => (
            <li
              key={m.id}
              className="flex justify-between items-center text-xs bg-gray-50 border rounded px-2 py-1"
            >
              <div>
                <p className="font-medium">
                  {new Date(m.date).toLocaleDateString("en-US")}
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
