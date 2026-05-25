import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    return NextResponse.json(
      { error: "RESEND_API_KEY is not configured" },
      { status: 500 }
    );
  }

  const resend = new Resend(resendApiKey);

  try {
    const { name, email, message, type, subject, locale } = await request.json();
    const isEn = locale === "en";

    const subjectText = subject || (isEn ? "New message" : "Nouveau message");
    const typeText = type || (isEn ? "General" : "Général");

    const html = isEn
      ? `
        <h2>New lead from the Webworks website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subjectText}</p>
        <p><strong>Request type:</strong> ${typeText}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
      : `
        <h2>Nouveau lead depuis le site Webworks</h2>
        <p><strong>Nom:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Objet:</strong> ${subjectText}</p>
        <p><strong>Type de demande:</strong> ${typeText}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `;

    const { data, error } = await resend.emails.send({
      from: 'Webworks <onboarding@resend.dev>', // Update this with your verified domain
      to: ['consultingwebworks@gmail.com'], // Where the leads go
      subject: `${subjectText} - ${name}`,
      html,
    });

    if (error) {
      return NextResponse.json({ error: error.message || "Erreur Resend" }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
