import { NextResponse } from "next/server";
import { consultationSchema } from "@/lib/consultation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = consultationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please double-check your name and phone number.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `4IS-${String(Date.now()).slice(-5)}`;
    const webhookUrl = process.env.ESTIMATE_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            referenceId,
            submittedAt: new Date().toISOString(),
            ...parsed.data,
          }),
        });
      } catch {
        // Non-blocking: WhatsApp handoff remains available
      }
    }

    return NextResponse.json({ ok: true, referenceId });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
