//Miguel Zaiter 2025-0928

//importa express
const express= require('express')

//crea una instancia del router de express
const router = express.Router()

//Importa las funciones del controlador de productos 
const {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto

}= require('../controllers/productoController')

//importa el middleware de autenticacion
const verificarToken = require('../middlewares/auth')

//GET - todos los productos
router.get('/',listarProductos)

//GET - productos por id
router.get('/:id',obtenerProducto)

//POST - crear producto 
router.post('/',verificarToken,crearProducto)

//PUT - actualizar producto 
router.put('/:id',verificarToken,actualizarProducto)

//DELETE- eliminar producto 
router.delete('/:id',verificarToken,eliminarProducto)


//se exporta el router para usarlo en app.js
module.exports = router