CREATE DATABASE IF NOT EXISTS portablebag;
USE portablebag;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2) NOT NULL,
  imagen VARCHAR(255),
  stock INT DEFAULT 0,
  activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  direccion VARCHAR(255) NOT NULL,
  metodo_pago ENUM('efectivo','nequi','daviplata') NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  estado ENUM('pendiente','enviado','entregado','cancelado') DEFAULT 'pendiente',
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE items_pedido (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id INT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE
);

-- Datos de ejemplo
INSERT INTO productos (nombre, descripcion, precio, imagen, stock) VALUES
('Maleta Lateral Derecha', 'Capacidad 25L, impermeable', 120000, 'maleta_der.jpg', 10),
('Maleta Lateral Izquierda', 'Capacidad 25L, impermeable', 120000, 'maleta_izq.jpg', 8),
('Maleta Trasera Top Case', 'Capacidad 45L, con cerradura', 250000, 'topcase.jpg', 5);