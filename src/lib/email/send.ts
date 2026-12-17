import type { ContactPayload, SendEmailResult } from './types';
import { getEmailClient } from './client';
import { buildContactEmail } from './templates/contact';
import { sanitizeContactPayload } from './validation';

export async function sendContactEmail(data: ContactPayload): Promise<SendEmailResult> {
  try {
    const cleanData = sanitizeContactPayload(data);
    const client = getEmailClient();
    const { subject, text, html } = buildContactEmail(cleanData);

    const { error } = await client.emails.send({
      from: process.env.EMAIL_FROM ?? 'Portfolio Contact <onboarding@resend.dev>',
      to: process.env.EMAIL_TO ?? 'dedenh842@gmail.com',
      replyTo: cleanData.email,
      subject,
      text,
      html,
    });

    if (error) {
      console.error('sendContactEmail error:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error('sendContactEmail exception:', err);
    return {
      success: false,
      error: 'Unable to send message right now. Please email dedenh842@gmail.com directly.',
    };
  }
}
