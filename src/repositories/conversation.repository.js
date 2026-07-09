import { query } from '../config/db.js'

function mapConversation(row) {
  if (!row) return null

  return {
    _id: String(row.id),
    id: String(row.id),
    owner: String(row.owner_id),
    title: row.title,
    contact: {
      _id: String(row.contact_id),
      id: String(row.contact_id),
      owner: String(row.contact_owner_id),
      name: row.contact_name,
      email: row.contact_email,
      phone: row.contact_phone,
      avatarColor: row.contact_avatar_color,
      createdAt: row.contact_created_at,
      updatedAt: row.contact_updated_at,
    },
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    toObject() {
      const plain = { ...this }
      delete plain.toObject
      return plain
    },
  }
}

const conversationSelect = `
  SELECT
    c.id,
    c.owner_id,
    c.contact_id,
    c.title,
    c.created_at,
    c.updated_at,
    ct.owner_id AS contact_owner_id,
    ct.name AS contact_name,
    ct.email AS contact_email,
    ct.phone AS contact_phone,
    ct.avatar_color AS contact_avatar_color,
    ct.created_at AS contact_created_at,
    ct.updated_at AS contact_updated_at
  FROM conversations c
  INNER JOIN contacts ct ON ct.id = c.contact_id
`

export async function findAllByOwner(ownerId) {
  const rows = await query(
    `${conversationSelect}
     WHERE c.owner_id = :ownerId
     ORDER BY c.updated_at DESC`,
    { ownerId }
  )
  return rows.map(mapConversation)
}

export async function findByIdAndOwner(id, ownerId) {
  const rows = await query(
    `${conversationSelect}
     WHERE c.id = :id AND c.owner_id = :ownerId
     LIMIT 1`,
    { id, ownerId }
  )
  return mapConversation(rows[0])
}

export async function findByContactAndOwner(contactId, ownerId) {
  const rows = await query(
    `${conversationSelect}
     WHERE c.contact_id = :contactId AND c.owner_id = :ownerId
     LIMIT 1`,
    { contactId, ownerId }
  )
  return mapConversation(rows[0])
}

export async function create(data) {
  const result = await query(
    `INSERT INTO conversations (owner_id, contact_id, title)
     VALUES (:ownerId, :contactId, :title)`,
    {
      ownerId: data.owner,
      contactId: data.contact,
      title: data.title || null,
    }
  )

  return findByIdAndOwner(result.insertId, data.owner)
}

export async function updateByIdAndOwner(id, ownerId, data) {
  const current = await findByIdAndOwner(id, ownerId)
  if (!current) return null

  await query(
    `UPDATE conversations
     SET title = :title
     WHERE id = :id AND owner_id = :ownerId`,
    {
      id,
      ownerId,
      title: data.title ?? current.title,
    }
  )

  return findByIdAndOwner(id, ownerId)
}

export async function deleteByIdAndOwner(id, ownerId) {
  const current = await findByIdAndOwner(id, ownerId)
  if (!current) return null

  await query(
    'DELETE FROM conversations WHERE id = :id AND owner_id = :ownerId',
    { id, ownerId }
  )
  return current
}

export function deleteByContactAndOwner(contactId, ownerId) {
  return query(
    'DELETE FROM conversations WHERE contact_id = :contactId AND owner_id = :ownerId',
    { contactId, ownerId }
  )
}
