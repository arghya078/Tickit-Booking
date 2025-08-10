const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.example.com',
  port: Number(process.env.EMAIL_PORT || 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendVerificationEmail(user, token) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('SMTP not configured, skipping sendVerificationEmail');
    return;
  }
  const url = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${token}&id=${user._id}`;
  const html = `<p>Hello ${user.name},</p><p>Click to verify: <a href="${url}">${url}</a></p>`;
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: 'Verify your email',
    html
  });
}

async function sendBookingSummaryEmail(user, htmlContent) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('SMTP not configured, skipping sendBookingSummaryEmail');
    return;
  }
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: 'Your Booking Summary',
    html: htmlContent
  });
}

module.exports = { sendVerificationEmail, sendBookingSummaryEmail };
