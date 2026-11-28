# Práctica 8 - Arquitectura MVC y autenticación con JWT

# Autor:
Yuliana Alexandra Mateo, 2025-0909

## Descripción

En esta práctica desarrollé una API REST utilizando Node.js,
Express y MongoDB, aplicando la arquitectura MVC e incorporando
un sistema de autenticación mediante JSON Web Token (JWT).

El proyecto reutiliza la API de productos de la Práctica 7,
separando las responsabilidades del código y agregando
seguridad a las operaciones de creación, actualización
y eliminación de productos.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- Thunder Client
- Visual Studio Code

## Funcionalidades

- Registro de usuarios.
- Validación de correos duplicados.
- Protección de contraseñas mediante hash con bcryptjs.
- Inicio de sesión de usuarios.
- Generación de tokens JWT con duración de una hora.
- Consulta pública de productos.
- Creación, actualización y eliminación de productos
  mediante autenticación JWT.
- Manejo de errores y códigos de estado HTTP.

## Estructura del proyecto

```text
Practica-8-MVC-JWT/
├── controllers/
│   ├── authController.js
│   └── productoController.js
├── middlewares/
│   └── auth.js
├── models/
│   ├── Producto.js
│   └── Usuario.js
├── routes/
│   ├── authRoutes.js
│   └── productoRoutes.js
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Instalación

Instalar las dependencias del proyecto:

```bash
npm install
```

Crear un archivo .env en la raíz del proyecto con las
siguientes variables:

```env
MONGODB_URI=mongodb://localhost:27017/tienda
PORT=3000
JWT_SECRET=COLOCAR_CLAVE_SECRETA_PROPIA
```

La clave secreta debe ser generada de forma segura y
no debe compartirse públicamente.

Iniciar el servidor:

```bash
npm run dev
```

El servidor estará disponible en:

http://localhost:3000

## Endpoints de la API

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | /auth/registro | Registrar usuario | Público |
| POST | /auth/login | Iniciar sesión | Público |
| GET | /productos | Listar productos | Público |
| GET | /productos/:id | Consultar producto | Público |
| POST | /productos | Crear producto | Protegido |
| PUT | /productos/:id | Actualizar producto | Protegido |
| DELETE | /productos/:id | Eliminar producto | Protegido |

## Autenticación JWT

Para acceder a las rutas protegidas, el usuario debe
iniciar sesión y obtener un token JWT.

El token debe enviarse en el encabezado de autorización:

```text
Authorization: Bearer TOKEN
```

El middleware verifica que el token sea válido antes
de permitir la ejecución de la operación solicitada.

## Pruebas realizadas

Las pruebas fueron realizadas utilizando Thunder Client.

| Prueba | Estado HTTP | Resultado |
|---|---|---|
| Registrar usuario nuevo | 201 | Exitoso |
| Registrar correo duplicado | 409 | Exitoso |
| Login correcto | 200 | Exitoso |
| Login con contraseña incorrecta | 401 | Exitoso |
| Consultar productos sin token | 200 | Exitoso |
| Crear producto sin token | 401 | Exitoso |
| Crear producto con token válido | 201 | Exitoso |
| Actualizar producto con token válido | 200 | Exitoso |
| Eliminar producto con token inválido | 401 | Exitoso |
| Eliminar producto con token válido | 200 | Exitoso |

También se verificó mediante MongoDB Compass que las
contraseñas se almacenan en formato hash y no en texto plano.

## Seguridad

El archivo .env y la carpeta node_modules están excluidos
del repositorio mediante el archivo .gitignore.

Las contraseñas no se devuelven en las respuestas de la API.

## Conclusión

Mediante esta práctica pude comprender la importancia de
organizar el código utilizando la arquitectura MVC y de
implementar mecanismos de autenticación para proteger
las operaciones de una API REST.

También aprendí a utilizar bcryptjs para proteger las
contraseñas y JWT para controlar el acceso a las rutas,
logrando una aplicación más organizada, segura y mantenible.