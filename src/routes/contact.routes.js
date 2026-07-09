import { Router } from 'express'
import { body, param } from 'express-validator'
import { authenticate } from '../middleware/auth.middleware.js'
import { validate } from '../middleware/validate.middleware.js'
import * as contactController from '../controllers/contact.controller.js'

const router = Router()

router.use(authenticate)

router.get('/', contactController.listContacts)

router.get(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('ID invalido'), validate],
  contactController.getContact
)

router.post(
  '/',
  [
    body('name').trim().isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),
    body('phone').trim().isLength({ min: 6 }).withMessage('Telefono invalido'),
    body('email').optional({ checkFalsy: true }).isEmail().withMessage('Email invalido').normalizeEmail(),
    body('avatarColor').optional().isHexColor().withMessage('Color invalido'),
    validate,
  ],
  contactController.createContact
)

router.put(
  '/:id',
  [
    param('id').isInt({ min: 1 }).withMessage('ID invalido'),
    body('name').optional().trim().isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),
    body('phone').optional().trim().isLength({ min: 6 }).withMessage('Telefono invalido'),
    body('email').optional({ checkFalsy: true }).isEmail().withMessage('Email invalido').normalizeEmail(),
    body('avatarColor').optional().isHexColor().withMessage('Color invalido'),
    validate,
  ],
  contactController.updateContact
)

router.delete(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('ID invalido'), validate],
  contactController.deleteContact
)

export default router
