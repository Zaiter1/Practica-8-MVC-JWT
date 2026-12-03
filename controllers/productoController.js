//Miguel Zaiter 2025-0928
//Practica 8

//Importamos mongoose y el modelo del producto 
const mongoose=require('mongoose')
const Producto = require ('../models/Producto')

//GET- listar los productos
const listarProductos=async(req,res)=> {

    try {

        //Obtiene todos los productos que estan almacenados en mongodb
        const productos = await Producto.find()

        //devuelve http 200 con la lista de los productos
        res.status(200).json(productos)

    }catch(error){

        //devuelve http 500 si ocurre un error inesperado 
        res.status(500).json({
            mensaje: 'Error al obtener productos'
        })
    }
}

//Get - Obtener producto por id

const obtenerProducto =async(req,res) => {
    try{
        //obtiene el id enviado mediante la url 
        const id = req.params.id
        
        //verifica que el id tenga un formato valido de mongodb
        if(!mongoose.isObjectIdOrHexString(id)){
       
            return res.status(400).json({
                mensaje: 'Id invalido'
            })
        }

        //busca el producto mediante su id
        const producto=await Producto.findById(id)

        //devuelve http 404 si el producto no existe 
        if(!producto){
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        //devuelve los datos del producto encontrado 
        res.status(200).json(producto)

    } catch(error){

        res.status(500).json({
            mensaje:'Error al obtener producto'
        })
    }
}

//POST - crear nuevo producto 
const crearProducto=async (req,res)=> {
    try {

        //obtiene los datos enviados por el cliente
        const {nombre, descripcion,precio} = req.body

        //valida que los cambios obligatorios esten completos 
        if (!nombre || !descripcion || precio == null) {
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }

        //crea y almacena el producto en mongodb
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio
        })

        //devuelve http 201 con el producto creado 
        res.status(201).json(nuevoProducto)

    }catch (error){

        //captura errores de validacion o conversion de datos
        if(!error.name ==='ValidationError'|| error.name === 'CastError'){
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }

        res.status(500).json({
            mensaje: 'Error al crear el producto'
        })
    }
}

//PUT - actualizar un producto
const actualizarProducto = async (req,res) => {
    try {

        //obtiene el id del producto 
        const id= req.params.id

        //verifica que el id tenga un formato valido 
        if(!mongoose.isObjectIdOrHexString(id)){
            return res.status(400).json({
                mensaje: 'Id invalido'
            })
        }

        //obtiene los nuevo datos enviados por el cliente 
        const {nombre,descripcion,precio}=req.body

        //valida los campos obligatorios 
        if(!nombre||!descripcion||precio==null){
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }

        //busca y actualiza el producto en mongodb
        //new:true devuelve el producto actualizado 
        //runValidators: true aplica las validaciones del schema
        const producto = await Producto.findByIdAndUpdate(
            id,{nombre,descripcion,precio},
            {new: true, runValidators:true}
        )

        //devuelve http 404 si el producto no existe
        if(!producto){
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        //devuelve el producto actualizado 
        res.status(200).json({
            mensaje: 'Producto actualizado correctamente',
            producto
        })

    }catch(error){

        //captura errores de validacion o conversion de datos
        if(!error.name === 'ValidationError' || error.name==='CastError'){
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }

        res.status(500).json({
            mensaje:'Error al actualizar el producto'
        })
    }
}


//DELETE -eliminar producto 

const eliminarProducto=async (req,res) => {

    try {

        //obtiene el id
        const id= req.params.id

        //verifica que el id tenga un formato valido 

        if(!mongoose.isObjectIdOrHexString(id)){
            return res.status(400).json({
                mensaje:'Id invalido'
            })
        }

        //busca y elimina el producto de mongodb
        const producto= await Producto.findByIdAndDelete(id)

        //devuelve http 404 si el producto no existe
        if(!producto){
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        //devuelve el mensaje de confirmacion
        res.status(200).json({
            mensaje: 'Producto eliminado correctamente',producto 
        })

    }catch(error){

        res.status(500).json({
            mensaje: 'Error al eliminar el producto '
        })
    }
}

//exporta las funciones para reutilizarlas en las rutas
module.exports={
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}