import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const url = new URL(req.url);
    const action = url.searchParams.get("action");
    const body = await req.json().catch(() => ({}));

    const { name, email, password } = body;
    // TODO: integrate Firebase Auth createUserWithEmailAndPassword (client) or Admin SDK createUser
    // For now, simulate success:
    return NextResponse.json({ success: true }, { status: 200 });
}