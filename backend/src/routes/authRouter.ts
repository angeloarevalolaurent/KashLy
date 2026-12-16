import { Router } from "express";
import { body, param } from "express-validator";

import { handleInputError } from "../middleware/validation";
import { AuthController } from "../controllers/AuthController";
import { limiter } from "../config/limiter";
import { authenticate } from "../middleware/auth";

const router = Router()
//router.use(limiter)

router.post('/create-account',
    body('name')
        .notEmpty().withMessage('El nombre no puede ir vacio'),
    body('password')
        .isLength({ min: 8 }).withMessage('El password es muy corto, mínimo 8 caracteres'),
    body('email')
        .optional({ values: 'falsy' })
        .isEmail().withMessage('E-mail no válido'),
    body('phone')
        .optional({ values: 'falsy' })
        .matches(/^\+[1-9]\d{7,14}$/)
        .withMessage('Número de teléfono no válido, incluye el código de país (ej. +51987654321)'),
    body().custom((_, { req }) => {
        if (!req.body.email && !req.body.phone) {
            throw new Error('Debes proporcionar un correo electrónico o un número de teléfono')
        }
        return true
    }),
    handleInputError,
    AuthController.createAccount
)


router.post('/confirm-account',
    body('token')
        .notEmpty().withMessage('El token no puede ir vacío')
        .isLength({ min: 6, max: 6 }).withMessage('El token debe tener 6 caracteres'),
    handleInputError,
    AuthController.confirmAccount
)

router.post('/login',
    body('email')
        .optional({ values: 'falsy' })
        .isEmail().withMessage('E-mail no válido'),
    body('phone')
        .optional({ values: 'falsy' })
        .matches(/^\+[1-9]\d{7,14}$/)
        .withMessage('Número de teléfono no válido, incluye el código de país (ej. +51987654321)'),
    body('password')
        .notEmpty().withMessage('El password no puede ir vacio'),
    body().custom((_, { req }) => {
        if (!req.body.email && !req.body.phone) {
            throw new Error('Debes proporcionar un correo electrónico o un número de teléfono')
        }
        return true
    }),
    handleInputError,
    AuthController.login
)

router.post('/forgot-password',
    body('email')
        .optional({ values: 'falsy' })
        .isEmail().withMessage('E-mail no válido'),
    body('phone')
        .optional({ values: 'falsy' })
        .matches(/^\+[1-9]\d{7,14}$/)
        .withMessage('Número de teléfono no válido, incluye el código de país (ej. +51987654321)'),
    body().custom((_, { req }) => {
        if (!req.body.email && !req.body.phone) {
            throw new Error('Debes proporcionar un correo electrónico o un número de teléfono')
        }
        return true
    }),
    handleInputError,
    AuthController.forgotPassword
)


router.post('/validate-token',
    body('token')
        .trim()
        .notEmpty().withMessage('El token no puede ir vacío')
        .isLength({ min: 6, max: 6 }).withMessage('Token no válido'),
    handleInputError,
    AuthController.validateToken
)

router.post('/reset-password/:token',
    param('token')
        .notEmpty().withMessage('El token no puede ir vacío')
        .isNumeric().withMessage('El token debe ser numérico')
        .isLength({ min: 6, max: 6 }).withMessage('Token no válido'),
    body('password')
        .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres'),
    handleInputError,
    AuthController.resetPasswordWithToken
)

router.get('/user',
    authenticate,
    AuthController.user
)

router.post('/update-password',
    authenticate,
    body('current_password')
        .notEmpty().withMessage('El password actual no puede ir vacio'),
    body('password')
        .isLength({min: 8}).withMessage('El password nuevo es muy corto, mínimo 8 caracteres'),
    handleInputError,
    AuthController.updateCurrentUserPassword
)


router.post('/check-password',
    authenticate,
    body('password')
        .notEmpty().withMessage('El password actual no puede ir vacio'),
    handleInputError,
    AuthController.checkPassword
)

router.put('/user',
    authenticate,
    body('name')
        .notEmpty().withMessage('El nombre no puede ir vacio'),
    body('email')
        .optional({ values: 'falsy' })
        .isEmail().withMessage('E-mail no válido'),
    body('phone')
        .optional({ values: 'falsy' })
        .matches(/^\+[1-9]\d{7,14}$/)
        .withMessage('Teléfono no válido. Usa formato internacional (ej. +51987654321)'),
    handleInputError,
    AuthController.updateUser
)
export default router