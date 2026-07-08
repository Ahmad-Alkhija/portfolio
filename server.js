import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { Resend } from 'resend';

const app = express();
const PORT = process.env.PORT || 3001;

// HTML-escape user input to prevent XSS in email body
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

// ─── POST /api/send-email ───
// Expects: { name, email, message }
// Sends email via Resend to the configured recipient
app.post('/api/send-email', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Server-side validation
    if (!name || !name.trim() || name.trim().length < 2) {
      return res.status(400).json({ error: 'Name is required (min 2 characters).' });
    }
    if (!email || !email.trim()) {
      return res.status(400).json({ error: 'Email is required.' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!message || !message.trim() || message.trim().length < 10) {
      return res.status(400).json({ error: 'Message is required (min 10 characters).' });
    }

    const recipientEmail = process.env.CONTACT_EMAIL;
    if (!recipientEmail) {
      console.error('CONTACT_EMAIL is not set in .env — no recipient configured.');
      return res.status(500).json({ error: 'Server configuration error. Please contact the site owner directly.' });
    }

    // Escape all user input before inserting into HTML
    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, '<br>');

    // Send email via Resend
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
      to: recipientEmail,
      replyTo: email.trim(),
      subject: `New Portfolio Message from ${safeName}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #020617; color: #F8FAFC; padding: 24px; }
            .container { max-width: 600px; margin: 0 auto; }
            .header { border-bottom: 1px solid #334155; padding-bottom: 16px; margin-bottom: 24px; }
            .header h1 { color: #14B8A6; font-size: 20px; margin: 0; }
            .field { margin-bottom: 20px; }
            .field-label { color: #64748B; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
            .field-value { color: #F8FAFC; font-size: 16px; line-height: 1.5; }
            .footer { border-top: 1px solid #334155; padding-top: 16px; margin-top: 32px; color: #64748B; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✉️ New Portfolio Message</h1>
            </div>
            <div class="field">
              <div class="field-label">From</div>
              <div class="field-value">${safeName} (${safeEmail})</div>
            </div>
            <div class="field">
              <div class="field-label">Message</div>
              <div class="field-value">${safeMessage}</div>
            </div>
            <div class="footer">
              Sent from ahmadalkhija.dev contact form
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ error: 'Failed to send email. Please try again later.' });
    }

    console.log('Email sent:', data?.id);
    return res.status(200).json({ success: true, id: data?.id });
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'An unexpected error occurred.' });
  }
});

// ─── Health check ───
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 're_xxxxx') {
    console.warn('⚠️  RESEND_API_KEY is not configured. Set it in .env to enable email sending.');
  }
  if (!process.env.CONTACT_EMAIL) {
    console.warn('⚠️  CONTACT_EMAIL is not configured. Set it in .env to receive contact form submissions.');
  }
});
