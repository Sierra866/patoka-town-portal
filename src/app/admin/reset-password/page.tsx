"use client";

import { useState, FormEvent } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

/* ----------------------------------------------
   Password Reset Form
---------------------------------------------- */
export default function PasswordResetForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const passwordsMatch = password === confirm && password.length >= 6;

  /* ----------------------------------------------
     Submit Handler
  ---------------------------------------------- */
  async function handlePasswordUpdate(e: FormEvent) {
    e.preventDefault();
    if (!passwordsMatch) return;

    const { error } = await supabase.auth.updateUser({ password });

    if (!error) {
      setSuccess(true);
      setTimeout(() => router.push("/admin/login"), 2000);
    } else {
      alert("Password update failed.");
    }
  }

  /* ----------------------------------------------
     UI
  ---------------------------------------------- */
  return (
    <div className="flex justify-center items-start mt-24 px-4">
      <div className="bg-white border border-gray-200 shadow-xl shadow-gray-200/40 rounded-2xl p-8 max-w-md w-full space-y-8">

        {/* Header */}
        <header className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">Create New Password</h1>
          {!success && (
            <p className="text-sm text-gray-500">
              Enter and confirm your new password.
            </p>
          )}
        </header>

        {!success ? (
          <form className="space-y-6" onSubmit={handlePasswordUpdate}>

            {/* Password Field */}
            <PasswordInput
              label="New Password"
              value={password}
              show={showPassword}
              onToggle={() => setShowPassword(!showPassword)}
              onChange={(val) => setPassword(val)}
            />

            {/* Confirm Password Field */}
            <PasswordInput
              label="Confirm Password"
              value={confirm}
              show={showPassword}
              onToggle={() => setShowPassword(!showPassword)}
              onChange={(val) => setConfirm(val)}
            />

            {/* Validation Message */}
            {!passwordsMatch && confirm.length > 0 && (
              <p className="text-sm text-center text-red-500">
                Passwords must match and be at least 6 characters.
              </p>
            )}

            {/* Submit Button */}
            <button
              disabled={!passwordsMatch}
              className={`w-full rounded-lg py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition ${
                !passwordsMatch ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              Update Password
            </button>
          </form>
        ) : (
          <p className="text-center text-green-600 font-medium">
            Password updated! Redirecting...
          </p>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------
   Reusable Password Input Component
---------------------------------------------- */
function PasswordInput({
  label,
  value,
  show,
  onChange,
  onToggle,
}: {
  label: string;
  value: string;
  show: boolean;
  onChange: (v: string) => void;
  onToggle: () => void;
}) {
  return (
    <div className="space-y-1 relative">
      <label className="text-xs font-medium text-gray-600">{label}</label>

      <input
        type={show ? "text" : "password"}
        required
        minLength={6}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
        className="w-full border rounded-lg px-3 py-2 text-sm focus:ring focus:ring-blue-300 outline-none"
      />

      <button
        type="button"
        onClick={onToggle}
        className="absolute right-3 top-8 text-xs text-blue-500 hover:text-blue-600"
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}
