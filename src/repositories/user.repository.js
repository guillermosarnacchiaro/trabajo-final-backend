import User from '../models/User.js'

export function create(data) {
  return User.create(data)
}

export function findByEmail(email) {
  return User.findOne({ email: email.toLowerCase().trim() })
}

export function findById(id) {
  return User.findById(id)
}

export function findByVerificationToken(token) {
  return User.findOne({
    emailVerificationToken: token,
    emailVerificationExpires: { $gt: new Date() },
  })
}

export function save(user) {
  return user.save()
}
