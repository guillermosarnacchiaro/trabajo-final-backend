import { AppError } from '../utils/appError.js'
import { verifyToken } from '../utils/jwt.js'
import * as userRepository from '../repositories/user.repository.js'

export async function authenticate(req, _res, next) {
  try {
    const header = req.headers.authorization || ''
    const [type, token] = header.split(' ')

    if (type !== 'Bearer' || !token) {
      throw new AppError('Token requerido', 401)
    }

    const payload = verifyToken(token)
    const user = await userRepository.findById(payload.sub)

    if (!user) {
      throw new AppError('Usuario no encontrado', 401)
    }

    req.user = user
    next()
  } catch (error) {
    next(error.statusCode ? error : new AppError('Token invalido o expirado', 401))
  }
}
