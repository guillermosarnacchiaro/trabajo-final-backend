# Backend - WhatsApp Final

API REST hecha con Node.js, Express y MySQL para el trabajo integrador final full-stack.

Este repositorio corresponde solo al backend. El frontend React se entrega en otro repositorio separado.

## Tecnologias

- Node.js + Express
- MySQL + mysql2
- bcryptjs para hash de passwords con algoritmo bcrypt
- JWT Bearer Token con expiracion
- Nodemailer para verificacion por email
- dotenv para variables de entorno
- Arquitectura en capas: routes, controllers, services, repositories

## Instalacion

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

La API corre por defecto en:

```txt
http://localhost:4000
```

## Variables de entorno

```env
PORT=4000
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=
MYSQL_DATABASE=whatsapp_final
JWT_SECRET=cambiar_este_secreto_en_produccion
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:5173
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM="WhatsApp Final <no-reply@example.com>"
```

Si no se configura SMTP, nodemailer usa `jsonTransport` y muestra el email generado por consola. En desarrollo, el registro tambien devuelve `verificationUrl`.

## Usuario de prueba

Para crear datos de prueba:

```bash
npm run seed
```

Credenciales:

```txt
Email: demo@whatsapp-final.com
Password: Demo1234
```

Ese usuario queda con email ya verificado.

## Endpoints

### Health

```http
GET /api/health
```

### Auth

```http
POST /api/auth/register
Content-Type: application/json

{
  "displayName": "Guille",
  "email": "guille@example.com",
  "password": "123456"
}
```

```http
GET /api/auth/verify-email/:token
```

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "guille@example.com",
  "password": "123456"
}
```

Respuesta de login:

```json
{
  "accessToken": "jwt...",
  "user": {
    "id": "...",
    "displayName": "Guille",
    "email": "guille@example.com",
    "isEmailVerified": true
  }
}
```

### Usuarios

Requiere header:

```http
Authorization: Bearer <token>
```

```http
GET /api/users/me
```

### Contactos

Todas las rutas requieren JWT.

```http
GET /api/contacts
```

```http
GET /api/contacts/:id
```

```http
POST /api/contacts
Content-Type: application/json

{
  "name": "Sofia",
  "email": "sofia@example.com",
  "phone": "1199998888",
  "avatarColor": "#00a884"
}
```

```http
PUT /api/contacts/:id
Content-Type: application/json

{
  "name": "Sofia Actualizada",
  "phone": "1177776666"
}
```

```http
DELETE /api/contacts/:id
```

### Conversaciones

Todas las rutas requieren JWT.

```http
GET /api/conversations
```

```http
POST /api/conversations
Content-Type: application/json

{
  "contactId": "id_del_contacto",
  "title": "Chat con Sofia"
}
```

```http
GET /api/conversations/:id
```

```http
PUT /api/conversations/:id
Content-Type: application/json

{
  "title": "Nuevo titulo"
}
```

```http
DELETE /api/conversations/:id
```

### Mensajes

Todas las rutas requieren JWT.

```http
GET /api/conversations/:id/messages
```

```http
POST /api/conversations/:id/messages
Content-Type: application/json

{
  "text": "Hola!",
  "sender": "user"
}
```

`sender` puede ser `user` o `contact`.

## Estructura

```txt
src/
  config/db.js
  controllers/
  middleware/
  repositories/
  routes/
  services/
  utils/
```

## Deploy

Para desplegar en Render, Railway o similar:

1. Crear una base MySQL.
2. Configurar las variables de entorno.
3. Build command: `npm install`
4. Start command: `npm start`
5. Agregar la URL del frontend en `FRONTEND_URL`.

## Entregables

Completar al entregar:

```txt
Repo Backend:
Repo Frontend:
Backend URL:
Frontend URL:
Usuario de prueba:
Password:
```
