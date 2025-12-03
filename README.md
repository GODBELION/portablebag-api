# 🎒 Portable Bag — API REST

API para el proyecto formativo **Portable Bag**: aplicación web para la venta de maletas para motocicletas.  
Esta API cumple con la evidencia **GA7-220501096-AA5-EV03: Diseño y desarrollo de servicios web – proyecto**.

---

## 📌 Características
- ✅ Autenticación con JWT  
- ✅ Gestión de productos (listar, consultar)  
- ✅ Carrito de compras (agregar, eliminar, listar)  
- ✅ Creación e historial de pedidos  
- ✅ Base de datos MySQL  
- ✅ Documentación incluida (`DOCUMENTACION_API.md`)  
- ✅ Listo para integrar con frontend HTML/CSS/JS 

---

## 🛠️ Tecnologías utilizadas
| Capa           | Tecnología            |
|----------------|-----------------------|
| Backend        | Node.js + Express     |
| Base de datos  | MySQL                 |
| Autenticación  | JSON Web Tokens (JWT) |
| Encriptación   | bcryptjs              |
| Versionamiento | Git + GitHub          |

---

## 🚀 Instrucciones de instalación

### Requisitos previos
- [Node.js v18+](https://nodejs.org) (incluye `npm`)
- [MySQL](https://www.apachefriends.org/es/xampp.html) (recomendado: XAMPP para Windows)
- Git (para clonar y versionar)

### Pasos
1. **Clonar el repositorio** (o crear carpeta local):
   ```bash
   git clone https://github.com/GODBELION/portablebag-api.git
   cd portablebag-api
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Crear base de datos y tablas**:
   - En phpMyAdmin (XAMPP), ejecutar el script: `db_schema.sql`
   - Asegúrate de que exista la BD `portablebag`.

4. **Configurar variables de entorno**:
   Crear archivo `.env` en la raíz con:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=portablebag
   JWT_SECRET=portablebag_secret_2025
   ```

5. **Iniciar el servidor**:
   ```bash
   npm start
   ```
   → La API estará disponible en: http://localhost:3000

---

## 🔗 Endpoints principales
| Método | Endpoint              | Descripción                         |
|--------|-----------------------|-------------------------------------|
| `GET`  | `/api/productos`      | Listar todos los productos          |
| `POST` | `/api/usuarios/login` | Iniciar sesión → devuelve token JWT |
| `GET`  | `/api/carrito`        | Ver carrito (requiere token)        |
| `POST` | `/api/pedidos`        | Crear pedido (requiere token)       |

📌 Ver `DOCUMENTACION_API.md` para detalles completos.

---

## 📁 Estructura del proyecto
```
portablebag-api/
├── src/
│   ├── config/       # Conexión a BD
│   ├── controllers/  # Lógica de negocio
│   ├── models/       # Modelos de datos
│   ├── routes/       # Definición de rutas
│   └── middleware/   # Autenticación JWT
├── db_schema.sql     # Script para crear BD
├── DOCUMENTACION_API.md
├── ENDPOINTS.txt
└── README.md
```

---

## 📤 Para entrega SENA (AA5-EV03)
- ✅ Código fuente completo  
- ✅ Documentación de APIs  
- ✅ Repositorio en GitHub (con historial de commits)  
- ✅ Archivo `ENDPOINTS.txt`  

---