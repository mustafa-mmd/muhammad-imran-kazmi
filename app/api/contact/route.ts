import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  botcheck?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silent success on honeypot trigger to avoid alerting bots
  if (body.botcheck) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }
  if (subject.length < 3 || subject.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please enter a brief subject (at least 3 characters)." },
      { status: 400 }
    );
  }
  if (message.length < 15 || message.length > 4000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please share a message of at least 15 characters.",
      },
      { status: 400 }
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;

  if (!accessKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Contact form service is not yet configured on the server. Please reach out directly via email or LinkedIn.",
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: "Muhammad Imran Kazmi Portfolio",
        subject: `[Portfolio] ${subject}`,
        name,
        email,
        replyto: email,
        ...(recipient ? { to: recipient } : {}),
        message,
      }),
    });

    const data = (await response.json()) as {
      success?: boolean;
      message?: string;
    };

    if (!response.ok || !data.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            data.message ||
            "Unable to deliver your message right now. Please try email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Network error while sending message. Please email directly instead.",
      },
      { status: 502 }
    );
  }
}
