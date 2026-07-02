import nodemailer from 'nodemailer'

function createTransporter() {
  if (!process.env.SMTP_HOST) {
    return nodemailer.createTransport({ jsonTransport: true })
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

export async function sendVerificationEmail({ to, token }) {
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173'
  const verificationUrl = `${frontendUrl}/verify-email/${token}`
  const transporter = createTransporter()

  const info = await transporter.sendMail({
    from: process.env.SMTP_FROM || 'WhatsApp Final <no-reply@example.com>',
    to,
    subject: 'Verifica tu cuenta',
    html: `
      <h1>Verifica tu cuenta</h1>
      <p>Hace click en el siguiente enlace para activar tu usuario:</p>
      <a href="${verificationUrl}">${verificationUrl}</a>
    `,
  })

  if (!process.env.SMTP_HOST) {
    console.log('Email de verificacion generado:', info.message)
  }

  return verificationUrl
}
