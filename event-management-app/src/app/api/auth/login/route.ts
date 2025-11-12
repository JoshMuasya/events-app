import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        })

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json({ error: data.message }, { status: response.status })
        }

        // Create the Next.js response
        const res = NextResponse.json({
            success: true,
            message: data.message,
            user: data.user || null,
        });

        // ✅ Securely set access and refresh tokens
        res.cookies.set("accessToken", data.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/", // Important for all routes to access
            maxAge: 15 * 60, // 15 minutes
        });

        res.cookies.set("refreshToken", data.refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 7 * 24 * 60 * 60, // 7 days
        });

        return res;
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.error("Login error:", err.message);
        } else {
            console.error("Unknown login error:", err);
        }
        return NextResponse.json({ error: "Login failed" }, { status: 500 });
    }
}