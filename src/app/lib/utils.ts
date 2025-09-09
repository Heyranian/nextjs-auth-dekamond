import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { User } from "./types";

// cn helper for Tailwind classes (from shadcn)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Iranian mobile validation regex (covers 09xxxxxxxxx, +989xxxxxxxxx, 00989xxxxxxxxx)
export const IRAN_MOBILE_REGEX = /^(?:0{2}98|0|0098|\+98)?9\d{9}$/;

export function isValidIranMobile(phone: string): boolean {
  return IRAN_MOBILE_REGEX.test(phone);
}

// LocalStorage helpers
export function getUserFromStorage(): User | null {
  if (typeof window === "undefined") return null;
  const userStr = localStorage.getItem("user");
  return userStr ? (JSON.parse(userStr) as User) : null;
}

export function setUserToStorage(user: User): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("user", JSON.stringify(user));
  }
}

export function clearUserFromStorage(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user");
  }
}

// Redirect helper (use Next.js useRouter)
// We'll use this in components