import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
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
