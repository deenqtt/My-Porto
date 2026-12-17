import type { ContactPayload } from '../types';
import { sanitizeSubject } from '../validation';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildContactEmail(data: ContactPayload): { subject: string; text: string; html: string } {
  const name = data.name.trim();
  const email = data.email.trim();
  const subject = sanitizeSubject(data.subject);
  const message = data.message.trim();

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  return {
    subject: `[Portfolio] ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    html: `
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:600px;margin:0 auto;padding:32px 24px;color:#0a0a0b;background:#ffffff;">
        <p style="font-size:12px;letter-spacing:0.04em;color:#71717a;margin:0 0 8px;">DEDEN HIDAYAT — PORTFOLIO INQUIRY</p>
        <h2 style="font-size:20px;font-weight:600;letter-spacing:-0.02em;color:#0a0a0b;margin:0 0 20px;">${safeSubject}</h2>
        <div style="border-top:1px solid #e4e4e7;border-bottom:1px solid #e4e4e7;padding:16px 0;margin-bottom:20px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:4px 0;color:#71717a;font-size:12px;width:72px;">From</td>
              <td style="padding:4px 0;color:#0a0a0b;font-size:14px;font-weight:500;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;color:#71717a;font-size:12px;">Reply-To</td>
              <td style="padding:4px 0;font-size:14px;">
                <a href="mailto:${safeEmail}" style="color:#0a0a0b;text-decoration:underline;">${safeEmail}</a>
              </td>
            </tr>
          </table>
        </div>
        <div style="white-space:pre-wrap;color:#27272a;font-size:14px;line-height:1.65;">${safeMessage}</div>
      </div>
    `,
  };
}
