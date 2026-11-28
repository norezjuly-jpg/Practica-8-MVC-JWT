const mongoose = require('mongoose')

// Definir el esquema de usuarios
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

// Exportar el modelo
module.exports = mongoose.model('Usuario', usuarioSchema)