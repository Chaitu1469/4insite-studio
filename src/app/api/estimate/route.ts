import { NextResponse } from "next/server";
import { calculateEstimate, estimateSchema } from "@/lib/estimator";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = estimateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please double-check the required details and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const estimate = calculateEstimate(
      data.propertyType,
      data.sqft,
      data.finishTier,
      data.addons
    );
    const referenceId = `4IS-${String(Date.now()).slice(-5)}`;

    // Forward lead payload to optional configured CRM / Resend / Make webhook
    const webhookUrl = process.env.ESTIMATE_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            referenceId,
            submittedAt: new Date().toISOString(),
            ...data,
            estimate,
          }),
        });
      } catch {
        // Non-blocking: user still receives WhatsApp dossier fallback
      }
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      estimate,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
