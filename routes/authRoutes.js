//Miguel Zaiter 2025-0928

//importa express
const express = require('express')

//crea una instancia del router
const router = express.Router()

//importa la funcion del controlador de autenticacion
const { registrarUsuario } = require('../controllers/authController')

//POST - registrar un usuario
router.post('/registro', registrarUsuario)

//exporta el router
module.exports = router