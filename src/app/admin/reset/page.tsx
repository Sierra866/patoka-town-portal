"use client";

import { useState, FormEvent } from "react";
import { supabase } from "@/lib/supabaseClient";

/* ----------------------------------------------
   Password Reset Request Page
---------------------------------------------- */
export default function ResetRequestPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ----------------------------------------------
     Handle Reset Request
  ---------------------------------------------- */
  async function handleReset(e: FormEvent) {
    e.preventDefault();

    if (!email.trim()) return; // guard

    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/admin/reset-password`,
    });

    setLoading(false);

    if (!error) {
      setSent(true);
    } else {
      alert(`Error sending reset email: ${error.message}`);
    }
  }

  /* ----------------------------------------------
     UI
  ---------------------------------------------- */
  return (
    <div className="flex justify-center items-start mt-24 px-4">
      <div className="bg-white border border-gray-200 shadow-xl shadow-gray-200/40 rounded-2xl p-8 max-w-md w-full space-y-6">

        {/* Title Block */}
        <header className="space-y-1 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
          <p className="text-sm text-gray-500">
            A reset link will be sent to the email you provide.
          </p>
        </header>

        {!sent ? (
          <form onSubmit={handleReset} className="space-y-5">

            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Email</label>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:ring focus:ring-blue-300 outline-none"
              />
            </div>

            <button
              disabled={loading}
              className="w-full rounded-lg py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        ) : (
          <div className="text-center space-y-2">
            <p className="text-green-600 font-medium">
              Reset link sent successfully!
            </p>
            <p className="text-sm text-gray-500">
              Please check your inbox for instructions.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
