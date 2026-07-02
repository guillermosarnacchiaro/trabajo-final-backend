import { asyncHandler } from '../utils/asyncHandler.js'
import { toPublicUser } from '../services/auth.service.js'

export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: toPublicUser(req.user) })
})
