require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()

// Middleware para recibir datos JSON
app.use(express.json())

// Importar y configurar las rutas
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// Configurar el puerto
const PORT = process.env.PORT || 3000

// Se verifica la clave secreta JWT
if (!process.env.JWT_SECRET) {
    console.error('Falta configurar JWT_SECRET en el archivo .env')
    process.exit(1)
}

// Conectar con MongoDB e iniciar el servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexion exitosa a MongoDB')

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB:', error.message)
    })