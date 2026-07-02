import { AppError } from '../utils/appError.js'
import * as contactRepository from '../repositories/contact.repository.js'
import * as conversationRepository from '../repositories/conversation.repository.js'
import * as messageRepository from '../repositories/message.repository.js'

export function listContacts(userId) {
  return contactRepository.findAllByOwner(userId)
}

export async function getContact(userId, contactId) {
  const contact = await contactRepository.findByIdAndOwner(contactId, userId)

  if (!contact) {
    throw new AppError('Contacto no encontrado', 404)
  }

  return contact
}

export async function createContact(userId, data) {
  const existingContact = await contactRepository.findByPhoneAndOwner(data.phone, userId)

  if (existingContact) {
    throw new AppError('Ya existe un contacto con ese telefono', 409)
  }

  return contactRepository.create({
    ...data,
    owner: userId,
  })
}

export async function updateContact(userId, contactId, data) {
  const contact = await contactRepository.updateByIdAndOwner(contactId, userId, data)

  if (!contact) {
    throw new AppError('Contacto no encontrado', 404)
  }

  return contact
}

export async function deleteContact(userId, contactId) {
  const contact = await contactRepository.deleteByIdAndOwner(contactId, userId)

  if (!contact) {
    throw new AppError('Contacto no encontrado', 404)
  }

  const conversations = await conversationRepository.findAllByOwner(userId)
  const related = conversations.filter(item => String(item.contact?._id) === String(contactId))

  await Promise.all(related.map(async (conversation) => {
    await messageRepository.deleteByConversation(conversation._id)
    await conversationRepository.deleteByIdAndOwner(conversation._id, userId)
  }))

  return contact
}
