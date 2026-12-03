//Miguel Zaiter 2025-0928

//importa jsonwebtoken
const jwt = require('jsonwebtoken')

//middleware para verificar el token
//next permite continuar hacia el controlador
const verificarToken = (req, res, next) => {

    //obtiene el encabezado de autorizacion
    const encabezado = req.headers.authorization

    //verifica que exista y tenga el formato correcto
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token no proporcionado'
        })
    }

    //extrae el token del encabezado
    const token = encabezado.split(' ')[1]

    try {

        //verifica el token utilizando la clave secreta
        const datos = jwt.verify(token, process.env.JWT_SECRET)

        //guarda los datos del usuario en la peticion
        req.usuario = datos

        //permite continuar hacia el controlador
        next()

    } catch (error) {

        //rechaza tokens invalidos o expirados
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        })
    }
}

//exporta el middleware
module.exports = verificarToken