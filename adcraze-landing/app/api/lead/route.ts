import { NextResponse } from "next/server";

type LeadPayload = {
  fullName?: string;
  email?: string;
  company?: string;
  monthlyAdSpend?: string;
  primaryGoal?: string;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as LeadPayload | null;

  if (!body) {
    return NextResponse.json(
      { message: "Invalid request payload." },
      { status: 400 },
    );
  }

  const { fullName, email, company, monthlyAdSpend, primaryGoal } = body;

  if (
    !fullName?.trim() ||
    !email?.trim() ||
    !company?.trim() ||
    !monthlyAdSpend?.trim() ||
    !primaryGoal?.trim()
  ) {
    return NextResponse.json(
      { message: "Please complete all required fields." },
      { status: 400 },
    );
  }

  console.log("New lead request received:", {
    fullName,
    email,
    company,
    monthlyAdSpend,
    primaryGoal,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ message: "Lead received. We'll be in touch!" });
}
