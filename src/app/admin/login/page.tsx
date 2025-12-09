"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

/* ----------------------------------------------
   Admin Login Page
---------------------------------------------- */
export default function AdminLoginPage() {
  const router = useRouter();

  /* ----------------------------------------------
     Form State
  ---------------------------------------------- */
  const [email, setEmail] = useState("admin@city.gov");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ----------------------------------------------
     Handle Login
  ---------------------------------------------- */
  async function handleLogin(e: FormEvent) {
    e.preventDefault();

    setError(null);
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error || !data.user) {
      setError(error?.message ?? "Login failed.");
      return;
    }

    router.push("/admin/dashboard");
  }

  /* ----------------------------------------------
     UI
  ---------------------------------------------- */
  return (
    <div className="min-h-[80vh] flex justify-center items-center px-4">
      <div className="bg-white border border-gray-200 shadow-xl shadow-gray-200/40 rounded-2xl p-8 w-full max-w-md space-y-8">

        {/* Title Block */}
        <header className="space-y-2 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
          <p className="text-sm text-gray-500">
            Enter your authorized credentials.
          </p>
        </header>

        <form className="space-y-5" onSubmit={handleLogin}>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          {/* Email Input */}
          <FormField
            label="Email"
            type="email"
            value={email}
            required
            autoComplete="email"
            onChange={(val) => setEmail(val)}
          />

          {/* Password Input */}
          <FormField
            label="Password"
            type="password"
            value={password}
            required
            autoComplete="current-password"
            onChange={(val) => setPassword(val)}
          />

          <button
            disabled={loading}
            type="submit"
            className="w-full rounded-lg py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Login"}
          </button>
        </form>

        <div className="text-center space-y-2">

          <button
            onClick={() => router.push("/admin/reset")}
            className="text-sm text-blue-500 hover:underline"
          >
            Forgot your password?
          </button>

          <p className="text-xs text-gray-400">
            Town-authorized users only.
          </p>

        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------
   Abstracted Form Field Component
---------------------------------------------- */
function FormField({
  label,
  type,
  value,
  required,
  autoComplete,
  onChange,
}: {
  label: string;
  type: string;
  value: string;
  required?: boolean;
  autoComplete?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-gray-600">{label}</label>

      <input
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded-lg px-3 py-2 text-sm mt-0.5 focus:ring focus:ring-blue-300 outline-none"
      />
    </div>
  );
}
