import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type FormPayload = {
  subject?: string;
  name?: string;
  email?: string;
  message?: string;
  [key: string]: unknown;
};

const FALLBACK_TO_EMAIL = "contact.info.humphriesfoundation@gmail.com";
const FALLBACK_FROM_EMAIL = "forms@humphriesfoundation.org";

let cachedTransporter: nodemailer.Transporter | null = null;

const createTransporter = () => {
  if (cachedTransporter) {
    return cachedTransporter;
  }

  if (process.env.SMTP_URL) {
    cachedTransporter = nodemailer.createTransport(process.env.SMTP_URL);
    return cachedTransporter;
  }

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    cachedTransporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({ jsonTransport: true });
  return cachedTransporter;
};

const formatMessage = (payload: FormPayload) => {
  const { subject, name, email, message, ...rest } = payload;
  const lines = [
    `Subject: ${subject ?? "(none)"}`,
    `Name: ${name ?? "(unknown)"}`,
    `Email: ${email ?? "(unknown)"}`,
    "",
    "Message:",
    message ?? "No message provided.",
    "",
  ];

  if (Object.keys(rest).length > 0) {
    lines.push("Additional Fields:");
    lines.push(JSON.stringify(rest, null, 2));
  }

  return lines.join("\n");
};

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: FormPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const { subject, email } = payload;

  if (!subject || typeof subject !== "string") {
    return NextResponse.json({ error: "A subject is required." }, { status: 400 });
  }

  if (!email || typeof email !== "string") {
    return NextResponse.json({ error: "An email address is required." }, { status: 400 });
  }

  const transporter = createTransporter();

  const toAddress = process.env.FORMS_TO_EMAIL ?? FALLBACK_TO_EMAIL;
  const fromAddress = process.env.FORMS_FROM_EMAIL ?? FALLBACK_FROM_EMAIL;

  const text = formatMessage(payload);
  const html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br />");

  try {
    await transporter.sendMail({
      to: toAddress,
      from: fromAddress,
      replyTo: email,
      subject,
      text,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
