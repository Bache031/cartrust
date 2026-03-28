import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Until you verify a custom domain in Resend, use their default
const FROM = "CarTrust <onboarding@resend.dev>";

export async function sendEmail(to: string, subject: string, html: string) {
  try {
    await resend.emails.send({ from: FROM, to, subject, html });
  } catch (error) {
    console.error("Email send error:", error);
  }
}

// ── Email templates ──

export function emailNewQuote(customerEmail: string, workshopName: string, price: number, availability: string, requestId: string) {
  const url = `${process.env.NEXT_PUBLIC_APP_URL}/offerter?request_id=${requestId}`;
  return sendEmail(customerEmail, `Ny offert: ${price.toLocaleString("sv-SE")} kr från ${workshopName}`, `
    <div style="font-family:sans-serif;max-width:500px;margin:0 auto;padding:20px">
      <h2 style="color:#0c1425;margin:0 0 8px">Du har fått en offert!</h2>
      <p style="color:#64748b;font-size:14px;margin:0 0 20px">En verkstad har svarat på din förfrågan.</p>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin-bottom:20px">
        <div style="font-size:13px;color:#64748b">Verkstad</div>
        <div style="font-size:16px;font-weight:700;color:#0c1425;margin-top:2px">${workshopName}</div>
        <div style="margin-top:12px;font-size:13px;color:#64748b">Pris (bindande fastpris)</div>
        <div style="font-size:24px;font-weight:800;color:#f97316;margin-top:2px">${price.toLocaleString("sv-SE")} kr</div>
        ${availability ? `<div style="margin-top:12px;font-size:13px;color:#64748b">Kan ta emot</div><div style="font-size:14px;font-weight:600;color:#0c1425;margin-top:2px">${availability}</div>` : ""}
      </div>
      <a href="${url}" style="display:block;text-align:center;background:#f97316;color:white;padding:14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:14px">Se offert och boka</a>
      <p style="color:#94a3b8;font-size:11px;margin-top:20px;text-align:center">Du får detta mail för att du har en aktiv förfrågan på CarTrust.</p>
    </div>
  `);
}

export function emailBookingConfirmed(customerEmail: string, workshopName: string, price: number, carInfo: string, serviceType: string) {
  return sendEmail(customerEmail, `Bokning bekräftad — ${workshopName}`, `
    <div style="font-family:sans-serif;max-width:500px;margin:0 auto;padding:20px">
      <div style="text-align:center;margin-bottom:20px">
        <div style="width:48px;height:48px;border-radius:50%;background:#dcfce7;display:inline-flex;align-items:center;justify-content:center">
          <span style="color:#16a34a;font-size:24px">✓</span>
        </div>
      </div>
      <h2 style="color:#0c1425;text-align:center;margin:0 0 8px">Bokning bekräftad!</h2>
      <p style="color:#64748b;font-size:14px;text-align:center;margin:0 0 20px">Lämna in bilen enligt datum och tid nedan.</p>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin-bottom:20px">
        <table style="width:100%;font-size:14px;border-collapse:collapse">
          <tr><td style="color:#64748b;padding:6px 0">Fordon</td><td style="text-align:right;font-weight:600;color:#0c1425">${carInfo}</td></tr>
          <tr><td style="color:#64748b;padding:6px 0">Tjänst</td><td style="text-align:right;font-weight:600;color:#0c1425">${serviceType}</td></tr>
          <tr><td style="color:#64748b;padding:6px 0">Verkstad</td><td style="text-align:right;font-weight:600;color:#0c1425">${workshopName}</td></tr>
          <tr style="border-top:1px solid #e2e8f0"><td style="color:#64748b;padding:10px 0 6px">Totalt</td><td style="text-align:right;font-weight:800;font-size:18px;color:#f97316;padding:10px 0 6px">${price.toLocaleString("sv-SE")} kr</td></tr>
        </table>
      </div>
      <p style="color:#64748b;font-size:12px;text-align:center">Betalning sker direkt till verkstaden. Alla reparationer täcks av 3 års garanti.</p>
    </div>
  `);
}

export function emailNewRequest(workshopEmail: string, carMake: string, carModel: string, serviceType: string, city: string) {
  return sendEmail(workshopEmail, `Ny förfrågan: ${carMake} ${carModel} — ${serviceType}`, `
    <div style="font-family:sans-serif;max-width:500px;margin:0 auto;padding:20px">
      <h2 style="color:#0c1425;margin:0 0 8px">Ny förfrågan!</h2>
      <p style="color:#64748b;font-size:14px;margin:0 0 20px">En kund nära dig behöver hjälp.</p>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin-bottom:20px">
        <div style="font-size:13px;color:#64748b">Fordon</div>
        <div style="font-size:16px;font-weight:700;color:#0c1425;margin-top:2px">${carMake} ${carModel}</div>
        <div style="margin-top:12px;font-size:13px;color:#64748b">Tjänst</div>
        <div style="font-size:16px;font-weight:700;color:#f97316;margin-top:2px">${serviceType}</div>
        <div style="margin-top:12px;font-size:13px;color:#64748b">Stad</div>
        <div style="font-size:14px;font-weight:600;color:#0c1425;margin-top:2px">${city}</div>
      </div>
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/verkstad/dashboard" style="display:block;text-align:center;background:#2563eb;color:white;padding:14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:14px">Lämna offert</a>
      <p style="color:#94a3b8;font-size:11px;margin-top:20px;text-align:center">Var snabb — max 3 verkstäder kan offerera per förfrågan.</p>
    </div>
  `);
}
