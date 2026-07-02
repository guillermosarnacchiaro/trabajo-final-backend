import Message from '../models/Message.js'

export function findByConversation(conversationId) {
  return Message.find({ conversation: conversationId }).sort({ createdAt: 1 })
}

export function create(data) {
  return Message.create(data)
}

export function deleteByConversation(conversationId) {
  return Message.deleteMany({ conversation: conversationId })
}
