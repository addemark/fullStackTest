"server-only";
import Link from "next/link";
import React from "react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Welcome to the Dashboard!
        </h1>
        <Link href="/dashboard/ssr">SSR Page</Link>
        <Link href="/dashboard/csr?location_id=1">CSR Page</Link>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          This is your dashboard where you can manage your data and view
          insights.
        </p>
      </main>
    </div>
  );
}
