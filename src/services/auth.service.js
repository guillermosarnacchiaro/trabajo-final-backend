import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import { AppError } from '../utils/appError.js'
import { signToken } from '../utils/jwt.js'
import { sendVerificationEmail } from '../utils/email.js'
import * as userRepository from '../repositories/user.repository.js'

function publicUser(user) {
  return {
    id: user._id,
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
    accessToken: signToken(user._id.toString()),
    user: publicUser(user),
  }
}

export function toPublicUser(user) {
  return publicUser(user)
}
