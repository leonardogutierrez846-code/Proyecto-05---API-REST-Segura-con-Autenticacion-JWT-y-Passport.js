Proyecto de autenticación JWT
# API RESTful con Autenticación JWT

## Descripción

Proyecto desarrollado con Node.js y Express que implementa un sistema de autenticación y autorización segura mediante JSON Web Tokens (JWT). La API permite registrar usuarios, iniciar sesión y acceder a rutas protegidas utilizando Passport.js con estrategia JWT.

El proyecto aplica buenas prácticas de seguridad basadas en OWASP, incluyendo hash de contraseñas con bcrypt, validación de entradas, uso de variables de entorno y protección de cabeceras HTTP con Helmet.

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Passport-JWT
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- express-validator
- helmet
- Postman

## Instalación del proyecto
### 1. Entrar al proyecto
```bash
cd api-auth-jwt
```
### 2. Instalar dependencias
```bash
npm install
```

## Variables de entorno
Crear un archivo `.env` en la raíz del proyecto con la siguiente configuración:
```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/authdb
JWT_SECRET=mi_secreto_super_seguro
JWT_EXPIRES=1h
```

## Ejecutar el proyecto
### Modo desarrollo
```bash
npm run dev
```
### Modo producción
```bash
npm start
```

## Endpoints principales
### Registro de usuario
```http
POST /api/auth/register
```
Body:
```json
{
  "nombre": "Leonardo",
  "email": "leo@gmail.com",
  "password": "123456"
}
```
### Inicio de sesión
```http
POST /api/auth/login
```
Body:
```json
{
  "email": "leo@gmail.com",
  "password": "123456"
}
```
### Ruta protegida
```http
GET /api/users/me
```
Header requerido:
```http
Authorization: Bearer TOKEN
```

## Características de seguridad implementadas
- Contraseñas protegidas mediante hash bcrypt
- Autenticación basada en JWT
- Expiración de tokens
- Protección de rutas con Passport.js
- Validación de entradas con express-validator
- Variables sensibles almacenadas en `.env`
- Uso de Helmet para seguridad HTTP
- Mensajes genéricos de autenticación
- No exposición de contraseñas ni datos sensibles

## Pruebas realizadas
Las pruebas de los endpoints fueron realizadas con Postman, verificando:
- Registro exitoso
- Inicio de sesión
- Acceso a rutas protegidas con token válido
- Acceso denegado sin token
- Acceso denegado con token inválido

## Recomendaciones de seguridad
- Utilizar HTTPS en entornos de producción
- No compartir el archivo `.env`
- Mantener actualizado Node.js y las dependencias
- Utilizar secretos JWT seguros
