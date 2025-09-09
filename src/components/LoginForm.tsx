"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { isValidIranMobile, setUserToStorage } from "@/lib/utils";
import { User } from "@/lib/types";

export function LoginForm() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    console.log("Form submitted with phone:", phone); // Debug

    if (!isValidIranMobile(phone)) {
      setError("Please enter a valid Iranian mobile number (e.g., 09123456789 or +989123456789).");
      console.log("Validation failed"); // Debug
      return;
    }

    setLoading(true);
    try {
      console.log("Fetching from API..."); // Debug
      const response = await fetch("https://randomuser.me/api/?results=1&nat=us");
      if (!response.ok) throw new Error("Failed to fetch user data");
      const data = await response.json();
      
      console.log("API response:", data); // Debug
      const userData: User = {
        name: `${data.results[0].name.first} ${data.results[0].name.last}`,
        email: data.results[0].email,
        picture: data.results[0].picture.large,
      };
      console.log("User data prepared:", userData); // Debug

      setUserToStorage(userData);
      console.log("User stored in localStorage:", localStorage.getItem("user")); // Debug

      console.log("Redirecting to /dashboard"); // Debug
      router.push("/dashboard");
    } catch (err) {
      console.error("Fetch error:", err); // Debug
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>Enter your Iranian mobile number to login.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Mobile Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="09123456789"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={error ? "border-red-500 focus-visible:ring-red-500" : ""}
                disabled={loading}
                aria-invalid={!!error}
                aria-describedby={error ? "phone-error" : undefined}
              />
              {error && (
                <p id="phone-error" className="text-sm text-red-600" role="alert">
                  {error}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={loading || !phone.trim()}>
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}