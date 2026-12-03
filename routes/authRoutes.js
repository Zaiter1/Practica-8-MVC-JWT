//Miguel Zaiter 2025-0928

//importa express
const express = require('express')

//crea una instancia del router
const router = express.Router()

//importa las funciones del controlador de autenticacion
const {
    registrarUsuario,
    iniciarSesion
} = require('../controllers/authController')

//POST - registrar un usuario
router.post('/registro', registrarUsuario)

//POST - iniciar sesion
router.post('/login', iniciarSesion)

//exporta el router
module.exports = router