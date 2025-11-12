import { NextResponse } from "next/server";
import { cookies } from "next/headers";

async function fetchBackendUser(accessToken: string) {
  try {
    const res = await fetch("http://localhost:5000/api/auth/getme", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!res.ok) {
      const message = await res.text(); // safer than .json() for error responses
      throw new Error(`Backend responded ${res.status}: ${message}`);
    }

    return res.json();
  } catch (error) {
    console.error("Backend getMe fetch failed:", error);
    throw error;
  }
}

export async function GET() {
  try {
    const cookieStore = await Promise.resolve(cookies());
    const accessToken = cookieStore?.get("accessToken")?.value;

    if (!accessToken) {
      // No access token — attempt refresh
      const refreshRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/auth/refresh`, {
        method: "POST",
      });

      console.log("AccessToken", refreshRes)

      if (!refreshRes.ok) {
        console.warn("Refresh failed, returning 401");
        return NextResponse.json({ user: null }, { status: 401 });
      }

      const refreshed = await refreshRes.json();
      return NextResponse.json({ user: refreshed.user });
    }

    // Access token present — verify with backend
    const backendUser = await fetchBackendUser(accessToken);
    return NextResponse.json({ user: backendUser.user || backendUser });
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("GET /api/auth/me error:", err.message);
    } else {
      console.error("Unknown GET /api/auth/me error:", err);
    }

    return NextResponse.json({ user: null, error: "Internal Server Error" }, { status: 500 });
  }
}
