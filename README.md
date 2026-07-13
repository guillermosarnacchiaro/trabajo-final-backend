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
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=tu-login-smtp-de-brevo
SMTP_PASS=tu-clave-smtp-de-brevo
SMTP_FROM="WhatsApp Final <tu-email-verificado-en-brevo>"
```

Para correo real se recomienda Brevo SMTP. El email usado en `SMTP_FROM` tiene que estar verificado como remitente en Brevo. Si falta `SMTP_USER` o `SMTP_PASS`, nodemailer usa `jsonTransport`: no envia correo real, muestra el email/link por consola y en desarrollo el registro devuelve `verificationUrl` para poder probar la verificacion desde el frontend.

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
POST /api/auth/resend-verification
Content-Type: application/json

{
  "email": "guille@example.com"
}
```

```http
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "guille@example.com"
}
```

```http
POST /api/auth/reset-password
Content-Type: application/json

{
  "token": "token_del_email",
  "password": "Nueva123"
}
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
