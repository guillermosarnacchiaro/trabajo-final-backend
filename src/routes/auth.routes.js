import { Router } from 'express'
import { body, param } from 'express-validator'
import * as authController from '../controllers/auth.controller.js'
import { validate } from '../middleware/validate.middleware.js'

const router = Router()

router.post(
  '/register',
  [
    body('displayName').trim().isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),
    body('email').isEmail().withMessage('Email invalido').normalizeEmail(),
    body('password').isLength({ min: 6 }).withMessage('La password debe tener al menos 6 caracteres'),
    validate,
  ],
  authController.register
)

router.get(
  '/verify-email/:token',
  [
    param('token').isLength({ min: 20 }).withMessage('Token invalido'),
    validate,
  ],
  authController.verifyEmail
)

router.post(
  '/resend-verification',
  [
    body('email').isEmail().withMessage('Email invalido').normalizeEmail(),
    validate,
  ],
  authController.resendVerificationEmail
)

router.post(
  '/forgot-password',
  [
    body('email').isEmail().withMessage('Email invalido').normalizeEmail(),
    validate,
  ],
  authController.forgotPassword
)

router.post(
  '/reset-password',
  [
    body('token').isLength({ min: 20 }).withMessage('Token invalido'),
    body('password').isLength({ min: 6 }).withMessage('La password debe tener al menos 6 caracteres'),
    validate,
  ],
  authController.resetPassword
)

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Email invalido').normalizeEmail(),
    body('password').notEmpty().withMessage('Password requerida'),
    validate,
  ],
  authController.login
)

export default router
