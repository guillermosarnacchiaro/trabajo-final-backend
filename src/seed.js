import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { connectDB, query } from './config/db.js'

async function seed() {
  await connectDB()

  await query('DELETE FROM messages')
  await query('DELETE FROM conversations')
  await query('DELETE FROM contacts')
  await query('DELETE FROM users WHERE email = :email', { email: 'demo@whatsapp-final.com' })

  const passwordHash = await bcrypt.hash('Demo1234', 10)
  const userResult = await query(
    `INSERT INTO users (display_name, email, password_hash, is_email_verified)
     VALUES (:displayName, :email, :passwordHash, 1)`,
    {
      displayName: 'Usuario Demo',
      email: 'demo@whatsapp-final.com',
      passwordHash,
    }
  )

  const contactResult = await query(
    `INSERT INTO contacts (owner_id, name, email, phone, avatar_color)
     VALUES (:ownerId, :name, :email, :phone, :avatarColor)`,
    {
      ownerId: userResult.insertId,
      name: 'Gustavo Cerati',
      email: 'cerati@example.com',
      phone: '1122334455',
      avatarColor: '#00a884',
    }
  )

  const conversationResult = await query(
    `INSERT INTO conversations (owner_id, contact_id, title)
     VALUES (:ownerId, :contactId, :title)`,
    {
      ownerId: userResult.insertId,
      contactId: contactResult.insertId,
      title: 'Gustavo Cerati',
    }
  )

  await query(
    `INSERT INTO messages (conversation_id, sender, text)
     VALUES
      (:conversationId, 'contact', 'Hola, ya tenes el backend conectado a MySQL.'),
      (:conversationId, 'user', 'Perfecto, listo para entregar.')`,
    { conversationId: conversationResult.insertId }
  )

  console.log('Seed completado')
  console.log('Email: demo@whatsapp-final.com')
  console.log('Password: Demo1234')
  process.exit(0)
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
