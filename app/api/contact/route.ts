import nodemailer from "nodemailer";

const recipientEmail = "sridhar@viswameva.com";

type ContactPayload = {
  fullName?: string;
  companyEntity?: string;
  industrySector?: string;
  emailAddress?: string;
  inquiryScope?: string;
};

function requireEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const fullName = body.fullName?.trim();
    const companyEntity = body.companyEntity?.trim();
    const industrySector = body.industrySector?.trim();
    const emailAddress = body.emailAddress?.trim();
    const inquiryScope = body.inquiryScope?.trim();

    if (!fullName || !companyEntity || !industrySector || !emailAddress || !inquiryScope) {
      return Response.json(
        { message: "Please complete all contact form fields." },
        { status: 400 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: requireEnv("SMTP_HOST"),
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: requireEnv("SMTP_USER"),
        pass: requireEnv("SMTP_PASS"),
      },
    });

    const fromAddress =
      process.env.CONTACT_FROM_EMAIL || process.env.SMTP_FROM || requireEnv("SMTP_USER");

    await transporter.sendMail({
      from: fromAddress,
      to: recipientEmail,
      replyTo: emailAddress,
      subject: `New VISWAMEVA inquiry from ${fullName}`,
      text: [
        `Full Name: ${fullName}`,
        `Company Entity: ${companyEntity}`,
        `Industry Sector: ${industrySector}`,
        `Email Address: ${emailAddress}`,
        "",
        "Brief Scope of Inquiry:",
        inquiryScope,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #021738;">
          <h2 style="margin-bottom: 16px;">New VISWAMEVA inquiry</h2>
          <p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
          <p><strong>Company Entity:</strong> ${escapeHtml(companyEntity)}</p>
          <p><strong>Industry Sector:</strong> ${escapeHtml(industrySector)}</p>
          <p><strong>Email Address:</strong> ${escapeHtml(emailAddress)}</p>
          <p><strong>Brief Scope of Inquiry:</strong></p>
          <p>${escapeHtml(inquiryScope).replace(/\n/g, "<br />")}</p>
        </div>
      `,
    });

    return Response.json({
      message: "Thanks. Your inquiry has been sent to VISWAMEVA.",
    });
  } catch (error) {
    console.error("Contact form email failed", error);

    return Response.json(
      {
        message:
          "We could not send your inquiry right now. Please verify the mail server settings and try again.",
      },
      { status: 500 },
    );
  }
}
