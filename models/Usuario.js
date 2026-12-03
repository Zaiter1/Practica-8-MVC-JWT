//Miguel Zaiter 2025-0928

//importa mongoose
const mongoose = require('mongoose')

//define la estructura del usuario
const usuarioSchema = new mongoose.Schema({

    nombre: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    }
})

//crea y exporta el modelo de usuario
module.exports = mongoose.model('Usuario', usuarioSchema)