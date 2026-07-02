import Conversation from '../models/Conversation.js'

export function findAllByOwner(ownerId) {
  return Conversation.find({ owner: ownerId })
    .populate('contact')
    .sort({ updatedAt: -1 })
}

export function findByIdAndOwner(id, ownerId) {
  return Conversation.findOne({ _id: id, owner: ownerId }).populate('contact')
}

export function findByContactAndOwner(contactId, ownerId) {
  return Conversation.findOne({ contact: contactId, owner: ownerId }).populate('contact')
}

export function create(data) {
  return Conversation.create(data)
}

export function updateByIdAndOwner(id, ownerId, data) {
  return Conversation.findOneAndUpdate(
    { _id: id, owner: ownerId },
    data,
    { new: true, runValidators: true }
  ).populate('contact')
}

export function deleteByIdAndOwner(id, ownerId) {
  return Conversation.findOneAndDelete({ _id: id, owner: ownerId })
}

export function deleteByContactAndOwner(contactId, ownerId) {
  return Conversation.deleteMany({ contact: contactId, owner: ownerId })
}
