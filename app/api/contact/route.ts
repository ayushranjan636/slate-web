import { NextResponse } from "next/server";
import { submitToGoogleSheet } from "@/lib/google-sheets";
import { getISTTimestamp } from "@/lib/utils";
import { cleanText, getClientIp, isValidEmail, isValidPhone, rateLimit } from "@/lib/api-guard";

const ROLES = ["Parent", "School", "Partner / Media", "Other"] as const;

export async function POST(req: Request) {
  if (!rateLimit(`contact:${getClientIp(req)}`, 5, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const name = cleanText(body?.name);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const role = ROLES.includes(body?.role) ? (body.role as string) : "Other";
    // Keep line breaks in the message, strip other control characters.
    const message =
      typeof body?.message === "string"
        ? body.message.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").trim().slice(0, 2000)
        : "";
    const page = cleanText(body?.page, 200);

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Please fill in your name, email and message." }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (phone && !isValidPhone(phone)) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }

    await submitToGoogleSheet({
      sheet: "contact",
      name,
      email,
      phone,
      role,
      message,
      page,
      timestamp: getISTTimestamp(),
    });

    return NextResponse.json({ success: true, message: "Thanks! We'll get back to you soon." });
  } catch (error) {
    // Don't pretend success: surface the failure so the message isn't silently lost.
    console.error("[Contact] Error:", error);
    return NextResponse.json(
      { error: "We couldn't send your message right now. Please try again, or email info@slatemate.in." },
      { status: 500 }
    );
  }
}
