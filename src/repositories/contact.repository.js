import Contact from '../models/Contact.js'

export function findAllByOwner(ownerId) {
  return Contact.find({ owner: ownerId }).sort({ updatedAt: -1 })
}

export function findByIdAndOwner(id, ownerId) {
  return Contact.findOne({ _id: id, owner: ownerId })
}

export function findByPhoneAndOwner(phone, ownerId) {
  return Contact.findOne({ phone, owner: ownerId })
}

export function create(data) {
  return Contact.create(data)
}

export function updateByIdAndOwner(id, ownerId, data) {
  return Contact.findOneAndUpdate(
    { _id: id, owner: ownerId },
    data,
    { new: true, runValidators: true }
  )
}

export function deleteByIdAndOwner(id, ownerId) {
  return Contact.findOneAndDelete({ _id: id, owner: ownerId })
}
