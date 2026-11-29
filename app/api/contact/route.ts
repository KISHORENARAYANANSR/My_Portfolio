import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      message?: string;
      company_website?: string;
    };

    // Honeypot check: silently accept spam bots without processing
    if (body.company_website && body.company_website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !email.includes("@") || message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Validation failed: enter a name, valid email, and message (min 10 characters).",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Transmission logged cleanly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed diagnostic payload." },
      { status: 400 }
    );
  }
}
