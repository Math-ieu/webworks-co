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
    const { name, email, message, type, subject } = await request.json();

    const { data, error } = await resend.emails.send({
      from: 'Webworks <onboarding@resend.dev>', // Update this with your verified domain
      to: ['consultingwebworks@gmail.com'], // Where the leads go
      subject: `${subject || 'Nouveau message'} - ${name}`,
      html: `
        <h2>Nouveau lead depuis le site Webworks</h2>
        <p><strong>Nom:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Objet:</strong> ${subject || 'Non spécifié'}</p>
        <p><strong>Type de demande:</strong> ${type || 'Général'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      return NextResponse.json({ error: error.message || "Erreur Resend" }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Unknown error" }, { status: 500 });
  }
}
