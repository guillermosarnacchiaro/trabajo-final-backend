import nodemailer from 'nodemailer'

function createTransporter() {
  const hasSmtpCredentials = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS

  if (!hasSmtpCredentials) {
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
    family: 4,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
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

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log('Email de verificacion generado:', info.message)
    console.log('Link de verificacion:', verificationUrl)
  }

  return verificationUrl
}

export async function sendPasswordResetEmail({ to, token }) {
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173'
  const resetUrl = `${frontendUrl}/reset-password/${token}`
  const transporter = createTransporter()

  const info = await transporter.sendMail({
    from: process.env.SMTP_FROM || 'WhatsApp Final <no-reply@example.com>',
    to,
    subject: 'Restablece tu password',
    html: `
      <h1>Restablece tu password</h1>
      <p>Hace click en el siguiente enlace para elegir una nueva password:</p>
      <a href="${resetUrl}">${resetUrl}</a>
      <p>Este link vence en 30 minutos.</p>
    `,
  })

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log('Email de recuperacion generado:', info.message)
    console.log('Link para cambiar password:', resetUrl)
  }

  return resetUrl
}
