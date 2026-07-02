import { AppError } from '../utils/appError.js'
import * as contactRepository from '../repositories/contact.repository.js'
import * as conversationRepository from '../repositories/conversation.repository.js'
import * as messageRepository from '../repositories/message.repository.js'

export async function listConversations(userId) {
  const conversations = await conversationRepository.findAllByOwner(userId)

  return Promise.all(conversations.map(async (conversation) => {
    const messages = await messageRepository.findByConversation(conversation._id)
    const lastMessage = messages[messages.length - 1] || null

    return {
      ...conversation.toObject(),
      lastMessage,
    }
  }))
}

export async function createConversation(userId, { contactId, title }) {
  const contact = await contactRepository.findByIdAndOwner(contactId, userId)

  if (!contact) {
    throw new AppError('Contacto no encontrado', 404)
  }

  const existingConversation = await conversationRepository.findByContactAndOwner(contactId, userId)

  if (existingConversation) {
    return existingConversation
  }

  const conversation = await conversationRepository.create({
    owner: userId,
    contact: contactId,
    title: title || contact.name,
  })

  return conversationRepository.findByIdAndOwner(conversation._id, userId)
}

export async function getConversation(userId, conversationId) {
  const conversation = await conversationRepository.findByIdAndOwner(conversationId, userId)

  if (!conversation) {
    throw new AppError('Conversacion no encontrada', 404)
  }

  return conversation
}

export async function updateConversation(userId, conversationId, data) {
  const conversation = await conversationRepository.updateByIdAndOwner(conversationId, userId, data)

  if (!conversation) {
    throw new AppError('Conversacion no encontrada', 404)
  }

  return conversation
}

export async function deleteConversation(userId, conversationId) {
  const conversation = await conversationRepository.deleteByIdAndOwner(conversationId, userId)

  if (!conversation) {
    throw new AppError('Conversacion no encontrada', 404)
  }

  await messageRepository.deleteByConversation(conversationId)
  return conversation
}

export async function listMessages(userId, conversationId) {
  await getConversation(userId, conversationId)
  return messageRepository.findByConversation(conversationId)
}

export async function createMessage(userId, conversationId, data) {
  await getConversation(userId, conversationId)

  return messageRepository.create({
    conversation: conversationId,
    sender: data.sender || 'user',
    text: data.text,
  })
}
