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
    const { name, email, message, type } = await request.json();

    const { data, error } = await resend.emails.send({
      from: 'Webworks <onboarding@resend.dev>', // Update this with your verified domain
      to: ['contact@webworks-co.dev'], // Where the leads go
      subject: `Nouveau message: ${type || 'Contact'} - ${name}`,
      html: `
        <h2>Nouveau lead depuis le site Webworks</h2>
        <p><strong>Nom:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Type de demande:</strong> ${type || 'Général'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
