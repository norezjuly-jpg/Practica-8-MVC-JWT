const express = require('express')
const router = express.Router()

// Importar las funciones de autenticación
const {
    registrarUsuario,
    iniciarSesion
} = require('../controllers/authController')

// Ruta para registrar usuarios
router.post('/registro', registrarUsuario)

// Ruta para iniciar sesión
router.post('/login', iniciarSesion)

// Exportar las rutas
module.exports = router