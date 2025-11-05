import { NextResponse } from "next/server";


export async function POST(req: Request) {
    const url = new URL(req.url);
    const action = url.searchParams.get("action"); // ?action=signup or signin or signout or reset or me
    const body = await req.json().catch(() => ({}));

    // TODO: validate session token and return user
    // For demo return null
    return NextResponse.json({ user: null }, { status: 200 });
}
