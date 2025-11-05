import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const url = new URL(req.url);
    const action = url.searchParams.get("action");
    const body = await req.json().catch(() => ({}));

    const { email, password } = body;
    // TODO: verify using Firebase Auth signInWithEmailAndPassword (client) or custom session with Firebase token.
    // Simulate success:
    return NextResponse.json({ success: true, user: { uid: "demo-uid", name: "Demo", email } }, { status: 200 });
}