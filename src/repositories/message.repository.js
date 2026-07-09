import { query } from '../config/db.js'

function mapMessage(row) {
  if (!row) return null

  return {
    _id: String(row.id),
    id: String(row.id),
    conversation: String(row.conversation_id),
    sender: row.sender,
    text: row.text,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export async function findByConversation(conversationId) {
  const rows = await query(
    `SELECT *
     FROM messages
     WHERE conversation_id = :conversationId
     ORDER BY created_at ASC, id ASC`,
    { conversationId }
  )
  return rows.map(mapMessage)
}

export async function create(data) {
  const result = await query(
    `INSERT INTO messages (conversation_id, sender, text)
     VALUES (:conversationId, :sender, :text)`,
    {
      conversationId: data.conversation,
      sender: data.sender,
      text: data.text,
    }
  )

  const rows = await query('SELECT * FROM messages WHERE id = :id LIMIT 1', { id: result.insertId })
  return mapMessage(rows[0])
}

export function deleteByConversation(conversationId) {
  return query(
    'DELETE FROM messages WHERE conversation_id = :conversationId',
    { conversationId }
  )
}
