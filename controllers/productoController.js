const Producto = require('../models/Producto')

// GET - Listar todos los productos
const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.status(200).json(productos)
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        })
    }
}

// GET - Obtener un producto por ID
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json(producto)

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                mensaje: 'Id no valido'
            })
        }

        res.status(500).json({
            mensaje: 'Error al obtener el producto'
        })
    }
}

// POST - Crear un producto
const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar los campos obligatorios
        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        // Guardar el producto en MongoDB
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio
        })

        res.status(201).json(nuevoProducto)

    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                mensaje: 'Datos del producto no validos'
            })
        }

        res.status(500).json({
            mensaje: 'Error al crear el producto'
        })
    }
}

// PUT - Actualizar un producto
const actualizarProducto = async (req, res) => {
    try {
        const id = req.params.id
        const { nombre, descripcion, precio } = req.body

        // Validar los campos obligatorios
        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        // Buscar y actualizar el producto
        const productoActualizado = await Producto.findByIdAndUpdate(
            id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json(productoActualizado)

    } catch (error) {
        if (error.name === 'CastError' && error.path === '_id') {
            return res.status(400).json({
                mensaje: 'Id no valido'
            })
        }

        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({
                mensaje: 'Datos del producto no validos'
            })
        }

        res.status(500).json({
            mensaje: 'Error al actualizar el producto'
        })
    }
}

// DELETE - Eliminar un producto
const eliminarProducto = async (req, res) => {
    try {
        const id = req.params.id

        // Buscar y eliminar el producto
        const productoEliminado = await Producto.findByIdAndDelete(id)

        if (!productoEliminado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                mensaje: 'Id no valido'
            })
        }

        res.status(500).json({
            mensaje: 'Error al eliminar el producto'
        })
    }
}

// Exportar las funciones del controlador
module.exports = {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}