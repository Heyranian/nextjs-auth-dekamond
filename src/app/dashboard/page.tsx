"use client"
import { redirect } from "next/navigation";
import { getUserFromStorage } from "@/lib/utils";
import { Dashboard } from "@/components/Dashboard";
import { User } from "@/lib/types";

// export const metadata = {
//   title: "Dashboard | Auth Demo",
// };

export default function DashboardPage() {
  let user: User | null = null;
  if (typeof window === "undefined") {
    // Server-side: can't access localStorage, rely on client-side check
  } else {
    user = getUserFromStorage();
  }

  if (!user) {
    console.log("No user found, redirecting to login",user);

    redirect("/login");
  }

  return <Dashboard user={user} />;
}