import { asyncHandler } from '../utils/asyncHandler.js'
import * as contactService from '../services/contact.service.js'

export const listContacts = asyncHandler(async (req, res) => {
  const contacts = await contactService.listContacts(req.user._id)
  res.json({ contacts })
})

export const getContact = asyncHandler(async (req, res) => {
  const contact = await contactService.getContact(req.user._id, req.params.id)
  res.json({ contact })
})

export const createContact = asyncHandler(async (req, res) => {
  const contact = await contactService.createContact(req.user._id, req.body)
  res.status(201).json({ contact })
})

export const updateContact = asyncHandler(async (req, res) => {
  const contact = await contactService.updateContact(req.user._id, req.params.id, req.body)
  res.json({ contact })
})

export const deleteContact = asyncHandler(async (req, res) => {
  await contactService.deleteContact(req.user._id, req.params.id)
  res.status(204).send()
})
