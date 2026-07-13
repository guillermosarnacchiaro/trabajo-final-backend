import { query } from '../config/db.js'

function mapUser(row) {
  if (!row) return null

  return {
    _id: String(row.id),
    id: String(row.id),
    displayName: row.display_name,
    email: row.email,
    passwordHash: row.password_hash,
    isEmailVerified: Boolean(row.is_email_verified),
    emailVerificationToken: row.email_verification_token,
    emailVerificationExpires: row.email_verification_expires,
    passwordResetToken: row.password_reset_token,
    passwordResetExpires: row.password_reset_expires,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export async function create(data) {
  const result = await query(
    `INSERT INTO users (
      display_name,
      email,
      password_hash,
      email_verification_token,
      email_verification_expires
    ) VALUES (:displayName, :email, :passwordHash, :emailVerificationToken, :emailVerificationExpires)`,
    {
      displayName: data.displayName,
      email: data.email.toLowerCase().trim(),
      passwordHash: data.passwordHash,
      emailVerificationToken: data.emailVerificationToken,
      emailVerificationExpires: data.emailVerificationExpires,
    }
  )

  return findById(result.insertId)
}

export async function findByEmail(email) {
  const rows = await query(
    'SELECT * FROM users WHERE email = :email LIMIT 1',
    { email: email.toLowerCase().trim() }
  )
  return mapUser(rows[0])
}

export async function findById(id) {
  const rows = await query('SELECT * FROM users WHERE id = :id LIMIT 1', { id })
  return mapUser(rows[0])
}

export async function findByVerificationToken(token) {
  const rows = await query(
    `SELECT *
     FROM users
     WHERE email_verification_token = :token
       AND email_verification_expires > NOW()
     LIMIT 1`,
    { token }
  )
  return mapUser(rows[0])
}

export async function findByPasswordResetToken(token) {
  const rows = await query(
    `SELECT *
     FROM users
     WHERE password_reset_token = :token
       AND password_reset_expires > NOW()
     LIMIT 1`,
    { token }
  )
  return mapUser(rows[0])
}

export async function save(user) {
  await query(
    `UPDATE users
     SET display_name = :displayName,
         email = :email,
         password_hash = :passwordHash,
         is_email_verified = :isEmailVerified,
         email_verification_token = :emailVerificationToken,
         email_verification_expires = :emailVerificationExpires,
         password_reset_token = :passwordResetToken,
         password_reset_expires = :passwordResetExpires
     WHERE id = :id`,
    {
      id: user.id || user._id,
      displayName: user.displayName,
      email: user.email,
      passwordHash: user.passwordHash,
      isEmailVerified: user.isEmailVerified ? 1 : 0,
      emailVerificationToken: user.emailVerificationToken || null,
      emailVerificationExpires: user.emailVerificationExpires || null,
      passwordResetToken: user.passwordResetToken || null,
      passwordResetExpires: user.passwordResetExpires || null,
    }
  )

  return findById(user.id || user._id)
}
