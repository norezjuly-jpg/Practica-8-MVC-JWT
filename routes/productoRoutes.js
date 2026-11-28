const express = require('express')
const router = express.Router()

// Importar las funciones del controlador
const {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// Importar el middleware de autenticacion
const verificarToken = require('../middlewares/auth')

// Rutas públicas
router.get('/', listarProductos)
router.get('/:id', obtenerProducto)

// Rutas protegidas con JWT
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

// Exportar las rutas
module.exports = router