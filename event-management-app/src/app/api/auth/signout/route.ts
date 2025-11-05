import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const url = new URL(req.url);
    const action = url.searchParams.get("action");
    const body = await req.json().catch(() => ({}));

    // TODO: destroy session / cookie
    return NextResponse.json({ success: true }, { status: 200 });
}
