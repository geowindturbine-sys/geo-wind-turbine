/**
 * src/app/api/enquiry/route.ts
 *
 * POST /api/enquiry
 *
 * Receives the contact form payload, validates required fields,
 * then fires two emails via Resend in parallel:
 *   1. Admin notification → contact@geowindturbine.com
 *   2. User confirmation  → submitter's email
 *
 * Required env var: RESEND_API_KEY
 */

import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { render } from "@react-email/components";
import EnquiryConfirmation from "@/emails/EnquiryConfirmation";
import EnquiryAdmin from "@/emails/EnquiryAdmin";

const ADMIN_EMAIL  = "contact@geowindturbine.com";
const FROM_ADDRESS = "GEO Wind Turbine <noreply@geowindturbine.com>";

// ─── Types ───────────────────────────────────────────────────────────────────

interface EnquiryPayload {
  fullName:             string;
  companyName:          string;
  businessEmail:        string;
  phoneNumber:          string;
  city:                 string;
  state:                string;
  industry:             string;
  projectType:          string;
  estimatedRequirement: string;
  projectLocation:      string;
  message:              string;
}

// ─── POST handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  // ── 1. Parse body ──
  let body: Partial<EnquiryPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // ── 2. Validate required fields ──
  const required: (keyof EnquiryPayload)[] = [
    "fullName",
    "businessEmail",
    "phoneNumber",
    "industry",
    "projectType",
    "estimatedRequirement",
  ];
  const missing = required.filter((k) => !body[k]?.trim());
  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(", ")}` },
      { status: 422 }
    );
  }

  // ── 3. Check env key ──
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[Enquiry API] RESEND_API_KEY is not set.");
    return NextResponse.json(
      { error: "Email service is not configured. Please contact us directly." },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);

  const payload: EnquiryPayload = {
    fullName:             body.fullName             ?? "",
    companyName:          body.companyName          ?? "",
    businessEmail:        body.businessEmail        ?? "",
    phoneNumber:          body.phoneNumber          ?? "",
    city:                 body.city                 ?? "",
    state:                body.state                ?? "",
    industry:             body.industry             ?? "",
    projectType:          body.projectType          ?? "",
    estimatedRequirement: body.estimatedRequirement ?? "",
    projectLocation:      body.projectLocation      ?? "",
    message:              body.message              ?? "",
  };

  const submittedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "long",
    timeStyle: "short",
  });

  // ── 4. Render email HTML ──
  const [confirmationHtml, adminHtml] = await Promise.all([
    render(EnquiryConfirmation(payload)),
    render(EnquiryAdmin({ ...payload, submittedAt })),
  ]);

  // ── 5. Send both emails in parallel ──
  const [confirmResult, adminResult] = await Promise.allSettled([
    resend.emails.send({
      from:    FROM_ADDRESS,
      to:      [payload.businessEmail],
      subject: "We've received your enquiry — GEO Wind Turbine",
      html:    confirmationHtml,
    }),
    resend.emails.send({
      from:    FROM_ADDRESS,
      to:      [ADMIN_EMAIL],
      replyTo: payload.businessEmail,
      subject: `New Enquiry: ${payload.fullName}${payload.companyName ? ` — ${payload.companyName}` : ""}`,
      html:    adminHtml,
    }),
  ]);

  // Log any failures server-side without breaking the user response
  if (confirmResult.status === "rejected") {
    console.error("[Enquiry API] Confirmation email failed:", confirmResult.reason);
  }
  if (adminResult.status === "rejected") {
    console.error("[Enquiry API] Admin notification failed:", adminResult.reason);
  }

  // If both failed, return error
  if (
    confirmResult.status === "rejected" &&
    adminResult.status === "rejected"
  ) {
    return NextResponse.json(
      { error: "Failed to send emails. Please try again or contact us directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
