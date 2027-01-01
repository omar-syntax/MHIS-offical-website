import { NextResponse } from "next/server";

import { siteContent } from "@/lib/constants/site";

type ContactPayload = {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
};

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return NextResponse.json(
      { ok: false, error: "Contact form is not configured yet. Please add WEB3FORMS_ACCESS_KEY." },
      { status: 500 },
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const fullName = asTrimmedString(payload.fullName);
  const email = asTrimmedString(payload.email);
  const phone = asTrimmedString(payload.phone);
  const subject = asTrimmedString(payload.subject) || "MHIS website inquiry";
  const message = asTrimmedString(payload.message);

  if (!fullName || !email || !message) {
    return NextResponse.json({ ok: false, error: "Please fill in the required fields." }, { status: 400 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `[MHIS Website] ${subject}`,
      from_name: fullName,
      replyto: email,
      to: siteContent.email,
      name: fullName,
      email,
      phone,
      message,
      page: "/connect/contact/",
    }),
    cache: "no-store",
  });

  const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;

  if (!response.ok || !data?.success) {
    return NextResponse.json(
      { ok: false, error: data?.message || "Could not send your message right now." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
