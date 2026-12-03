# Práctica 8 — Arquitectura MVC y autenticación con JWT

API REST de productos desarrollada con Node.js, Express y MongoDB, utilizando la arquitectura MVC y autenticación mediante JSON Web Token (JWT).

## Autor

- Miguel Zaiter
- Matrícula: 2025-0928
- Asignatura: Programación Web

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- bcryptjs
- jsonwebtoken
- Postman
- Git y GitHub

## Funcionalidades

- Arquitectura MVC.
- Registro de usuarios.
- Protección de contraseñas mediante bcrypt.
- Inicio de sesión con generación de JWT.
- Tokens con expiración de una hora.
- Middleware de autenticación.
- Operaciones CRUD de productos.
- Validación de datos y manejo de errores.

## Endpoints

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | /auth/registro | Registrar usuario | Público |
| POST | /auth/login | Iniciar sesión | Público |
| GET | /productos | Listar productos | Público |
| GET | /productos/:id | Obtener producto por ID | Público |
| POST | /productos | Crear producto | Requiere JWT |
| PUT | /productos/:id | Actualizar producto | Requiere JWT |
| DELETE | /productos/:id | Eliminar producto | Requiere JWT |

## Instalación y ejecución

1. Clonar el repositorio.
2. Instalar las dependencias con `npm install`.
3. Crear un archivo `.env` en la raíz del proyecto.
4. Configurar las variables de entorno:

   - `MONGODB_URI`: cadena de conexión a MongoDB.
   - `PORT`: puerto del servidor.
   - `JWT_SECRET`: clave secreta para firmar los tokens.

5. Ejecutar `npm run dev` para iniciar el servidor en modo desarrollo o `npm start` para iniciarlo normalmente.

## Autenticación

Para acceder a las rutas protegidas, el usuario debe registrarse e iniciar sesión para obtener un token JWT.

El token debe enviarse en el encabezado Authorization con el formato:

`Authorization: Bearer TU_TOKEN`

## Seguridad

Las contraseñas se almacenan mediante hashes generados con bcryptjs. La clave secreta JWT y las credenciales de MongoDB se mantienen en variables de entorno y no se incluyen en el repositorio.

## Metodología de desarrollo

Se utilizó Git Flow para organizar el desarrollo mediante ramas feature y las ramas developer, qa y main.