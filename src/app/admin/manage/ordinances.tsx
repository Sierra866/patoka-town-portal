"use client";

import { FormEvent, useEffect, useState } from "react";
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

export default function ManageOrdinances() {
  const [items, setItems] = useState<Ordinance[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  /** FORM STATE (shared between Add & Edit mode) */
  const [title, setTitle] = useState("");
  const [number, setNumber] = useState("");
  const [summary, setSummary] = useState("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [dateEnacted, setDateEnacted] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  /** TRACK EDIT MODE */
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const [{ data: ords }, { data: cats }] = await Promise.all([
        supabase.from("ordinances").select("*").order("date_enacted", {
          ascending: false,
        }),
        supabase.from("categories").select("*"),
      ]);

      setItems(ords ?? []);
      setCategories(cats ?? []);
      setLoading(false);
    })();
  }, []);

  /** Helper: Reset form values */
  const clearForm = () => {
    setTitle("");
    setNumber("");
    setSummary("");
    setCategoryId("");
    setDateEnacted("");
    setFile(null);
    setEditingId(null);
  };

  /** Save brand new */
  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setSaving(true);

    let filePath: string | null = null;

    if (file) {
      const filename = `${Date.now()}-${file.name}`;
      const upload = await supabase.storage
        .from("ordinances")
        .upload(filename, file);

      if (upload.error) {
        alert("Upload failed");
        setSaving(false);
        return;
      }

      filePath = supabase.storage.from("ordinances").getPublicUrl(filename)
        .data.publicUrl;
    }

    const insert = await supabase
      .from("ordinances")
      .insert([
        {
          title,
          ordinance_number: number || null,
          summary,
          category_id: categoryId || null,
          date_enacted: dateEnacted || null,
          file_path: filePath,
        },
      ])
      .select()
      .single();

    if (insert.error) {
      alert("Failed to add ordinance.");
      setSaving(false);
      return;
    }

    setItems([insert.data as Ordinance, ...items]);
    clearForm();
    setSaving(false);
  }

  /** Populate edit mode */
  function beginEdit(ordinance: Ordinance) {
    setEditingId(ordinance.id);
    setTitle(ordinance.title);
    setNumber(ordinance.ordinance_number ?? "");
    setSummary(ordinance.summary ?? "");
    setCategoryId(ordinance.category_id ?? "");
    setDateEnacted(ordinance.date_enacted ?? "");
    setFile(null);
  }

  /** Update existing record */
  async function handleSaveEdit(e: FormEvent) {
    e.preventDefault();
    if (!editingId) return;

    setSaving(true);

    let filePath = items.find((o) => o.id === editingId)?.file_path ?? null;

    if (file) {
      const filename = `${Date.now()}-${file.name}`;

      const upload = await supabase.storage
        .from("ordinances")
        .upload(filename, file, {
          upsert: true,
        });

      if (upload.error) {
        alert("File upload failed.");
        setSaving(false);
        return;
      }

      filePath = supabase.storage.from("ordinances").getPublicUrl(filename)
        .data.publicUrl;
    }

    const update = await supabase
      .from("ordinances")
      .update({
        title,
        ordinance_number: number || null,
        summary,
        category_id: categoryId || null,
        date_enacted: dateEnacted || null,
        file_path: filePath,
      })
      .eq("id", editingId)
      .select()
      .single();

    if (update.error) {
      alert("Failed to update record.");
      setSaving(false);
      return;
    }

    setItems(items.map((o) => (o.id === editingId ? update.data : o)));
    clearForm();
    setSaving(false);
  }

  /** Delete record */
  async function handleDelete(id: string) {
    if (!confirm("Delete permanently?")) return;

    const del = await supabase.from("ordinances").delete().eq("id", id);

    if (del.error) {
      alert("Delete failed.");
      return;
    }

    setItems(items.filter((o) => o.id !== id));

    if (editingId === id) {
      clearForm();
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="space-y-6">

      {/* FORM (Add or Edit Mode) */}
      <form
        onSubmit={editingId ? handleSaveEdit : handleCreate}
        className="grid gap-3 md:grid-cols-2 bg-white shadow p-4 border rounded-lg"
      >
        <h2 className="md:col-span-2 text-md font-bold">
          {editingId ? "Edit Ordinance" : "Add New Ordinance"}
        </h2>

        <div className="md:col-span-2">
          <label className="text-xs font-medium block mb-1">Title</label>
          <input
            className="w-full border rounded px-2 py-1 text-sm"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-xs font-medium block mb-1">Number</label>
          <input
            className="w-full border rounded px-2 py-1 text-sm"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs font-medium block mb-1">Date Enacted</label>
          <input
            type="date"
            className="w-full border rounded px-2 py-1 text-sm"
            value={dateEnacted}
            onChange={(e) => setDateEnacted(e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs font-medium block mb-1">Category</label>
          <select
            className="w-full border rounded px-2 py-1 text-sm"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">(None)</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="text-xs font-medium block mb-1">Summary</label>
          <textarea
            className="w-full border rounded px-2 py-1 text-sm"
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs font-medium block mb-1">
            PDF File (optional – leave blank to keep existing)
          </label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </div>

        <div className="md:col-span-2 flex justify-end gap-3">
          {editingId && (
            <button
              type="button"
              onClick={clearForm}
              className="px-4 py-2 text-xs border rounded hover:bg-gray-100"
            >
              Cancel Edit
            </button>
          )}

          <button
            disabled={saving}
            type="submit"
            className="bg-blue-700 text-white text-xs px-4 py-2 rounded hover:bg-blue-800 disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Save Changes" : "Add Ordinance"}
          </button>
        </div>
      </form>

      {/* LIST */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Existing Ordinances</h3>
        <ul className="space-y-2 max-h-64 overflow-auto">
          {items.map((o) => (
            <li
              key={o.id}
              className="flex justify-between items-center bg-gray-50 border rounded px-3 py-2 text-sm"
            >
              <div>
                <p className="font-medium">{o.title}</p>
                {o.ordinance_number && (
                  <p className="text-xs text-gray-500">
                    #{o.ordinance_number}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => beginEdit(o)}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(o.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>

            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
