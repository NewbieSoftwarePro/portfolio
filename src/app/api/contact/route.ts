import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(2, "Subject/phone is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  // Server-side validation — never trust client-side validation alone
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid form data", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Save to database first — this must succeed regardless of email status.
  // A submission is never lost just because the email alert fails.
  let contact;
  try {
    contact = await prisma.contact.create({
      data: parsed.data,
    });
  } catch (error) {
    console.error("Failed to save contact submission:", error);
    return NextResponse.json(
      { error: "Something went wrong saving your message. Please try again." },
      { status: 500 }
    );
  }

  // Send the admin email alert — wrapped separately so a Resend failure
  // never fails the whole request or loses the already-saved submission.
  try {
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.ADMIN_EMAIL!,
      subject: `New Contact Query: ${parsed.data.subject}`,
      html: `
        <h2>New Contact Us Submission</h2>
        <p><strong>Name:</strong> ${parsed.data.name}</p>
        <p><strong>Email:</strong> ${parsed.data.email}</p>
        <p><strong>Subject:</strong> ${parsed.data.subject}</p>
        <p><strong>Message:</strong></p>
        <p>${parsed.data.message}</p>
        <p><strong>Submitted at:</strong> ${contact.createdAt.toLocaleString()}</p>
      `,
    });
  } catch (error) {
    // Log it, but the submission already succeeded — don't tell the user
    // something failed when their query was actually saved fine.
    console.error("Failed to send Resend email alert:", error);
  }

  return NextResponse.json({ success: true, contact }, { status: 201 });
}