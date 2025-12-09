"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

import ManageOrdinances from "../manage/ordinances";
import ManageMeetings from "../manage/meetings";
import ManageMinutes from "../manage/minutes";
import ManageAlerts from "../manage/alerts";

/* ----------------------------------------------
   Admin Dashboard Page
---------------------------------------------- */
export default function AdminDashboardPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");

  /* ----------------------------------------------
     Auth Check
  ---------------------------------------------- */
  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();

      if (!data?.user) {
        router.replace("/admin/login");
        return;
      }

      setEmail(data.user.email ?? "");
      setChecking(false);
    })();
  }, [router]);

  /* ----------------------------------------------
     Loading State
  ---------------------------------------------- */
  if (checking) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin h-10 w-10 rounded-full border-4 border-gray-200 border-t-blue-600"></div>
      </div>
    );
  }

  /* ----------------------------------------------
     Main UI
  ---------------------------------------------- */
  return (
    <div className="space-y-12">
      <DashboardHeader email={email} />

      <DashboardSection title="Ordinances">
        <ManageOrdinances />
      </DashboardSection>

      <DashboardSection title="Meetings">
        <ManageMeetings />
      </DashboardSection>

      <DashboardSection title="Minutes">
        <ManageMinutes />
      </DashboardSection>

      <DashboardSection title="Alerts">
        <ManageAlerts />
      </DashboardSection>
    </div>
  );
}

/* ----------------------------------------------
   Dashboard Header
---------------------------------------------- */
function DashboardHeader({ email }: { email: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 space-y-3">
      <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>

      <p className="text-sm text-gray-500">
        Logged in as: <span className="font-medium">{email}</span>
      </p>
    </div>
  );
}

/* ----------------------------------------------
   Section Wrapper
---------------------------------------------- */
function DashboardSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        {children}
      </div>
    </section>
  );
}
