import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const url = new URL(req.url);
    const action = url.searchParams.get("action"); // ?action=signup or signin or signout or reset or me
    const body = await req.json().catch(() => ({}));

    const { email } = body;
    // TODO: use Firebase Auth sendPasswordResetEmail on server or client
    return NextResponse.json({ success: true }, { status: 200 });
}