import Link from "next/link";
import { redirect } from "next/navigation";

import { auth } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/sign-in");
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <Link className="underline" href="/">
          Home
        </Link>
      </div>

      <div className="rounded-xl border border-black/[.08] p-4 dark:border-white/[.145]">
        <div className="text-sm text-zinc-600 dark:text-zinc-400">Signed in as</div>
        <div className="mt-1 font-medium">
          {session.user.name || session.user.email}
        </div>
      </div>

      <div className="text-sm text-zinc-600 dark:text-zinc-400">
        If you can see this page, NextAuth + middleware are working.
      </div>
    </div>
  );
}