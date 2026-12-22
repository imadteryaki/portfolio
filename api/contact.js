import nodemailer from "nodemailer";

// Vercel function. Needs EMAIL_USER and EMAIL_PASSWORD (Gmail app password).
const LIMITS = { name: 100, email: 200, subject: 200, message: 5000 };
const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return fail(res, 405, "Method not allowed");
  }

  let body;
  try {
    // Vercel throws here when the JSON is malformed.
    body = req.body ?? {};
  } catch {
    return fail(res, 400, "Invalid JSON");
  }

  // Hidden field: people never see it, simple bots fill it in.
  if (body.extra_check) {
    return res.status(200).json({ success: true });
  }

  const values = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    const value = typeof body[field] === "string" ? body[field].trim() : "";
    if (!value || value.length > max) {
      return fail(res, 400, `Invalid field: ${field}`);
    }
    values[field] = value;
  }
  if (!EMAIL_PATTERN.test(values.email)) {
    return fail(res, 400, "Invalid field: email");
  }

  const { EMAIL_USER, EMAIL_PASSWORD } = process.env;
  if (!EMAIL_USER || !EMAIL_PASSWORD) {
    console.error("Contact form: EMAIL_USER or EMAIL_PASSWORD is not set");
    return fail(res, 503, "Email is not configured");
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASSWORD },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    await transporter.sendMail({
      from: { name: "Portfolio Website", address: EMAIL_USER },
      to: EMAIL_USER,
      replyTo: { name: values.name, address: values.email },
      subject: `Portfolio: ${values.subject}`,
      text: `Name: ${values.name}\nE-Mail: ${values.email}\nBetreff: ${values.subject}\n\n${values.message}`,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    // Log the cause only, never the visitor's message.
    console.error("Contact form: sending failed:", error.code || error.message);
    return fail(res, 502, "Failed to send email");
  }
}
