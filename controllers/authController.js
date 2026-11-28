const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// POST - Registrar un usuario
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Validar los campos obligatorios
        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        // aqui se verifica si el correo ya existe
        const usuarioExistente = await Usuario.findOne({ email })

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'El correo ya esta registrado'
            })
        }

        // Generar el hash de la contraseña
        const passwordHash = await bcrypt.hash(password, 10)

        // Guardar el usuario en MongoDB
        const usuario = await Usuario.create({
            nombre,
            email,
            password: passwordHash
        })

        // Responder sin mostrar la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'El correo ya esta registrado'
            })
        }

        res.status(500).json({
            mensaje: 'Error al registrar el usuario'
        })
    }
}

// POST - Iniciar sesión
const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validar los campos obligatorios
        if (!email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        // aqui se busca el usuario por su correo
        const usuario = await Usuario.findOne({ email })

        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        // Comparar la contraseña con el hash almacenado
        const passwordValido = await bcrypt.compare(
            password,
            usuario.password
        )

        if (!passwordValido) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        // Generar el token JWT
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        // Responder con el token y los datos del usuario
        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al iniciar sesion'
        })
    }
}

// Exportar las funciones del controlador
module.exports = {
    registrarUsuario,
    iniciarSesion
}