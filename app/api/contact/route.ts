import nodemailer from "nodemailer";
import { contactText, createLimiter } from "@/lib/contact";
import { SERVICES } from "@/lib/data";

const allow = createLimiter();
const failure = (status: number) => Response.json({ success: false }, { status });

export async function POST(req: Request) {
  if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return failure(415);
  if (!req.body) return failure(400);

  let text;
  try {
    const reader = req.body.getReader();
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 32768) {
        await reader.cancel();
        return failure(413);
      }
      chunks.push(value);
    }
    text = contactText(JSON.parse(Buffer.concat(chunks).toString()), SERVICES.map(s => s.title));
    if (!text) return failure(400);
  } catch {
    return failure(400);
  }

  const ip = process.env.VERCEL ? req.headers.get("x-vercel-forwarded-for") : null;
  if (!allow(ip || "shared")) return failure(429);

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Contact Form Submission",
      text,
    });
    return Response.json({ success: true });
  } catch {
    console.error("Contact email delivery failed");
    return failure(500);
  }
}
