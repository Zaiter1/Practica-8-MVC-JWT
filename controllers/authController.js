//Miguel Zaiter 2025-0928

//importa bcrypt y el modelo de usuario
const bcrypt = require('bcryptjs')
const Usuario = require('../models/Usuario')

//funcion para registrar un usuario
const registrarUsuario = async (req, res) => {

    try {

        //obtiene los datos enviados en el cuerpo de la peticion
        const { nombre, email, password } = req.body

        //valida que todos los campos sean obligatorios
        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        //verifica si el correo ya esta registrado
        const usuarioExistente = await Usuario.findOne({ email })

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'El correo ya esta registrado'
            })
        }

        //genera un hash de la contraseña
        const passwordHash = await bcrypt.hash(password, 10)

        //crea el usuario en mongodb
        const usuario = await Usuario.create({
            nombre,
            email,
            password: passwordHash
        })

        //devuelve los datos del usuario sin la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })

    } catch (error) {

        //controla errores de correo duplicado en mongodb
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'El correo ya esta registrado'
            })
        }

        //controla errores de validacion
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                mensaje: 'Datos del usuario no validos'
            })
        }

        //controla errores internos del servidor
        res.status(500).json({
            mensaje: 'Error al registrar el usuario'
        })
    }
}

//exporta las funciones del controlador
module.exports = {
    registrarUsuario
}