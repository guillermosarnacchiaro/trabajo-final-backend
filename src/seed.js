import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { connectDB } from './config/db.js'
import User from './models/User.js'
import Contact from './models/Contact.js'
import Conversation from './models/Conversation.js'
import Message from './models/Message.js'

async function seed() {
  await connectDB()

  await Promise.all([
    Message.deleteMany({}),
    Conversation.deleteMany({}),
    Contact.deleteMany({}),
    User.deleteMany({ email: 'demo@whatsapp-final.com' }),
  ])

  const user = await User.create({
    displayName: 'Usuario Demo',
    email: 'demo@whatsapp-final.com',
    passwordHash: await bcrypt.hash('Demo1234', 10),
    isEmailVerified: true,
  })

  const contact = await Contact.create({
    owner: user._id,
    name: 'Gustavo Cerati',
    email: 'cerati@example.com',
    phone: '1122334455',
    avatarColor: '#00a884',
  })

  const conversation = await Conversation.create({
    owner: user._id,
    contact: contact._id,
    title: contact.name,
  })

  await Message.create([
    {
      conversation: conversation._id,
      sender: 'contact',
      text: 'Hola, ya tenes el backend conectado a MongoDB.',
    },
    {
      conversation: conversation._id,
      sender: 'user',
      text: 'Perfecto, listo para entregar.',
    },
  ])

  console.log('Seed completado')
  console.log('Email: demo@whatsapp-final.com')
  console.log('Password: Demo1234')
  process.exit(0)
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
