const nodemailer = require('nodemailer');

async function sendEnquiryNotification(enquiry) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) return;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE).toLowerCase() === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });
  await transport.sendMail({
    from: process.env.CONTACT_FROM || SMTP_USER,
    to: CONTACT_TO,
    replyTo: enquiry.email,
    subject: `New website enquiry — ${enquiry.name}`,
    text: `Enquiry #${enquiry.id}\nName: ${enquiry.name}\nEmail: ${enquiry.email}\nCompany: ${enquiry.company || ''}\nService: ${enquiry.service || ''}\n\n${enquiry.message}`
  });
}
module.exports = { sendEnquiryNotification };
