import { asyncHandler } from '../utils/asyncHandler.js'
import * as conversationService from '../services/conversation.service.js'

export const listConversations = asyncHandler(async (req, res) => {
  const conversations = await conversationService.listConversations(req.user._id)
  res.json({ conversations })
})

export const getConversation = asyncHandler(async (req, res) => {
  const conversation = await conversationService.getConversation(req.user._id, req.params.id)
  res.json({ conversation })
})

export const createConversation = asyncHandler(async (req, res) => {
  const conversation = await conversationService.createConversation(req.user._id, req.body)
  res.status(201).json({ conversation })
})

export const updateConversation = asyncHandler(async (req, res) => {
  const conversation = await conversationService.updateConversation(req.user._id, req.params.id, req.body)
  res.json({ conversation })
})

export const deleteConversation = asyncHandler(async (req, res) => {
  await conversationService.deleteConversation(req.user._id, req.params.id)
  res.status(204).send()
})

export const listMessages = asyncHandler(async (req, res) => {
  const messages = await conversationService.listMessages(req.user._id, req.params.id)
  res.json({ messages })
})

export const createMessage = asyncHandler(async (req, res) => {
  const message = await conversationService.createMessage(req.user._id, req.params.id, req.body)
  res.status(201).json({ message })
})
