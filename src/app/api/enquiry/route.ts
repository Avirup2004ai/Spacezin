import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      phone,
      email,
      projectType,
      location,
      area,
      requirements,
    } = body ?? {};

    if (
      !fullName?.trim() ||
      !phone?.trim() ||
      !email?.trim() ||
      !location?.trim() ||
      !requirements?.trim()
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields before submitting." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = `SPZ-${Date.now().toString(36).toUpperCase()}`;

    // Structured server log for audit; ready for SMTP / Resend / CRM webhook integration
    console.info("[SPACEZIN_ENQUIRY]", {
      referenceId,
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      email: String(email).trim(),
      projectType: String(projectType || "General").trim(),
      location: String(location).trim(),
      area: String(area || "Not specified").trim(),
      requirements: String(requirements).trim(),
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      message:
        "Thank you. Your project brief has been logged with SPACEZIN. Our studio team will respond shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
