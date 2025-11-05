"use client";

import { AuthContextType, User } from "@/lib/types/types";
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Example: read current user from /api/auth/me (session) — replace with your session logic
  const loadUser = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const json = await res.json();
        setUser(json.user ?? null);
      } else {
        setUser(null);
      }
    } catch (e) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // run once on mount to hydrate user
    loadUser();
  }, []);

  const signUp = async ({ name, email, password }: { name: string; email: string; password: string }) => {
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    if (res.ok) {
      await loadUser();
      return { success: true };
    } else {
      const json = await res.json().catch(() => ({ message: "Something went wrong" }));
      return { success: false, error: json?.message ?? "Failed to sign up" };
    }
  };

  const signIn = async ({ email, password }: { email: string; password: string }) => {
    const res = await fetch("/api/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) {
      await loadUser();
      return { success: true };
    } else {
      const json = await res.json().catch(() => ({ message: "Invalid credentials" }));
      return { success: false, error: json?.message ?? "Failed to sign in" };
    }
  };

  const signOut = async () => {
    await fetch("/api/auth/signout", { method: "POST" });
    setUser(null);
  };

  const sendPasswordReset = async (email: string) => {
    const res = await fetch("/api/auth/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (res.ok) return { success: true };
    const json = await res.json().catch(() => ({}));
    return { success: false, error: json?.message ?? "Failed to send reset email" };
  };

  const refreshUser = loadUser;

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, sendPasswordReset, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};