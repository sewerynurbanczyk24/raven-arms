import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const data = await req.json();

    await resend.emails.send({
      from: "Raven Arms <onboarding@resend.dev>",
      to: ["kontakt@raven-arms.pl"],
      subject: "Nowe zgłoszenie dealerskie",

      html: `
        <h2>Nowe zgłoszenie dealerskie</h2>

        <p><strong>Imię i nazwisko:</strong> ${data.name}</p>
        <p><strong>Firma:</strong> ${data.company}</p>
        <p><strong>Kraj:</strong> ${data.country}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Telefon:</strong> ${data.phone}</p>
        <p><strong>Strona WWW:</strong> ${data.website}</p>
        <p><strong>Typ działalności:</strong> ${data.businessType}</p>

        <hr />

        <p>${data.message}</p>
      `,
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}
