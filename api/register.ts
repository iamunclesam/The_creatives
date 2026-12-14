import type { VercelRequest, VercelResponse } from '@vercel/node';
import { MongoClient } from 'mongodb';
import { Resend } from 'resend';

const MONGODB_URI = process.env.MONGODB_URI!;
const RESEND_API_KEY = process.env.RESEND_API_KEY!;
const WHATSAPP_LINK = process.env.WHATSAPP_LINK!;

const resend = new Resend(RESEND_API_KEY);

let cachedClient: MongoClient | null = null;

async function getDb() {
  if (!cachedClient) {
    cachedClient = new MongoClient(MONGODB_URI);
    await cachedClient.connect();
  }
  return cachedClient.db('emergencex').collection('members');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Allow CORS for local dev
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { fullName, email, phone, discipline } = req.body;

  if (!fullName || !email || !phone) {
    return res.status(400).json({ error: 'Name, email and phone are required.' });
  }

  try {
    const collection = await getDb();

    // Prevent duplicate emails
    const existing = await collection.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      // Still return success — just don't double-insert or double-email
      return res.status(200).json({ success: true, alreadyRegistered: true });
    }

    // Save to MongoDB
    await collection.insertOne({
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      discipline: discipline || 'Not specified',
      registeredAt: new Date(),
    });

    // Send welcome email via Resend
    await resend.emails.send({
      from: 'EmergenceX <hello@emergencex.ng>',
      to: email.trim(),
      subject: 'Welcome to the EmergenceX Community 🔥',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Welcome to EmergenceX</title>
          </head>
          <body style="margin:0;padding:0;background:#FAF6EE;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#FAF6EE;padding:40px 16px;">
              <tr>
                <td align="center">
                  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:3px solid #18181B;box-shadow:6px 6px 0px #18181B;">

                    <!-- Header -->
                    <tr>
                      <td style="background:#FF4D00;padding:28px 32px;border-bottom:3px solid #18181B;">
                        <p style="margin:0;font-family:monospace;font-size:11px;font-weight:900;color:#FFE600;letter-spacing:0.15em;text-transform:uppercase;">
                          EMERGENCEX COMMUNITY
                        </p>
                        <h1 style="margin:8px 0 0;font-size:28px;font-weight:900;color:#ffffff;text-transform:uppercase;letter-spacing:-0.02em;line-height:1.1;">
                          YOU'RE IN.
                        </h1>
                      </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                      <td style="padding:32px;">
                        <p style="margin:0 0 16px;font-size:15px;color:#18181B;line-height:1.6;font-weight:600;">
                          Hey ${fullName.trim().split(' ')[0]},
                        </p>
                        <p style="margin:0 0 16px;font-size:14px;color:#18181B;line-height:1.7;">
                          Welcome to the EmergenceX community. You've just joined a room full of creatives who've decided the ceiling was never the market — it was the mindset.
                        </p>
                        <p style="margin:0 0 24px;font-size:14px;color:#18181B;line-height:1.7;">
                          We're building something real in Ado-Ekiti — designers, photographers, videographers, coders, and storytellers who are ready to operate without limits. You belong here.
                        </p>

                        <!-- WhatsApp CTA -->
                        <table width="100%" cellpadding="0" cellspacing="0">
                          <tr>
                            <td style="background:#FEF9C3;border:2px solid #18181B;padding:20px 24px;box-shadow:3px 3px 0px #18181B;">
                              <p style="margin:0 0 6px;font-family:monospace;font-size:10px;font-weight:900;color:#FF4D00;text-transform:uppercase;letter-spacing:0.1em;">
                                NEXT STEP
                              </p>
                              <p style="margin:0 0 14px;font-size:14px;font-weight:700;color:#18181B;">
                                Join the WhatsApp community to stay in the loop on events, dates, and community conversations.
                              </p>
                              <a href="${WHATSAPP_LINK}"
                                style="display:inline-block;background:#18181B;color:#ffffff;font-family:monospace;font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:0.1em;padding:12px 24px;text-decoration:none;border:2px solid #18181B;">
                                JOIN WHATSAPP COMMUNITY →
                              </a>
                            </td>
                          </tr>
                        </table>

                        <p style="margin:24px 0 0;font-size:13px;color:#18181B;line-height:1.7;">
                          We'll keep you posted on upcoming events — the January Hangout at Ceci Supermarket and The Creatives summit. Dates drop in the community first.
                        </p>
                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="background:#18181B;padding:20px 32px;border-top:3px solid #18181B;">
                        <p style="margin:0;font-family:monospace;font-size:10px;color:#ffffff;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">
                          © EMERGENCEX • ADO-EKITI, NIGERIA
                        </p>
                        <p style="margin:4px 0 0;font-family:monospace;font-size:10px;color:#FF4D00;font-weight:700;text-transform:uppercase;">
                          BUILT FOR THE CREATIVE WHO'S READY TO OPERATE WITHOUT LIMITS
                        </p>
                      </td>
                    </tr>

                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Registration error:', err);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
}
