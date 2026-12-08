const { Router } = require('express');
const { check } = require('express-validator');
const router = Router();

const { createUser, renewToken, loginUser } = require('../controllers/auth');
const { fieldValidator } = require('../middlewares/fields-validator');
const { validarJWT } = require('../middlewares/validar-jwt')

router.post(
    '/new',
    [
        check('name', 'El nombre es obligatorio').not().isEmpty(),
        check('email', 'El email es obligatorio').isEmail(),
        check('password', 'La contraseña es obligatoria y debe de ser de 6 caracteres').isLength({ min: 6 }),
        fieldValidator
    ],
    createUser)

router.get('/renew', validarJWT, renewToken)

router.post('/',
    [
        check('email', 'El email es obligatorio').isEmail(),
        check('password', 'La contraseña es obligatoria y debe de ser de 6 caracteres').isLength({ min: 6 }),
        fieldValidator
    ],
    loginUser)

module.exports = router;