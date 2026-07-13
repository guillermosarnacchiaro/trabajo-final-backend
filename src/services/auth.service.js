import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import { AppError } from '../utils/appError.js'
import { signToken } from '../utils/jwt.js'
import { sendPasswordResetEmail, sendVerificationEmail } from '../utils/email.js'
import * as userRepository from '../repositories/user.repository.js'

function publicUser(user) {
  return {
    id: user.id,
    displayName: user.displayName,
    email: user.email,
    isEmailVerified: user.isEmailVerified,
  }
}

export async function register({ displayName, email, password }) {
  const existingUser = await userRepository.findByEmail(email)

  if (existingUser) {
    throw new AppError('Ya existe un usuario con ese email', 409)
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const emailVerificationToken = crypto.randomBytes(32).toString('hex')
  const emailVerificationExpires = new Date(Date.now() + 1000 * 60 * 60 * 24)

  const user = await userRepository.create({
    displayName,
    email,
    passwordHash,
    emailVerificationToken,
    emailVerificationExpires,
  })

  const verificationUrl = await sendVerificationEmail({
    to: user.email,
    token: emailVerificationToken,
  })

  return {
    user: publicUser(user),
    verificationUrl: process.env.NODE_ENV === 'production' ? undefined : verificationUrl,
  }
}

export async function verifyEmail(token) {
  const user = await userRepository.findByVerificationToken(token)

  if (!user) {
    throw new AppError('Token de verificacion invalido o expirado', 400)
  }

  user.isEmailVerified = true
  user.emailVerificationToken = undefined
  user.emailVerificationExpires = undefined
  await userRepository.save(user)

  return publicUser(user)
}

export async function resendVerificationEmail({ email }) {
  const user = await userRepository.findByEmail(email)

  if (!user) {
    throw new AppError('No existe un usuario con ese email', 404)
  }

  if (user.isEmailVerified) {
    throw new AppError('Ese email ya esta verificado', 400)
  }

  user.emailVerificationToken = crypto.randomBytes(32).toString('hex')
  user.emailVerificationExpires = new Date(Date.now() + 1000 * 60 * 60 * 24)
  await userRepository.save(user)

  const verificationUrl = await sendVerificationEmail({
    to: user.email,
    token: user.emailVerificationToken,
  })

  return {
    message: 'Correo de verificacion reenviado',
    verificationUrl: process.env.NODE_ENV === 'production' ? undefined : verificationUrl,
  }
}

export async function forgotPassword({ email }) {
  const user = await userRepository.findByEmail(email)

  if (!user) {
    return { message: 'Si el email existe, se envio un link para cambiar la password' }
  }

  user.passwordResetToken = crypto.randomBytes(32).toString('hex')
  user.passwordResetExpires = new Date(Date.now() + 1000 * 60 * 30)
  await userRepository.save(user)

  const resetUrl = await sendPasswordResetEmail({
    to: user.email,
    token: user.passwordResetToken,
  })

  return {
    message: 'Si el email existe, se envio un link para cambiar la password',
    resetUrl: process.env.NODE_ENV === 'production' ? undefined : resetUrl,
  }
}

export async function resetPassword({ token, password }) {
  const user = await userRepository.findByPasswordResetToken(token)

  if (!user) {
    throw new AppError('Token de recuperacion invalido o expirado', 400)
  }

  user.passwordHash = await bcrypt.hash(password, 10)
  user.passwordResetToken = undefined
  user.passwordResetExpires = undefined
  await userRepository.save(user)

  return { message: 'Password actualizada correctamente' }
}

export async function login({ email, password }) {
  const user = await userRepository.findByEmail(email)

  if (!user) {
    throw new AppError('Credenciales invalidas', 401)
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash)

  if (!passwordMatches) {
    throw new AppError('Credenciales invalidas', 401)
  }

  if (!user.isEmailVerified) {
    throw new AppError('Tenes que verificar tu email antes de iniciar sesion', 403)
  }

  return {
    accessToken: signToken(String(user.id)),
    user: publicUser(user),
  }
}

export function toPublicUser(user) {
  return publicUser(user)
}
