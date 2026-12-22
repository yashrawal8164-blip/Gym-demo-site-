import express from 'express';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type { Request, Response } from 'express';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

const ALLOWED_PLANS = ['Basic Membership', 'Pro Membership', 'Elite Membership', 'Not Sure Yet'];
const ALLOWED_CONTACT_METHODS = ['WhatsApp', 'Phone Call', 'Email'];

interface InquiryRecord {
  referenceId: string;
  fullName: string;
  mobile: string;
  email: string;
  plan: string;
  fitnessGoal: string;
  contactMethod: string;
  message: string;
  createdAt: string;
  webhookDelivered: boolean;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isSafeWebhookUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function ensureDataStorage(): InquiryRecord[] {
  if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(INQUIRIES_FILE)) {
    fs.writeFileSync(INQUIRIES_FILE, '[]', 'utf8');
    return [];
  }
  try {
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveInquiry(record: InquiryRecord): void {
  const existing = ensureDataStorage();
  existing.unshift(record);
  const capped = existing.slice(0, 500);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(capped, null, 2), 'utf8');
}

function buildWhatsAppUrl(record: InquiryRecord): string {
  const rawNumber = process.env.WHATSAPP_NUMBER || '15125550194';
  const digits = rawNumber.replace(/\D/g, '') || '15125550194';
  const lines = [
    `Hello Ironforge Fitness Club,`,
    `I submitted a membership inquiry (Ref: ${record.referenceId}).`,
    ``,
    `Name: ${record.fullName}`,
    `Phone: ${record.mobile}`,
    `Email: ${record.email}`,
    `Plan: ${record.plan}`,
    `Goal: ${record.fitnessGoal}`,
    `Preferred Contact: ${record.contactMethod}`,
  ];
  if (record.message) {
    lines.push(`Message: ${record.message}`);
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/inquiries/status', (_req: Request, res: Response) => {
    try {
      const records = ensureDataStorage();
      res.json({
        ok: true,
        totalReceived: records.length,
        webhookConfigured: Boolean(process.env.INQUIRY_WEBHOOK_URL && isSafeWebhookUrl(process.env.INQUIRY_WEBHOOK_URL)),
      });
    } catch {
      res.status(500).json({ ok: false, error: 'Unable to check inquiry service status.' });
    }
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const fullName = sanitizeText(body.fullName, 100);
      const mobile = sanitizeText(body.mobile, 30);
      const email = sanitizeText(body.email, 120).toLowerCase();
      const plan = sanitizeText(body.plan, 60);
      const fitnessGoal = sanitizeText(body.fitnessGoal, 120);
      const contactMethod = sanitizeText(body.contactMethod, 40);
      const message = sanitizeMultiline(body.message, 1000);

      const errors: Record<string, string> = {};
      if (fullName.length < 2) {
        errors.fullName = 'Please enter your full name (at least 2 characters).';
      }
      const phoneDigits = mobile.replace(/\D/g, '');
      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        errors.mobile = 'Please enter a valid mobile number (7 to 15 digits).';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        errors.email = 'Please enter a valid email address.';
      }
      if (!ALLOWED_PLANS.includes(plan)) {
        errors.plan = 'Please select one of the available membership plans.';
      }
      if (fitnessGoal.length < 2) {
        errors.fitnessGoal = 'Please share your primary fitness goal.';
      }
      if (!ALLOWED_CONTACT_METHODS.includes(contactMethod)) {
        errors.contactMethod = 'Please choose a preferred contact method.';
      }

      if (Object.keys(errors).length > 0) {
        res.status(400).json({ ok: false, error: 'Please review the highlighted fields.', fieldErrors: errors });
        return;
      }

      const token = crypto.randomBytes(3).toString('hex').toUpperCase();
      const referenceId = `IF-${new Date().getFullYear()}-${token}`;
      const record: InquiryRecord = {
        referenceId,
        fullName,
        mobile,
        email,
        plan,
        fitnessGoal,
        contactMethod,
        message,
        createdAt: new Date().toISOString(),
        webhookDelivered: false,
      };

      const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
      if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
        try {
          const webhookRes = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record),
            signal: AbortSignal.timeout(5000),
          });
          record.webhookDelivered = webhookRes.ok;
        } catch {
          record.webhookDelivered = false;
        }
      }

      saveInquiry(record);
      const whatsappUrl = buildWhatsAppUrl(record);

      res.status(201).json({
        ok: true,
        referenceId: record.referenceId,
        savedAt: record.createdAt,
        storedOnServer: true,
        webhookDelivered: record.webhookDelivered,
        whatsappUrl,
        summary: {
          fullName: record.fullName,
          plan: record.plan,
          fitnessGoal: record.fitnessGoal,
          contactMethod: record.contactMethod,
        },
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: 'We could not process your inquiry right now. Please try again or reach us directly on WhatsApp.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ironforge Fitness Club server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
