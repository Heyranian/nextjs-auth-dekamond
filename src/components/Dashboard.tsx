"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getUserFromStorage, clearUserFromStorage } from "@/lib/utils";
import { User } from "@/lib/types";

interface DashboardProps {
  user: User;
}

export function Dashboard({ user }: DashboardProps) {
  const router = useRouter();

  useEffect(() => {
    if (!getUserFromStorage()) {
      router.replace("/login");
    }
  }, [router]);

  const handleLogout = () => {
    clearUserFromStorage();
    router.push("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center space-x-4">
          <Image
            src={user.picture}
            alt={`${user.name}'s profile`}
            width={64}
            height={64}
            className="rounded-full"
          />
          <div>
            <CardTitle>Welcome, {user.name}!</CardTitle>
            <CardDescription>{user.email}</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Button onClick={handleLogout} className="w-full" variant="destructive">
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}