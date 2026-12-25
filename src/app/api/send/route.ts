import { Resend } from "resend";
import { NextResponse } from "next/server";

interface WizardAnswer {
  question: string;
  answer: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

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
    const body = await request.json();

    // Guided wizard payload (no free-text required, single contact field)
    if (body.contact && Array.isArray(body.answers)) {
      const contact = String(body.contact).trim();
      const source = String(body.source || "Site Web");
      const answers = (body.answers as WizardAnswer[]).filter(
        (item) => item && item.question && item.answer
      );

      if (!contact || contact.length < 6) {
        return NextResponse.json(
          { error: "Veuillez laisser un numéro de téléphone, WhatsApp ou email valide." },
          { status: 400 }
        );
      }

      const mainService = answers[0]?.answer || "Nouveau projet";
      const rowsHtml = answers
        .map(
          (item) => `
            <tr>
              <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:13px;width:45%;"><strong>${escapeHtml(String(item.question))}</strong></td>
              <td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;">${escapeHtml(String(item.answer))}</td>
            </tr>
          `
        )
        .join("");

      const html = `
        <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#0f172a;">
          <h2 style="margin:0 0 8px;color:#0066ff;">Nouveau prospect à recontacter — Webworks &amp; Consulting</h2>
          <p style="margin:0 0 18px;color:#475569;font-size:14px;">Source : <strong>${escapeHtml(source)}</strong></p>

          <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:16px;margin-bottom:20px;">
            <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;margin-bottom:4px;">Coordonnées du prospect</div>
            <div style="font-size:20px;font-weight:700;color:#0f172a;">${escapeHtml(contact)}</div>
          </div>

          <table style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
            <thead>
              <tr style="background:#f1f5f9;">
                <th style="padding:10px 12px;text-align:left;font-size:12px;text-transform:uppercase;color:#475569;">Question</th>
                <th style="padding:10px 12px;text-align:left;font-size:12px;text-transform:uppercase;color:#475569;">Réponse choisie</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>

          <p style="margin-top:20px;font-size:12px;color:#64748b;">
            Le prospect attend d'être recontacté rapidement par téléphone, WhatsApp ou email.
          </p>
        </div>
      `;

      const { data, error } = await resend.emails.send({
        from: "Webworks <onboarding@resend.dev>",
        to: ["consultingwebworks@gmail.com"],
        subject: `[Lead ${mainService}] ${contact} (${source})`,
        html,
      });

      if (error) {
        return NextResponse.json({ error: error.message || "Erreur Resend" }, { status: 500 });
      }

      return NextResponse.json(data);
    }

    // Legacy payload fallback
    const { name, email, message, type, subject, locale } = body;
    const isEn = locale === "en";

    const subjectText = String(subject || (isEn ? "New message" : "Nouveau message"));
    const typeText = String(type || (isEn ? "General" : "Général"));
    const safeName = escapeHtml(String(name || ""));
    const safeEmail = escapeHtml(String(email || ""));
    const safeMessage = escapeHtml(String(message || ""));

    const html = isEn
      ? `
        <h2>New lead from the Webworks website</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subjectText)}</p>
        <p><strong>Request type:</strong> ${escapeHtml(typeText)}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `
      : `
        <h2>Nouveau lead depuis le site Webworks</h2>
        <p><strong>Nom:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Objet:</strong> ${escapeHtml(subjectText)}</p>
        <p><strong>Type de demande:</strong> ${escapeHtml(typeText)}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `;

    const { data, error } = await resend.emails.send({
      from: "Webworks <onboarding@resend.dev>",
      to: ["consultingwebworks@gmail.com"],
      subject: `${subjectText} - ${name || ""}`,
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
