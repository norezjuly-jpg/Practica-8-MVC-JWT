const jwt = require('jsonwebtoken')

// Middleware para verificar el token JWT
const verificarToken = (req, res, next) => {

    // Obtener el encabezado de autorización
    const authorization = req.headers.authorization

    // Verificar que exista y tenga el formato Bearer
    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token no proporcionado'
        })
    }

    // Extraer el token
    const token = authorization.split(' ')[1]

    try {
        // se verifica el token con la clave secreta
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        // se guardan los datos del usuario en la solicitud
        req.usuario = decoded

        next()

    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        })
    }
}

// Exportar el middleware
module.exports = verificarToken