import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeGmail } from "@/lib/gmail";
import { z } from "zod";

const requestSchema = z.object({
  email: z.string().email(),
  fullName: z.string().optional(),
  source: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = requestSchema.parse(body);

    const normalized = normalizeGmail(validated.email);

    const submission = await prisma.gmailSubmission.create({
      data: {
        email: validated.email.trim().toLowerCase(),
        normalizedEmail: normalized,
        fullName: validated.fullName,
        source: validated.source,
      },
    });

    return NextResponse.json(
      {
        message: "Submission received successfully",
        id: submission.id,
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (error?.code === "P2002") {
      return NextResponse.json(
        { error: "This email has already been submitted" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to process submission" },
      { status: 500 }
    );
  }
}
