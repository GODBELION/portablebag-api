# 📦 API REST — Portable Bag  
*Aplicación para venta de maletas para motocicletas*

---

## 🔐 Autenticación
- Los endpoints bajo `/api/carrito` y `/api/pedidos` requieren autenticación JWT.
- Incluir en header:  
  ```http
  Authorization: Bearer <token>