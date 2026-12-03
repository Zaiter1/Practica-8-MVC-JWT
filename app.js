//Miguel Zaiter 2025-0928

//carga las variables del entorno del archivo .env
require('dotenv').config()

//importa las dependecias 
const express = require('express')
const mongoose = require('mongoose')

//importa las rutas del producto 
const productoRoutes=require('./routes/productoRoutes')

//importa las rutas de autenticacion
const authRoutes = require('./routes/authRoutes')

//crea una instancia de express
const app = express()

//permite recibir datos en formato json
app.use(express.json())

//monta las rutas del producto 
app.use('/productos', productoRoutes)

//monta las rutas de autenticacion
app.use('/auth', authRoutes)

//funcion para conectar a mongodb
async function conectarMongoDb(){

    try{

        //establece la conexion utilizando la uri del archivo .env
        await mongoose.connect(process.env.MONGODB_URI)

        console.log('Conexion exitosa a MongoDb')
    
    }catch(error){

        //muestra un mensaje si falla la conexion
        console.error('Error al conectar con MongoDb',error.message)

        //detiene la aplicacion si falta la conexion
        process.exit(1)
    }
}

//Obtiene el puerto del archivo .env o utilza 3000 por defecto
const PORT = process.env.PORT || 3000

//funcion para iniciar el servidor 
async function iniciarServidor(){

    //espera la conexion a mongodb
    await conectarMongoDb()
    
    //inicia el servidor 
    app.listen(PORT,()=>{
        console.log(`Servidor ejecutandose en http://localhost:${PORT}`)
    })    
}

iniciarServidor()