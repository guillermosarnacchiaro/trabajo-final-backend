import { query } from '../config/db.js'

export function mapContact(row) {
  if (!row) return null

  return {
    _id: String(row.id),
    id: String(row.id),
    owner: String(row.owner_id),
    name: row.name,
    email: row.email,
    phone: row.phone,
    avatarColor: row.avatar_color,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export async function findAllByOwner(ownerId) {
  const rows = await query(
    'SELECT * FROM contacts WHERE owner_id = :ownerId ORDER BY updated_at DESC',
    { ownerId }
  )
  return rows.map(mapContact)
}

export async function findByIdAndOwner(id, ownerId) {
  const rows = await query(
    'SELECT * FROM contacts WHERE id = :id AND owner_id = :ownerId LIMIT 1',
    { id, ownerId }
  )
  return mapContact(rows[0])
}

export async function findByPhoneAndOwner(phone, ownerId) {
  const rows = await query(
    'SELECT * FROM contacts WHERE phone = :phone AND owner_id = :ownerId LIMIT 1',
    { phone, ownerId }
  )
  return mapContact(rows[0])
}

export async function create(data) {
  const result = await query(
    `INSERT INTO contacts (owner_id, name, email, phone, avatar_color)
     VALUES (:ownerId, :name, :email, :phone, :avatarColor)`,
    {
      ownerId: data.owner,
      name: data.name,
      email: data.email || null,
      phone: data.phone,
      avatarColor: data.avatarColor || '#00a884',
    }
  )

  return findByIdAndOwner(result.insertId, data.owner)
}

export async function updateByIdAndOwner(id, ownerId, data) {
  const current = await findByIdAndOwner(id, ownerId)
  if (!current) return null

  await query(
    `UPDATE contacts
     SET name = :name,
         email = :email,
         phone = :phone,
         avatar_color = :avatarColor
     WHERE id = :id AND owner_id = :ownerId`,
    {
      id,
      ownerId,
      name: data.name ?? current.name,
      email: data.email ?? current.email,
      phone: data.phone ?? current.phone,
      avatarColor: data.avatarColor ?? current.avatarColor,
    }
  )

  return findByIdAndOwner(id, ownerId)
}

export async function deleteByIdAndOwner(id, ownerId) {
  const current = await findByIdAndOwner(id, ownerId)
  if (!current) return null

  await query(
    'DELETE FROM contacts WHERE id = :id AND owner_id = :ownerId',
    { id, ownerId }
  )
  return current
}
