import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import authRoutes from './routes/auth.routes.js'
import userRoutes from './routes/user.routes.js'
import contactRoutes from './routes/contact.routes.js'
import conversationRoutes from './routes/conversation.routes.js'
import { errorHandler } from './middleware/error.middleware.js'
import { notFound } from './middleware/notFound.middleware.js'

const app = express()

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
}))
app.use(express.json())
app.use(morgan('dev'))

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    message: 'WhatsApp Final API. Estado disponible en /api/health',
  })
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Backend funcionando' })
})

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/contacts', contactRoutes)
app.use('/api/conversations', conversationRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
