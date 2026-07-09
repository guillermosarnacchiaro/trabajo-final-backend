import { Router } from 'express'
import { body, param } from 'express-validator'
import { authenticate } from '../middleware/auth.middleware.js'
import { validate } from '../middleware/validate.middleware.js'
import * as conversationController from '../controllers/conversation.controller.js'

const router = Router()

router.use(authenticate)

router.get('/', conversationController.listConversations)

router.post(
  '/',
  [
    body('contactId').isInt({ min: 1 }).withMessage('contactId invalido'),
    body('title').optional().trim().isLength({ min: 2 }).withMessage('Titulo invalido'),
    validate,
  ],
  conversationController.createConversation
)

router.get(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('ID invalido'), validate],
  conversationController.getConversation
)

router.put(
  '/:id',
  [
    param('id').isInt({ min: 1 }).withMessage('ID invalido'),
    body('title').optional().trim().isLength({ min: 2 }).withMessage('Titulo invalido'),
    validate,
  ],
  conversationController.updateConversation
)

router.delete(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('ID invalido'), validate],
  conversationController.deleteConversation
)

router.get(
  '/:id/messages',
  [param('id').isInt({ min: 1 }).withMessage('ID invalido'), validate],
  conversationController.listMessages
)

router.post(
  '/:id/messages',
  [
    param('id').isInt({ min: 1 }).withMessage('ID invalido'),
    body('text').trim().isLength({ min: 1, max: 1000 }).withMessage('El mensaje no puede estar vacio'),
    body('sender').optional().isIn(['user', 'contact']).withMessage('Sender invalido'),
    validate,
  ],
  conversationController.createMessage
)

export default router
