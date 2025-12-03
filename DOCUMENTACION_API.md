# DOCUMENTACIÓN DE LA API — Portable Bag

## Propósito
Esta API proporciona los servicios web necesarios para el funcionamiento del proyecto *Portable Bag*: aplicación web para la venta de maletas para motocicletas.

---

## Autenticación

- Los endpoints bajo `/api/usuarios` son públicos.
- Los endpoints bajo `/api/carrito` y `/api/pedidos` requieren autenticación JWT.
- Para acceder a rutas protegidas, incluir en el encabezado HTTP:
  ```
  Authorization: Bearer <token>
  ```

---

## Endpoints

### Salud
| Método | Endpoint | Descripción           |
|--------|----------|-----------------------|
| `GET`  | `/api`   | Mensaje de bienvenida |

**Respuesta (200 OK)**  
```json
{ "mensaje": "API Portable Bag activa" }
```

---

### Usuarios (público)

#### `POST /api/usuarios/registrar`
Registra un nuevo cliente.

**Cuerpo (JSON)**  
```json
{ "nombre": "Nombre", "email": "email@example.com", "password": "123456" }
```

**Respuesta (201)**  
```json
{ "mensaje": "Usuario registrado exitosamente", "usuario": { "id": 1, "nombre": "Nombre", "email": "email@example.com" } }
```

**Errores**  
- `400`: `{ "error": "Todos los campos son obligatorios" }`  
- `400`: `{ "error": "El correo ya está registrado" }`

---

#### `POST /api/usuarios/login`
Inicia sesión.

**Cuerpo (JSON)**  
```json
{ "email": "email@example.com", "password": "123456" }
```

**Respuesta (200)**  
```json
{ "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxx", "usuario": { "id": 1, "nombre": "Nombre" } }
```

**Errores**  
- `400`: `{ "error": "Email y contraseña son obligatorios" }`  
- `401`: `{ "error": "Credenciales incorrectas" }`

---

### Productos (público)

#### `GET /api/productos`
Lista todos los productos activos.

**Respuesta (200)**  
```json
[
  {
    "id": 1,
    "nombre": "Maleta Lateral Derecha",
    "descripcion": "Capacidad 25L, impermeable",
    "precio": 120000.00,
    "imagen": "maleta_der.jpg",
    "stock": 10,
    "activo": 1
  }
]
```

#### `GET /api/productos/:id`
Obtiene producto por ID.

**Respuesta (200)**: objeto del producto  
**Error (404)**: `{ "error": "Producto no encontrado" }`

---

### Carrito (requiere JWT)

#### `GET /api/carrito`
Obtiene carrito del usuario.

**Encabezado requerido**  
```
Authorization: Bearer <token>
```

**Respuesta (200)**  
```json
{ "items": [ { "productoId": 1, "cantidad": 2 } ], "total": 240000 }
```

---

#### `POST /api/carrito`
Agrega producto al carrito.

**Cuerpo (JSON)**  
```json
{ "productoId": 1, "cantidad": 1 }
```

**Respuesta (200)**  
```json
{ "mensaje": "Producto agregado al carrito", "carrito": [ { "productoId": 1, "cantidad": 2 } ] }
```

---

#### `DELETE /api/carrito/:productoId`
Elimina producto del carrito.

**Respuesta (200)**  
```json
{ "mensaje": "Producto eliminado", "carrito": [] }
```

---

### Pedidos (requiere JWT)

#### `POST /api/pedidos`
Crea nuevo pedido.

**Cuerpo (JSON)**  
```json
{
  "direccion": "Cra 5 #10-20",
  "metodoPago": "nequi",
  "total": 240000,
  "items": [
    { "productoId": 1, "cantidad": 2, "precio": 120000 }
  ]
}
```

**Valores permitidos en `metodoPago`**: `"efectivo"`, `"nequi"`, `"daviplata"`

**Respuesta (201)**  
```json
{ "mensaje": "Pedido creado exitosamente", "pedido": { "id": 1, "usuario_id": 1, "total": 240000 } }
```

---

#### `GET /api/pedidos`
Lista historial de pedidos.

**Respuesta (200)**  
```json
[
  {
    "id": 1,
    "direccion": "Cra 5 #10-20",
    "metodo_pago": "nequi",
    "total": 240000.00,
    "estado": "pendiente",
    "fecha": "2025-12-03T14:30:00.000Z"
  }
]
```

---

## Modelo de datos (resumen)

### `usuarios`
- `id` (INT, PK)  
- `nombre` (VARCHAR)  
- `email` (VARCHAR, UNIQUE)  
- `password` (VARCHAR, hash)

### `productos`
- `id` (INT, PK)  
- `nombre`, `descripcion`, `imagen` (VARCHAR)  
- `precio` (DECIMAL)  
- `stock` (INT)  
- `activo` (BOOLEAN)

### `pedidos`
- `id` (INT, PK)  
- `usuario_id` (INT, FK)  
- `direccion`, `metodo_pago` (VARCHAR)  
- `total` (DECIMAL)  
- `estado` (ENUM: "pendiente", "enviado", "entregado", "cancelado")  
- `fecha` (TIMESTAMP)

---

## Tecnologías
- Backend: Node.js + Express  
- Base de datos: MySQL  
- Autenticación: JWT  
- Encriptación: bcryptjs  
- Formato: JSON
```

---

### 📄 `ENDPOINTS.txt`

```txt
GET    /api
GET    /api/productos
GET    /api/productos/:id
POST   /api/usuarios/registrar
POST   /api/usuarios/login
GET    /api/carrito
POST   /api/carrito
DELETE /api/carrito/:productoId
POST   /api/pedidos
GET    /api/pedidos
```

---

### 📄 `README.md`

```md
# Portable Bag — API REST

API para la aplicación web de venta de maletas para motocicletas.

## Características
- Autenticación con JWT
- Gestión de productos
- Carrito de compras
- Creación e historial de pedidos
- Base de datos MySQL

## Tecnologías
- Node.js + Express
- MySQL
- JWT
- bcryptjs

## Instalación

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Crear base de datos `portablebag` y ejecutar `db_schema.sql`.

3. Crear `.env`:
   ```
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=portablebag
   JWT_SECRET=portablebag_secret_2025
   ```

4. Iniciar:
   ```bash
   npm start
   ```

Servidor: http://localhost:3000

## Estructura
```
portablebag-api/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── middleware/
├── db_schema.sql
├── DOCUMENTACION_API.md
├── ENDPOINTS.txt
└── README.md
```