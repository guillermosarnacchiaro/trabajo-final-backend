import { asyncHandler } from '../utils/asyncHandler.js'
import * as authService from '../services/auth.service.js'

export const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body)
  res.status(201).json(result)
})

export const verifyEmail = asyncHandler(async (req, res) => {
  const user = await authService.verifyEmail(req.params.token)
  res.json({ message: 'Email verificado correctamente', user })
})

export const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body)
  res.json(result)
})
